import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { build } from "esbuild";

const PIXEL_STRING = /"([ksbwhypradcovmgtlu./]{4,})"/g;

const PACKS = [
	[
		"fantasy",
		[
			["./src/collections/fantasy-wave1.js", "fantasyWave1"],
			["./src/collections/fantasy-wave2.js", "fantasyWave2"],
		],
	],
	[
		"everyday",
		[
			["./src/collections/everyday-wave1.js", "everydayWave1"],
			["./src/collections/everyday-wave2.js", "everydayWave2"],
		],
	],
	[
		"space",
		[
			["./src/collections/space-wave1.js", "spaceWave1"],
			["./src/collections/space-wave2.js", "spaceWave2"],
		],
	],
	["nature", [["./src/collections/nature.js", "natureBots"]]],
	["ocean", [["./src/collections/ocean.js", "oceanBots"]]],
	[
		"cafe",
		[
			["./src/collections/cafe-a.js", "cafeA"],
			["./src/collections/cafe-b.js", "cafeB"],
		],
	],
	[
		"arcade",
		[
			["./src/collections/arcade-a.js", "arcadeA"],
			["./src/collections/arcade-b.js", "arcadeB"],
		],
	],
	[
		"studio",
		[
			["./src/collections/studio-a.js", "studioA"],
			["./src/collections/studio-b.js", "studioB"],
		],
	],
	[
		"transit",
		[
			["./src/collections/transit-a.js", "transitA"],
			["./src/collections/transit-b.js", "transitB"],
		],
	],
	[
		"cyber",
		[
			["./src/collections/cyber-a.js", "cyberA"],
			["./src/collections/cyber-b.js", "cyberB"],
		],
	],
	["all", [["./src/collections/index.js", "allThemedBots"]]],
];

const COLLECTION_FILES = [
	"src/collections/fantasy-wave1.js",
	"src/collections/fantasy-wave2.js",
	"src/collections/everyday-wave1.js",
	"src/collections/everyday-wave2.js",
	"src/collections/space-wave1.js",
	"src/collections/space-wave2.js",
	"src/collections/nature.js",
	"src/collections/ocean.js",
	"src/collections/cafe-a.js",
	"src/collections/cafe-b.js",
	"src/collections/arcade-a.js",
	"src/collections/arcade-b.js",
	"src/collections/studio-a.js",
	"src/collections/studio-b.js",
	"src/collections/transit-a.js",
	"src/collections/transit-b.js",
	"src/collections/cyber-a.js",
	"src/collections/cyber-b.js",
];

function compressPatterns(source, skipBadge = false) {
	return source.replace(PIXEL_STRING, (match, inner, offset) => {
		if (skipBadge && /badge\s*:\s*$/.test(source.slice(Math.max(0, offset - 20), offset))) {
			return match;
		}
		const lineEnd = source.indexOf("\n", offset + match.length);
		const restOfLine = source.slice(offset + match.length, lineEnd === -1 ? undefined : lineEnd);
		if (/\.(?:slice|split|reverse)\s*\(/.test(restOfLine)) {
			return match;
		}
		if (!inner.includes("/") && !/([ksbwhypradcovmgtlu.])\1{3,}/.test(inner)) {
			return match;
		}
		const trimmed = inner.includes("/") ? inner.replace(/\.+(?=\/|$)/g, "") : inner;
		const rled = trimmed.replace(/([ksbwhypradcovmgtlu.])\1{3,}/g, (run, ch) => ch + run.length);
		return `"${rled}"`;
	});
}

function optimizeCollectionSource(source) {
	const trimmed = source
		.replace(/^\s*description\s*:\s*"(?:[^"\\]|\\.)*",?\r?\n/gm, "")
		.replace(/^\s*shell\s*:\s*"square",?\r?\n/gm, "")
		.replace(/^\s*shell\s*:\s*"round",/gm, "\t\t\tshell: 1,");
	return compressPatterns(trimmed, true);
}

function splitCollectionToNamedExports(source) {
	const exportMatch = source.match(/export const \w+\s*=\s*\[/);
	if (!exportMatch) {
		throw new Error("Could not locate collection array export");
	}
	const prelude = source.slice(0, exportMatch.index);
	let i = exportMatch.index + exportMatch[0].length;
	const objects = [];
	let depth = 0;
	let start = -1;
	let quote = "";
	let escaped = false;
	let inLineComment = false;
	let inBlockComment = false;

	for (; i < source.length; i++) {
		const ch = source[i];
		const next = source[i + 1];
		if (inLineComment) {
			if (ch === "\n") inLineComment = false;
			continue;
		}
		if (inBlockComment) {
			if (ch === "*" && next === "/") {
				inBlockComment = false;
				i++;
			}
			continue;
		}
		if (quote) {
			if (escaped) {
				escaped = false;
			} else if (ch === "\\") {
				escaped = true;
			} else if (ch === quote) {
				quote = "";
			}
			continue;
		}
		if (ch === "/" && next === "/") {
			inLineComment = true;
			i++;
			continue;
		}
		if (ch === "/" && next === "*") {
			inBlockComment = true;
			i++;
			continue;
		}
		if (ch === '"' || ch === "'" || ch === "`") {
			quote = ch;
			continue;
		}
		if (ch === "{") {
			if (depth === 0) start = i;
			depth++;
		} else if (ch === "}") {
			depth--;
			if (depth === 0 && start !== -1) {
				objects.push(source.slice(start, i + 1));
				start = -1;
			}
		} else if (ch === "]" && depth === 0) {
			break;
		}
	}

	const named = objects.map((obj) => {
		const nameMatch = obj.match(/\bname\s*:\s*"([A-Za-z]+)"/);
		if (!nameMatch) throw new Error("Missing profile name in collection object");
		const id = nameMatch[1].toLowerCase();
		if (id === "void") {
			return `export const voidBot = ${obj};\nexport { voidBot as void };`;
		}
		return `export const ${id} = ${obj};`;
	});
	return `${prelude}\n${named.join("\n")}\n`;
}

const packPlugin = {
	name: "nomibot-pack",
	setup(buildApi) {
		buildApi.onLoad({ filter: /[\\/]src[\\/]collections[\\/][^\\/]+\.js$/ }, ({ path }) => {
			if (/[\\/]index\.js$/.test(path)) return null;
			return {
				contents: optimizeCollectionSource(readFileSync(path, "utf8")),
				loader: "js",
			};
		});
	},
};

const botsPlugin = {
	name: "nomibot-bots",
	setup(buildApi) {
		buildApi.onLoad({ filter: /[\\/]src[\\/]collections[\\/][^\\/]+\.js$/ }, ({ path }) => {
			if (/[\\/]index\.js$/.test(path)) return null;
			const optimized = optimizeCollectionSource(readFileSync(path, "utf8"));
			return {
				contents: splitCollectionToNamedExports(optimized),
				loader: "js",
			};
		});
	},
};

mkdirSync("packs", { recursive: true });

// 1. Lean Core 17 runtime (`nomibot.js`)
const coreResult = await build({
	entryPoints: ["src/element.js"],
	bundle: true,
	minify: true,
	target: "es2022",
	outfile: "nomibot.js",
	metafile: true,
});
const coreBytes = coreResult.metafile.outputs["nomibot.js"].bytes;
console.error(`  nomibot.js          ${(coreBytes / 1024).toFixed(1).padStart(6)}kb`);

// 2. Self-registering collection packs (`packs/*.js` + `packs/pack.d.ts`)
for (const [slug, sources] of PACKS) {
	const outfile = `packs/${slug}.js`;
	const imports = sources.map(([file, name]) => `import { ${name} } from "${file}";`).join("\n");
	const payload =
		sources.length === 1 ? sources[0][1] : `[${sources.map(([, name]) => `...${name}`).join(",")}]`;
	const packResult = await build({
		stdin: {
			contents: `${imports}\n((b) => { const k = Symbol.for("nomibot.registry"), r = globalThis[k]; typeof r === "function" ? r(b) : (globalThis[k] = (r || []).concat(b)); })(${payload});`,
			resolveDir: process.cwd(),
			loader: "js",
		},
		bundle: true,
		minify: true,
		format: "iife",
		target: "es2022",
		outfile,
		metafile: true,
		plugins: [packPlugin],
	});
	const bytes = packResult.metafile.outputs[outfile].bytes;
	console.error(`  ${outfile.padEnd(19)} ${(bytes / 1024).toFixed(1).padStart(6)}kb`);
}
writeFileSync("packs/pack.d.ts", "export {};\n", "utf8");

// 3. Tree-shakeable single-bot ESM (`bots.js` + `bots.d.ts`)
const botsEntry = COLLECTION_FILES.map((file) => `export * from "./${file}";`).join("\n");
const botsResult = await build({
	stdin: {
		contents: botsEntry,
		resolveDir: process.cwd(),
		loader: "js",
	},
	bundle: true,
	minify: true,
	format: "esm",
	target: "es2022",
	outfile: "bots.js",
	metafile: true,
	plugins: [botsPlugin],
});
const botsBytes = botsResult.metafile.outputs["bots.js"].bytes;
console.error(`  bots.js             ${(botsBytes / 1024).toFixed(1).padStart(6)}kb`);

const botTypeLines = ['import type { NomiBotDefinition } from "./index.js";', ""];
for (const file of COLLECTION_FILES) {
	const src = readFileSync(file, "utf8");
	for (const match of src.matchAll(/\bname\s*:\s*"([A-Za-z]+)"/g)) {
		const id = match[1].toLowerCase();
		if (id === "void") {
			botTypeLines.push("export declare const voidBot: NomiBotDefinition;");
			botTypeLines.push("export { voidBot as void };");
		} else {
			botTypeLines.push(`export declare const ${id}: NomiBotDefinition;`);
		}
	}
}
writeFileSync("bots.d.ts", `${botTypeLines.join("\n")}\n`, "utf8");
