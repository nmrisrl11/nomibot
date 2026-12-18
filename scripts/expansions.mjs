import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { packSource, prepare } from "./aggregates.mjs";
import { emit, emitNamed } from "./emit.mjs";
import { readExpansions } from "./expansion-catalog.mjs";

const entry = (base) => ({ types: "./" + base + ".d.ts", default: "./" + base + ".js" });
const script = (file) => ({ types: "./all.d.ts", default: "./" + file });
const host = "^0.6.0 || ^0.7.0";

// Multiple collections can share one installation. A single collection reuses
// all.js for its subpath, so the same artwork is never emitted a third time.
export async function emitExpansion(
	{ slug, version, collections, publishable },
	root = "dist/expansions",
) {
	const dir = join(root, slug);
	const groups = Object.entries(collections);
	const definitions = prepare(Object.values(collections).flat());
	const name = "@nomibot/" + slug;
	const files = ["index.js", "index.d.ts", "react.js", "react.d.ts", "all.js", "all.d.ts"];
	const paths = {
		".": entry("index"),
		"./react": entry("react"),
		"./all": script("all.js"),
		"./all.js": script("all.js"),
	};
	const standalone = ["./all.js"];
	mkdirSync(dir, { recursive: true });
	await emitNamed(join(dir, "index"), definitions, "nomibot");
	await emit(join(dir, "all.js"), packSource(definitions, groups.length > 1), "iife");
	for (const [group, bots] of groups) {
		let file = "all.js";
		if (groups.length > 1) {
			file = "packs/" + group + ".js";
			mkdirSync(join(dir, "packs"), { recursive: true });
			await emit(join(dir, file), packSource(prepare(bots)), "iife");
			standalone.push("./" + file);
			files.push(file);
		}
		paths["./" + group] = script(file);
	}
	writeFileSync(join(dir, "all.d.ts"), "export {};\n");
	const adapter = 'export { default, NomiBot } from "nomibot";\nexport * from "./index.js";\n';
	for (const file of ["react.js", "react.d.ts"]) writeFileSync(join(dir, file), adapter);
	const manifest = {
		name,
		version,
		private: publishable !== true,
		license: "UNLICENSED",
		type: "module",
		files,
		sideEffects: standalone,
		exports: paths,
		peerDependencies: { nomibot: host },
	};
	writeFileSync(join(dir, "package.json"), JSON.stringify(manifest, null, 2) + "\n");
	const first = definitions.rows[0].id;
	writeFileSync(
		join(dir, "README.md"),
		[
			"# " + name,
			"",
			manifest.private
				? "Private build. Install from a local archive."
				: "Install with `npm install nomibot@0.7 " + name + "`.",
			"",
			"```jsx",
			"import NomiBot, { " + first + ' } from "' + name + '/react";',
			"",
			"export default function Footer() {",
			"  return <NomiBot character={" + first + "} />;",
			"}",
			"```",
			"",
			"Import individual definitions from `" +
				name +
				"` or register the full set with `" +
				name +
				"/all`.",
			"For plain HTML, load the listed script alongside `nomibot.js` and use the lowercase character ID.",
			"",
			...groups.map(
				([group, bots]) =>
					"- `" +
					name +
					"/" +
					group +
					"` (" +
					paths["./" + group].default +
					") — " +
					bots.map((b) => b.profile.name.toLowerCase()).join(", "),
			),
			"",
		].join("\n"),
	);
	return dir;
}

export async function buildExpansions(selected) {
	const packages = await readExpansions();
	const chosen = selected ? packages.filter((p) => p.slug === selected) : packages;
	if (selected && !chosen.length) throw new Error("Unknown expansion: " + selected);
	for (const pack of chosen) await emitExpansion(pack);
	return chosen;
}

if (import.meta.main) await buildExpansions(process.argv[2]);
