import { writeFileSync } from "node:fs";
import { transform } from "esbuild";
import { annotateProfiles, namedSource, namedTypes } from "./aggregates.mjs";

export const options = { minify: true, target: "es2022" };
export function report(file, bytes) {
	console.error(`  ${file.padEnd(19)} ${(bytes / 1024).toFixed(1).padStart(6)}kb`);
}

export async function emit(file, source, format) {
	const { code } = await transform(source, { ...options, format });
	writeFileSync(file, code);
	report(file, Buffer.byteLength(code));
}

// Preserve direct ESM export names without a table of minified aliases.
export async function emitNamed(prefix, definitions, runtime) {
	const named = await transform(namedSource(definitions), options);
	const source = annotateProfiles(named.code, definitions.rows.length);
	writeFileSync(prefix + ".js", source);
	report(prefix + ".js", Buffer.byteLength(source));
	writeFileSync(prefix + ".d.ts", namedTypes(definitions, runtime));
}
