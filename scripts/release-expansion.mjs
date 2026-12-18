import { readFileSync } from "node:fs";
import { join } from "node:path";
import { readExpansions } from "./expansion-catalog.mjs";
import { emitExpansion } from "./expansions.mjs";

// Resolve the entire tag against source metadata before deriving any output path.
export function releasePackage(packages, tag, mode) {
	if (!["preview", "release"].includes(mode)) throw new Error("Expected preview or release");
	const pack = packages.find((p) => tag === p.slug + "-v" + p.version);
	if (!pack) throw new Error("Unknown expansion or version mismatch: " + tag);
	if (mode === "release" && pack.publishable !== true)
		throw new Error("Expansion is still private: " + pack.slug);
	return pack;
}

if (import.meta.main) {
	const [, , tag, mode = "preview"] = process.argv;
	const pack = releasePackage(await readExpansions(), tag, mode);
	// A preview uses release metadata in a separate directory. Never rewrite the private build.
	const dir = await emitExpansion({ ...pack, publishable: true }, "dist/release");
	const manifest = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
	if (
		manifest.name !== "@nomibot/" + pack.slug ||
		manifest.version !== pack.version ||
		manifest.private !== false ||
		manifest.publishConfig.access !== "public" ||
		manifest.publishConfig.registry !== "https://registry.npmjs.org/"
	)
		throw new Error("Unexpected release metadata");
	console.log(dir);
}
