import assert from "node:assert/strict";
import { basename } from "node:path";
import { gzipSync } from "node:zlib";
import { build } from "esbuild";

// A single build parses bots.js once, but without code splitting each entry
// has to carry everything a consumer of that export would actually download.
export async function checkTreeShaking(
	bots,
	specifier = "nomibot/bots",
	resolveDir = process.cwd(),
) {
	const ids = Object.keys(bots);
	const { outputFiles } = await build({
		entryPoints: Object.fromEntries(ids.map((id) => [id, "single:" + id])),
		outdir: "single",
		write: false,
		format: "esm",
		bundle: true,
		minify: true,
		plugins: [
			{
				name: "individual-imports",
				setup(builder) {
					builder.onResolve({ filter: /^single:/ }, ({ path }) => ({
						namespace: "single",
						path: path.slice(7),
					}));
					builder.onLoad({ filter: /.*/, namespace: "single" }, ({ path }) => ({
						contents: `export { ${path} as bot } from "${specifier}";`,
						resolveDir,
					}));
				},
			},
		],
	});
	assert.equal(outputFiles.length, ids.length);
	const sizes = outputFiles
		.map(({ path, text, contents }) => {
			const id = basename(path, ".js");
			assert.equal(text.match(/animate\(/g)?.length, 1, id);
			assert.equal(text.match(/gear:/g)?.length, 1, id);
			assert.equal(text.match(/personality:/g)?.length, 1, id);
			assert.ok(!text.includes("nomibot.registry"), id);
			assert.ok(text.includes(bots[id].profile.name), id);
			const gzip = gzipSync(contents, { level: 9 }).length;
			assert.ok(gzip < 1024, `${id} carries ${gzip} gzip bytes`);
			if (id === "oxide") {
				assert.match(text, /Rust gears/);
				assert.doesNotMatch(text, /Python coils|Bash prompt/);
				assert.ok(contents.length < 1024, "Oxide should fit in 1 KiB of minified JS");
			}
			return { id, bytes: contents.length, gzip };
		})
		.sort((a, b) => a.bytes - b.bytes);
	const median = sizes[Math.floor(sizes.length / 2)];
	const largest = sizes.at(-1);
	console.log(
		`Single imports (${ids.length}): median ${median.bytes} B, largest ${largest.id} ${largest.bytes} B, max gzip ${Math.max(...sizes.map((s) => s.gzip))} B`,
	);
}
