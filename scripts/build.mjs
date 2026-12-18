import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { build } from "esbuild";
import { allThemedBots } from "../src/collections/index.js";
import { packSource, prepare } from "./aggregates.mjs";
import { emit, emitNamed, options, report } from "./emit.mjs";

const core = await build({
	...options,
	entryPoints: ["src/element.js"],
	bundle: true,
	outfile: "nomibot.js",
	metafile: true,
});
report("nomibot.js", core.metafile.outputs["nomibot.js"].bytes);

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

await emitNamed("bots", roster);
