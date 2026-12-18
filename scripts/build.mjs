import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { build, transform } from "esbuild";
import { allThemedBots } from "../src/collections/index.js";
import { annotateProfiles, namedSource, namedTypes, packSource, prepare } from "./aggregates.mjs";

const options = { minify: true, target: "es2022" };
function report(file, bytes) {
	console.error(`  ${file.padEnd(19)} ${(bytes / 1024).toFixed(1).padStart(6)}kb`);
}

const core = await build({
	...options,
	entryPoints: ["src/element.js"],
	bundle: true,
	outfile: "nomibot.js",
	metafile: true,
});
report("nomibot.js", core.metafile.outputs["nomibot.js"].bytes);

async function emit(file, source, format) {
	const { code } = await transform(source, { ...options, format });
	writeFileSync(file, code);
	report(file, Buffer.byteLength(code));
}

// Share pack entry points with the playground. Only the aggregate uses
// registry order from the complete roster.
mkdirSync("packs", { recursive: true });
for (const file of readdirSync("src/collections/packs").sort()) {
	if (!file.endsWith(".js")) continue;
	const { bots } = await import("../src/collections/packs/" + file);
	await emit("packs/" + file, packSource(prepare(bots)), "iife");
}
const roster = prepare(allThemedBots);
await emit("packs/all.js", packSource(roster, true), "iife");
writeFileSync("packs/pack.d.ts", "export {};\n");

// Preserve direct ESM export names without a table of minified aliases.
async function emitNamed(prefix, definitions, runtime) {
	const named = await transform(namedSource(definitions), options);
	const source = annotateProfiles(named.code, definitions.rows.length);
	writeFileSync(prefix + ".js", source);
	report(prefix + ".js", Buffer.byteLength(source));
	writeFileSync(prefix + ".d.ts", namedTypes(definitions, runtime));
}
await emitNamed("bots", roster);
