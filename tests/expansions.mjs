import { fixture as weather } from "./fixtures/weather.js";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { gzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { allThemedBots } from "../src/collections/index.js";
import { colors } from "../src/sprites.js";
import { durations } from "../src/timing.js";
import { tapLengths } from "../src/reactions.js";
import { buildSync } from "esbuild";
import { validateCatalog } from "../scripts/expansion-catalog.mjs";
import { buildExpansions, emitExpansion } from "../scripts/expansions.mjs";
import { releasePackage } from "../scripts/release-expansion.mjs";
import { render } from "./aggregate.mjs";
import { checkTreeShaking } from "./tree-shaking.mjs";

// Compare where the artwork moves, ignoring the choice of palette and static shell.
function motionKey(frames) {
	const hash = createHash("sha256");
	const mask = new Uint8Array(32 * 36);
	for (const { pixels, lift } of frames) {
		for (let i = 0; i < pixels.length; i++) mask[i] = Number(pixels[i] !== frames[0].pixels[i]);
		hash.update(mask).update(String(lift ?? 0));
	}
	return hash.digest("hex");
}

function checkCharacters(packages, collectionSize = 20) {
	const all = [];
	for (const { slug, collections } of packages) {
		for (const bots of Object.values(collections)) assert.equal(bots.length, collectionSize);
		const cast = Object.values(collections).flat();
		for (const field of ["name", "trait", "signature", "personality", "badge", "actions"]) {
			assert.equal(
				new Set(cast.map((bot) => bot.profile[field])).size,
				cast.length,
				slug + " " + field,
			);
		}
		for (const { profile: p } of cast) {
			const favorites = p.actions.split(" ");
			assert.equal(favorites.length, 3, p.name);
			assert.equal(new Set(favorites).size, 3, p.name);
			for (const a of favorites)
				assert.ok(a === "walk" || Object.hasOwn(durations, a), p.name + " " + a);
			assert.ok(Object.hasOwn(tapLengths, p.tap), p.name);
			assert.ok(["wave", "send", "hide"].includes(p.hello), p.name);
			for (const k of p.badge)
				assert.ok("./".includes(k) || Object.hasOwn(colors, k), p.name + " badge " + k);
		}
		all.push(...cast);
	}
	const resting = new Set();
	const motifs = new Map();
	const silhouettes = new Map();
	const motions = new Map();
	function recordArtwork(bot, frames, check) {
		const { head, profile } = bot;
		// Compare the main moving sprite independently of position and accessory layers.
		const motif = head.gear[head.moving ?? 0][2]
			.replace(/(.)\d+/g, (run) => run[0].repeat(Number(run.slice(1))))
			.replace(/\.+(?=\/|$)/g, "");
		// Discard color and stop above the visor, so recoloring or swapping faces cannot hide a match.
		const silhouette = frames[0].pixels
			.subarray(0, 16 * 32)
			.map(Boolean)
			.join("");
		for (const [seen, key, label] of [
			[motifs, motif, "main artwork"],
			[silhouettes, silhouette, "resting outline"],
			[motions, motionKey(frames), "motion"],
		]) {
			if (check)
				assert.ok(!seen.has(key), profile.name + " repeats the " + label + " of " + seen.get(key));
			seen.set(key, profile.name);
		}
	}
	for (const bot of allThemedBots) recordArtwork(bot, render(bot), false);
	for (const bot of all) {
		const { name, badge } = bot.profile;
		assert.match(badge, /^[ksbwhypradcovmgtlu.]{4}\/[ksbwhypradcovmgtlu.]{4}$/, name);
		const frames = render(bot, true);
		recordArtwork(bot, frames, true);
		for (const [f, { pixels, lift = 0 }] of frames.entries()) {
			const label = name + " frame " + f;
			assert.ok(Number.isInteger(lift), label);
			assert.ok(pixels.findIndex(Boolean) >= 32 * Math.max(0, lift), label + " clips during lift");
			for (let y = 16; y <= 20; y++) {
				const start = 32 * y + 12;
				assert.deepEqual(
					pixels.subarray(start, start + 8),
					frames[0].pixels.subarray(start, start + 8),
					label + " obscures the visor",
				);
			}
		}
		assert.ok(
			frames[12].pixels.some((color, i) => color !== frames[0].pixels[i]),
			name + " needs a reduced-motion pose",
		);
		assert.deepEqual(frames[0], frames[39], name);
		const images = frames.map((frame) => frame.pixels.join());
		assert.ok(new Set(images).size >= 6, name + " needs more distinct frames");
		resting.add(images[0]);
	}
	assert.equal(resting.size, all.length);
}

function checkDuplicates(weather) {
	const [a, b] = weather.collections.weather;
	const trial = (bot, group = "trial") =>
		validateCatalog([{ slug: "trial", version: "0.1.0", collections: { [group]: [a, bot] } }]);
	const change = (fields) => ({ ...b, profile: { ...b.profile, ...fields } });
	for (const name of ["Twig", "OXIDE", "drizzle"])
		assert.throws(() => trial(change({ name })), /Duplicate character ID/);
	for (const slug of ["space", "ai-agents", "dev-tools", "core", "all"])
		assert.throws(() => trial(b, slug), /Duplicate collection/);
	assert.throws(() => trial(change({ trait: "Raincloud puff" })), /Duplicate inspiration/);
	assert.throws(() => trial(change({ signature: a.profile.signature })), /Duplicate signature/);
	assert.throws(() => trial({ ...b, head: a.head }), /Duplicate sprite/);
	assert.throws(() => validateCatalog([{ ...weather, slug: "cloud" }]), /Duplicate package/);
	assert.throws(
		() =>
			validateCatalog([
				{ ...weather, slug: "rain" },
				{ ...weather, slug: "weather" },
			]),
		/Duplicate collection and package/,
	);
	assert.throws(
		() => validateCatalog([weather, { ...weather, slug: "other" }]),
		/Duplicate collection/,
	);
}

function checkArchive(dir, pack) {
	const [pkg] = JSON.parse(
		process.env.npm_execpath
			? execFileSync(
					process.execPath,
					[process.env.npm_execpath, "pack", "--dry-run", "--json", "--silent"],
					{ cwd: dir, encoding: "utf8" },
				)
			: execFileSync(
					process.platform === "win32" ? "cmd.exe" : "npm",
					process.platform === "win32"
						? ["/d", "/s", "/c", "npm.cmd pack --dry-run --json --silent"]
						: ["pack", "--dry-run", "--json", "--silent"],
					{ cwd: dir, encoding: "utf8" },
				),
	);
	const manifest = JSON.parse(readFileSync(resolve(dir, "package.json"), "utf8"));
	assert.equal(pkg.name, "@nomibot/" + pack.slug);
	assert.equal(pkg.version, pack.version);
	assert.equal(manifest.private, pack.publishable !== true);
	assert.deepEqual(manifest.publishConfig, {
		access: "public",
		registry: "https://registry.npmjs.org/",
	});
	assert.equal(manifest.repository.url, "git+https://github.com/nmrisrl11/nomibot.git");
	assert.equal(manifest.repository.directory, "expansions/" + pack.slug);
	assert.equal(manifest.types, manifest.exports["."].types);
	for (const group of Object.keys(pack.collections)) {
		assert.ok(manifest.description.toLowerCase().includes(group.replaceAll("-", " ")));
		assert.ok(manifest.keywords.includes(group));
	}
	if (pack.slug === "weather") assert.equal(manifest.private, true);
	assert.equal(manifest.dependencies, undefined);
	assert.equal(manifest.license, "MIT");
	assert.equal(manifest.homepage, "https://try-nomibot.vercel.app/");
	assert.equal(manifest.peerDependencies.nomibot, "^0.6.0 || ^0.7.0 || ^1.0.0");
	assert.equal(
		readFileSync(resolve(dir, "LICENSE"), "utf8"),
		readFileSync(new URL("../LICENSE", import.meta.url), "utf8"),
	);
	const readme = readFileSync(resolve(dir, "README.md"), "utf8");
	assert.ok(readme.includes("Requires NomiBot 0.6.x, 0.7.x, or 1.x."), pkg.name + " README host");
	if (pack.publishable) {
		assert.ok(
			readme.includes("npm install nomibot " + pkg.name),
			pkg.name + " README install command",
		);
	}
	const groups = Object.keys(pack.collections);
	const extra = groups.length === 1 ? [] : groups.map((group) => "packs/" + group + ".js");
	const files = [
		"LICENSE",
		"README.md",
		"all.d.ts",
		"all.js",
		"index.d.ts",
		"index.js",
		"package.json",
		"react.d.ts",
		"react.js",
		...extra,
	];
	assert.deepEqual(pkg.files.map((f) => f.path).sort(), files.sort());
	assert.ok(pkg.size <= 215000, pkg.name);
	const size = (file) => gzipSync(readFileSync(resolve(dir, file)), { level: 9 }).length;
	for (const file of extra) assert.ok(size(file) <= 9000, file);
	const named = size("index.js"),
		all = size("all.js");
	assert.ok(named <= (extra.length ? 60000 : 9000), pkg.name + " named budget");
	assert.ok(all <= (extra.length ? 58000 : 9000), pkg.name + " standalone budget");
	console.log(pkg.name, pkg.size, "bytes packed, named / standalone gzip", named, all);
	return manifest;
}

function checkDefinition(actual, source) {
	assert.deepEqual(
		{ ...actual.profile, lift: typeof actual.profile.lift },
		{ ...source.profile, lift: typeof source.profile.lift },
	);
	assert.deepEqual(render(actual), render(source), source.profile.name);
}

async function checkScript(dir, manifest, subpath, bots) {
	const key = Symbol.for("nomibot.registry");
	const previous = globalThis[key];
	try {
		globalThis[key] = [];
		const entry = manifest.exports["./" + subpath].default;
		const url = pathToFileURL(resolve(dir, entry));
		url.searchParams.set("entry", subpath);
		await import(url.href);
		const actual = globalThis[key];
		assert.equal(actual.length, bots.length);
		bots.forEach((bot, i) => checkDefinition(actual[i], bot));
	} finally {
		if (previous === undefined) delete globalThis[key];
		else globalThis[key] = previous;
	}
}

async function verify(pack, dir) {
	const manifest = checkArchive(dir, pack);
	const bots = Object.values(pack.collections).flat();
	const named = await import(pathToFileURL(resolve(dir, "index.js")).href);
	await checkTreeShaking(named, manifest.name, dir);
	for (const bot of bots) checkDefinition(named[bot.profile.name.toLowerCase()], bot);
	await checkScript(dir, manifest, "all", bots);
	const bundle = (contents) =>
		buildSync({
			stdin: { contents, resolveDir: dir },
			alias: { nomibot: resolve("index.js") },
			external: ["react"],
			format: "esm",
			bundle: true,
			minify: true,
			write: false,
		}).outputFiles[0].text;
	for (const [group, subset] of Object.entries(pack.collections)) {
		await checkScript(dir, manifest, group, subset);
		const text = bundle('import "' + manifest.name + "/" + group + '";');
		assert.ok(text.includes("nomibot.registry"));
		assert.equal(text.match(/gear:/g)?.length, subset.length);
	}
	const first = bots[0].profile.name.toLowerCase();
	const text = bundle(
		`import NomiBot, { ${first} as bot } from "${manifest.name}/react";export default NomiBot({character:bot});`,
	);
	assert.equal(text.match(/gear:/g)?.length, 1);
	assert.ok(text.includes(bots[0].profile.name));
}

export async function checkExpansions() {
	const tag = weather.slug + "-v" + weather.version;
	assert.equal(releasePackage([weather], tag, "preview"), weather);
	assert.throws(() => releasePackage([weather], tag, "release"), /still private/);
	assert.throws(() => releasePackage([weather], tag, "other"), /preview or release/);
	for (const invalid of ["v0.7.1", "weather-v9.0.0", "../" + tag, "other-v0.1.0"])
		assert.throws(() => releasePackage([weather], invalid, "preview"), /version mismatch/);
	const approved = { ...weather, publishable: true };
	assert.equal(releasePackage([approved], tag, "release"), approved);
	const packages = await buildExpansions();
	const expected = {
		discovery: ["dinosaurs", "science", "weather", "celestial"],
		legends: ["mythology", "haunted"],
		skills: ["sports", "professions"],
		infrastructure: ["databases", "observability"],
		wildlife: ["mammals", "birds", "insects", "reptiles"],
		ancient: ["civilizations", "archaeology", "wonders"],
		arts: ["instruments", "performance", "photography"],
		culinary: ["cuisine", "desserts", "fruits", "vegetables"],
		engineering: ["robotics", "machinery", "construction", "energy"],
		digital: ["systems", "browsers", "communication", "productivity"],
		earth: ["minerals", "formations", "volcanoes", "fossils"],
		celebration: ["festivals", "holidays", "traditions"],
		adventure: ["camping", "exploration", "survival", "extreme"],
	};
	assert.deepEqual(
		packages.map((p) => p.slug),
		Object.keys(expected).sort(),
	);
	for (const pack of packages) {
		assert.deepEqual(Object.keys(pack.collections), expected[pack.slug]);
		assert.equal(pack.version, "1.0.0", pack.slug);
	}
	assert.deepEqual(
		packages.filter((p) => p.publishable).map((p) => p.slug),
		[
			"adventure",
			"ancient",
			"arts",
			"celebration",
			"culinary",
			"digital",
			"discovery",
			"earth",
			"engineering",
			"infrastructure",
			"legends",
			"skills",
			"wildlife",
		],
	);
	checkCharacters(packages);
	// Exercise the same checks before any expansion has shipped, outside the live catalog.
	checkCharacters([weather], 2);
	await assert.rejects(buildExpansions("not_a_slug"), /Unknown expansion/);
	for (const pack of packages) await verify(pack, resolve("dist/expansions", pack.slug));
	await verify(weather, resolve(await emitExpansion(weather, "dist/tests")));
	checkDuplicates(weather);
	// Simulate two collections in a single install without adding catalog entries.
	const [a, b] = weather.collections.weather;
	const sample = { slug: "fixture", version: "0.0.0", collections: { rain: [a], wind: [b] } };
	validateCatalog([sample]);
	await verify(sample, resolve(await emitExpansion(sample, "dist/tests")));
}

if (import.meta.main) {
	const { default: test } = await import("node:test");
	test("expansion packages build, pack, and validate cleanly", () => checkExpansions());
}
