import { readdirSync } from "node:fs";
import { visitors } from "../src/profiles.js";
import { allThemedBots } from "../src/collections/index.js";
import { prepare } from "./aggregates.mjs";

const normalize = (text) =>
	text
		.trim()
		.toLowerCase()
		.replace(/[\s_-]+/g, "");
const slugs = (dir) =>
	readdirSync(dir)
		.filter((file) => file.endsWith(".js"))
		.sort()
		.map((file) => file.slice(0, -3));
const validSlug = /^[a-z][a-z0-9]*(?:-[a-z0-9]+)*$/;

function claim(set, key, kind, owner) {
	if (set.has(key)) throw new Error("Duplicate " + kind + " in " + owner);
	set.add(key);
}

// The runtime registry is shared by every package and ignores duplicate IDs.
// Fail here so import order can never decide which expansion character wins.
export function validateCatalog(packages) {
	const reserved = [
		"all",
		"react",
		"core",
		"bots",
		"element",
		"ai-agents",
		"programming-languages",
		...slugs("src/collections/packs"),
	];
	const groups = new Set(reserved.map(normalize));
	const profiles = [...visitors, ...allThemedBots.map((bot) => bot.profile)];
	const names = new Set(["twig", ...profiles.map((p) => normalize(p.name))]);
	const traits = new Set(profiles.map((p) => normalize(p.trait)));
	const signatures = new Set(["scarf flutter", ...profiles.map((p) => p.signature)].map(normalize));
	const gearKey = (row) => JSON.stringify(JSON.parse(row.head).gear);
	const artwork = new Set(prepare(allThemedBots).rows.map(gearKey));
	const packageNames = new Set(reserved.map(normalize));
	// A package may have a group with its own slug, but cannot reuse a
	// different package's name. Reserve every slug before inspecting groups.
	for (const { slug } of packages) {
		if (!validSlug.test(slug)) throw new Error("Invalid expansion slug " + slug);
		claim(packageNames, normalize(slug), "package", slug);
	}
	for (const { slug, version, collections } of packages) {
		if (
			!/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version) ||
			!collections ||
			Array.isArray(collections) ||
			!Object.keys(collections).length
		)
			throw new Error("Invalid expansion " + slug);
		for (const [group, bots] of Object.entries(collections)) {
			if (!validSlug.test(group) || !Array.isArray(bots) || !bots.length)
				throw new Error("Invalid collection " + group);
			claim(groups, normalize(group), "collection", group);
			if (normalize(group) !== normalize(slug) && packageNames.has(normalize(group)))
				throw new Error("Duplicate collection and package name: " + group);
			for (const row of prepare(bots).rows) {
				const { name, trait, signature } = row.values;
				const owner = slug + "/" + group + "/" + name;
				claim(names, normalize(name), "character ID", owner);
				claim(traits, normalize(trait), "inspiration", owner);
				claim(signatures, normalize(signature), "signature title", owner);
				claim(artwork, gearKey(row), "sprite layers", owner);
			}
		}
	}
}

export async function readExpansions() {
	const packages = [];
	for (const slug of slugs("expansions")) {
		const { version, collections, publishable } = await import("../expansions/" + slug + ".js");
		packages.push({ slug, version, collections, publishable });
	}
	validateCatalog(packages);
	return packages;
}
