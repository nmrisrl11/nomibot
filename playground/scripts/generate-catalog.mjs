import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";
import baseManifest from "../../package.json" with { type: "json" };
import { readExpansions } from "../../scripts/expansion-catalog.mjs";
import { visitors } from "../../src/profiles.js";

const REPO_ROOT = fileURLToPath(new URL("../..", import.meta.url));
const OUTPUT_PATH = fileURLToPath(new URL("../src/lib/catalog.generated.ts", import.meta.url));

const BASE_THEME_SLUGS = [
	{ slug: "ai", label: "AI Agents" },
	{ slug: "arcade", label: "Arcade" },
	{ slug: "cafe", label: "Cafe" },
	{ slug: "cloud", label: "Cloud" },
	{ slug: "cyber", label: "Cyber" },
	{ slug: "devtools", label: "DevTools" },
	{ slug: "everyday", label: "Everyday" },
	{ slug: "fantasy", label: "Fantasy" },
	{ slug: "frameworks", label: "Frameworks" },
	{ slug: "languages", label: "Languages" },
	{ slug: "nature", label: "Nature" },
	{ slug: "ocean", label: "Ocean" },
	{ slug: "space", label: "Space" },
	{ slug: "studio", label: "Studio" },
	{ slug: "transit", label: "Transit" },
];

const PACKAGE_LABELS = {
	nomibot: "Base (nomibot)",
	adventure: "Adventure",
	ancient: "Ancient World",
	arts: "Creative Arts",
	celebration: "Celebration",
	culinary: "Culinary World",
	digital: "Digital Universe",
	discovery: "Discovery",
	earth: "Earth",
	engineering: "Engineering",
	infrastructure: "Infrastructure",
	legends: "Legends & Mysteries",
	skills: "Skills & Sports",
	wildlife: "Wildlife",
};

function titleCase(slug) {
	return slug.replace(/(^|-)([a-z])/g, (_, dash, ch) => (dash ? " " : "") + ch.toUpperCase());
}

export async function buildCatalogData() {
	const hostVersion = baseManifest.version;
	const packages = [];
	const collections = [];
	const rows = [];
	const seenIds = new Set();

	function addCollection(meta, bots) {
		const collectionIndex = collections.length;
		collections.push(meta);
		for (const profile of bots) {
			const id = profile.name.toLowerCase();
			if (seenIds.has(id)) {
				throw new Error(`Duplicate companion ID in playground catalog: ${id}`);
			}
			seenIds.add(id);
			rows.push([
				id,
				profile.name,
				profile.personality,
				profile.signature,
				profile.trait,
				collectionIndex,
			]);
		}
		return meta.name;
	}

	// 1. Base package: Core 17 + 15 bundled themes (A-Z)
	const baseCollectionNames = [];
	baseCollectionNames.push(
		addCollection(
			{
				name: "Core",
				slug: "core",
				packageSlug: "nomibot",
				npmName: "nomibot",
				packageVersion: hostVersion,
				kind: "core",
				subpath: "nomibot",
				packFile: null,
			},
			[
				{
					name: "Twig",
					personality: "Friendly",
					signature: "Scarf flutter",
					trait: "Scarf & sprout",
				},
				...visitors,
			],
		),
	);

	for (const { slug, label } of BASE_THEME_SLUGS) {
		const mod = await import(`../../src/collections/packs/${slug}.js`);
		baseCollectionNames.push(
			addCollection(
				{
					name: label,
					slug,
					packageSlug: "nomibot",
					npmName: "nomibot",
					packageVersion: hostVersion,
					kind: "bundled",
					subpath: `nomibot/${slug}`,
					packFile: `packs/${slug}.js`,
				},
				mod.bots.map((entry) => entry.profile),
			),
		);
	}

	packages.push({
		slug: "nomibot",
		npmName: "nomibot",
		label: PACKAGE_LABELS.nomibot,
		version: hostVersion,
		kind: "base",
		collections: baseCollectionNames,
	});

	// 2. Published expansion packages (validated via scripts/expansion-catalog.mjs)
	const prevCwd = process.cwd();
	let expansions;
	try {
		process.chdir(REPO_ROOT);
		expansions = await readExpansions();
	} finally {
		process.chdir(prevCwd);
	}

	for (const pack of expansions) {
		if (pack.publishable !== true) continue;
		const npmName = `@nomibot/${pack.slug}`;
		const groupEntries = Object.entries(pack.collections);
		const singleGroup = groupEntries.length === 1;
		const packCollectionNames = [];

		for (const [groupSlug, defs] of groupEntries) {
			const name = titleCase(groupSlug);
			packCollectionNames.push(
				addCollection(
					{
						name,
						slug: groupSlug,
						packageSlug: pack.slug,
						npmName,
						packageVersion: pack.version,
						kind: "expansion",
						subpath: `${npmName}/${groupSlug}`,
						packFile: singleGroup ? "all.js" : `packs/${groupSlug}.js`,
					},
					defs.map((entry) => entry.profile),
				),
			);
		}

		packages.push({
			slug: pack.slug,
			npmName,
			label: PACKAGE_LABELS[pack.slug] ?? titleCase(pack.slug),
			version: pack.version,
			kind: "expansion",
			collections: packCollectionNames,
		});
	}

	return { hostVersion, packages, collections, rows };
}

export function renderCatalogModule(data) {
	const packageSlugUnion = data.packages.map((p) => JSON.stringify(p.slug)).join(" | ");
	const collectionNameUnion = data.collections.map((c) => JSON.stringify(c.name)).join(" | ");
	const bundledCollectionUnion = data.collections
		.filter((c) => c.kind === "bundled")
		.map((c) => JSON.stringify(c.name))
		.join(" | ");
	const expansionCollectionUnion = data.collections
		.filter((c) => c.kind === "expansion")
		.map((c) => JSON.stringify(c.name))
		.join(" | ");

	return [
		"// Auto-generated from src/ and expansions/ by playground/scripts/generate-catalog.mjs.",
		"// Do not hand-edit; run `node playground/scripts/generate-catalog.mjs` to refresh.",
		"",
		`export const HOST_VERSION = ${JSON.stringify(data.hostVersion)} as const;`,
		"",
		`export type PackageSlug = ${packageSlugUnion};`,
		`export type BundledCollection = ${bundledCollectionUnion};`,
		`export type ExpansionCollection = ${expansionCollectionUnion};`,
		`export type CompanionCollection = ${collectionNameUnion};`,
		`export type CompanionKind = "core" | "bundled" | "expansion";`,
		"",
		"export interface PackageMeta {",
		"\treadonly slug: PackageSlug;",
		"\treadonly npmName: string;",
		"\treadonly label: string;",
		"\treadonly version: string;",
		'\treadonly kind: "base" | "expansion";',
		"\treadonly collections: readonly CompanionCollection[];",
		"}",
		"",
		"export interface CollectionMeta {",
		"\treadonly name: CompanionCollection;",
		"\treadonly slug: string;",
		"\treadonly packageSlug: PackageSlug;",
		"\treadonly npmName: string;",
		"\treadonly packageVersion: string;",
		"\treadonly kind: CompanionKind;",
		"\treadonly subpath: string;",
		"\treadonly packFile: string | null;",
		"}",
		"",
		"export type CompactCatalogTuple = readonly [",
		"\tid: string,",
		"\tname: string,",
		"\tpersonality: string,",
		"\tsignature: string,",
		"\ttrait: string,",
		"\tcollectionIndex: number,",
		"];",
		"",
		`export const PACKAGES: readonly PackageMeta[] = ${JSON.stringify(data.packages, null, "\t")};`,
		"",
		`export const COLLECTIONS_META: readonly CollectionMeta[] = ${JSON.stringify(data.collections, null, "\t")};`,
		"",
		"export const COMPACT_CATALOG: readonly CompactCatalogTuple[] = [",
		...data.rows.map((row) => `\t${JSON.stringify(row)},`),
		"];",
		"",
	].join("\n");
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
	const data = await buildCatalogData();
	writeFileSync(OUTPUT_PATH, renderCatalogModule(data), "utf8");
	console.log(
		`Generated ${data.rows.length} companions across ${data.packages.length} packages and ${data.collections.length} collections -> playground/src/lib/catalog.generated.ts`,
	);
}
