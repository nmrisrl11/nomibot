import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { checkTreeShaking } from "./tree-shaking.mjs";
import { checkExpansions } from "./expansions.mjs";
import { checkAggregates } from "./aggregate.mjs";
import { languageBots } from "../src/collections/languages.js";

const [pkg] = JSON.parse(
	execFileSync(
		process.execPath,
		[process.env.npm_execpath, "pack", "--dry-run", "--json", "--silent"],
		{ encoding: "utf8" },
	),
);
console.log(pkg.filename, pkg.size, "bytes compressed");

const manifest = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
assert.equal(manifest.version, "1.0.0");
assert.equal(manifest.license, "MIT");
assert.equal(manifest.homepage, "https://try-nomibot.vercel.app/");
assert.equal(pkg.version, "1.0.0");

const expectedFiles = [
	"LICENSE",
	"README.md",
	"bots.d.ts",
	"bots.js",
	"index.d.ts",
	"index.js",
	"nomibot.js",
	"package.json",
	"packs/ai.js",
	"packs/all.js",
	"packs/arcade.js",
	"packs/cafe.js",
	"packs/cloud.js",
	"packs/cyber.js",
	"packs/devtools.js",
	"packs/everyday.js",
	"packs/fantasy.js",
	"packs/frameworks.js",
	"packs/languages.js",
	"packs/nature.js",
	"packs/ocean.js",
	"packs/pack.d.ts",
	"packs/space.js",
	"packs/studio.js",
	"packs/transit.js",
];

assert.deepEqual(pkg.files.map((f) => f.path).sort(), expectedFiles);

const coreBuf = readFileSync(new URL("../nomibot.js", import.meta.url));
const coreGz = gzipSync(coreBuf, { level: 9 }).length;
console.log(`Core nomibot.js: ${coreBuf.length} B raw, ${coreGz} B gzip`);
assert.ok(coreBuf.length <= 58000, `Core nomibot.js raw ${coreBuf.length} exceeds 58 kB budget`);
assert.ok(coreGz <= 22000, `Core nomibot.js gzip ${coreGz} exceeds 22 kB budget`);

const slugs = expectedFiles
	.filter((file) => file.startsWith("packs/") && file.endsWith(".js") && file !== "packs/all.js")
	.map((file) => file.slice("packs/".length, -3));
for (const slug of slugs) {
	const buf = readFileSync(new URL(`../packs/${slug}.js`, import.meta.url));
	const gz = gzipSync(buf, { level: 9 }).length;
	assert.ok(gz <= 9000, `packs/${slug}.js gzip ${gz} exceeds 9 kB budget`);
}

const allGz = gzipSync(readFileSync(new URL("../packs/all.js", import.meta.url)), {
	level: 9,
}).length;
assert.ok(allGz <= 58000, `packs/all.js gzip ${allGz} exceeds 58 kB budget`);

const botsGz = gzipSync(readFileSync(new URL("../bots.js", import.meta.url)), { level: 9 }).length;
assert.ok(botsGz <= 60000, `bots.js gzip ${botsGz} exceeds 60 kB budget`);

console.log(`Gzip sizes: packs/all.js ${allGz} B, bots.js ${botsGz} B`);
assert.ok(pkg.size <= 215000, `Package tarball ${pkg.size} exceeds 215 kB compressed budget`);

await import("../nomibot.js");
const bots = await import("nomibot/bots");
await checkAggregates(slugs, bots);
const additions = [];
for (const slug of ["ai", "cloud", "devtools", "frameworks"]) {
	const pack = await import(`../src/collections/packs/${slug}.js`);
	assert.equal(pack.bots.length, 20, slug);
	additions.push(...pack.bots);
}
for (const field of ["trait", "personality", "signature", "actions"]) {
	assert.equal(
		new Set(additions.map(({ profile }) => profile[field])).size,
		additions.length,
		field,
	);
}
assert.equal(
	new Set(additions.map(({ head }) => JSON.stringify(head.gear))).size,
	additions.length,
);
assert.equal(bots.oxide.profile.name, "Oxide");
assert.equal(languageBots.length, 20);
assert.equal(new Set(languageBots.map(({ profile }) => profile.personality)).size, 20);
for (const { profile } of languageBots) {
	assert.deepEqual(bots[profile.name.toLowerCase()].profile, profile);
}

await checkTreeShaking(bots);
assert.equal(bots.boba.profile.name, "Boba");
assert.equal(bots.brush.profile.name, "Brush");
assert.equal(bots.loco.profile.name, "Loco");
assert.equal(bots.floppy.profile.name, "Floppy");
assert.equal(bots.voidBot.profile.name, "Void");
assert.equal(bots.void, bots.voidBot);
await checkExpansions();
