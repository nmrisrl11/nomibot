import { buildSync } from "esbuild";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";
import { fileURLToPath } from "node:url";

const core = readFileSync(new URL("../nomibot.js", import.meta.url));
const themes = ["fantasy", "everyday", "space"];

function measure(label, code) {
	const bytes = code.length;
	const gzip = gzipSync(code).length;
	console.log(label, { bytes, gzip, addedGzip: gzip - gzipSync(core).length });
}

measure("Core", core);
for (const selection of [["rune"], ...themes.map((theme) => [theme]), themes]) {
	const imports = selection.map((theme) =>
		theme === "rune"
			? 'import { rune } from "./dist/fantasy.js";'
			: `import * as ${theme} from "./dist/${theme}.js";`,
	);
	const args = selection.map((theme) => (theme === "rune" ? theme : `...Object.values(${theme})`));
	const result = buildSync({
		stdin: {
			contents: `import {registerBots} from "./dist/index.js";
				${imports.join("\n")}
				registerBots(${args.join(",")});`,
			resolveDir: fileURLToPath(new URL(".", import.meta.url)),
		},
		bundle: true,
		minify: true,
		target: "es2022",
		write: false,
	});
	const bundle = result.outputFiles[0];
	if (selection[0] === "rune") {
		assert.match(bundle.text, /Rune seal/);
		assert.doesNotMatch(bundle.text, /Arc split|Ghost signal|Jewel salute|Light split|Page turn/);
	}
	measure(selection.join(" + "), Buffer.concat([core, bundle.contents]));
}
