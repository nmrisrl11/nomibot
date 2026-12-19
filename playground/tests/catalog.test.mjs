import assert from "node:assert/strict";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { buildSync } from "esbuild";
import { buildCatalogData } from "../scripts/generate-catalog.mjs";

const playgroundSrc = fileURLToPath(new URL("../src", import.meta.url));

function importTsModule(relativePath) {
	const entry = fileURLToPath(new URL(relativePath, import.meta.url));
	const bundled = buildSync({
		entryPoints: [entry],
		bundle: true,
		format: "esm",
		platform: "node",
		write: false,
		alias: { "@": playgroundSrc },
	});
	const codeUrl = `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString("base64")}`;
	return import(codeUrl);
}

test("generated playground catalog matches released src/ and expansions/ sources exactly", async () => {
	const data = await buildCatalogData();
	const generated = await importTsModule("../src/lib/catalog.generated.ts");

	assert.equal(generated.HOST_VERSION, data.hostVersion);
	assert.deepEqual(generated.PACKAGES, data.packages);
	assert.deepEqual(generated.COLLECTIONS_META, data.collections);
	assert.deepEqual(generated.COMPACT_CATALOG, data.rows);

	// 17 Core + 300 bundled + 860 expansion = 1,177 unique companions across 14 packages and 59 collections.
	assert.equal(data.packages.length, 14);
	assert.equal(data.collections.length, 59);
	assert.equal(data.rows.length, 1177);

	const ids = data.rows.map((row) => row[0]);
	assert.equal(new Set(ids).size, 1177);

	const coreCount = data.rows.filter((row) => data.collections[row[5]].kind === "core").length;
	const bundledCount = data.rows.filter(
		(row) => data.collections[row[5]].kind === "bundled",
	).length;
	const expansionCount = data.rows.filter(
		(row) => data.collections[row[5]].kind === "expansion",
	).length;
	assert.equal(coreCount, 17);
	assert.equal(bundledCount, 300);
	assert.equal(expansionCount, 860);

	// Internal test fixtures must never appear in the public playground catalog.
	assert.equal(ids.includes("drizzle"), false);
	assert.equal(ids.includes("squall"), false);

	// Verify voidBot alias on hydrated catalog.
	const { CATALOG } = await importTsModule("../src/lib/catalog.ts");
	const voidEntry = CATALOG.find((c) => c.id === "void");
	assert.ok(voidEntry);
	assert.equal(voidEntry.exportName, "voidBot");

	// Independent verified versions per package.
	const basePkg = data.packages.find((pkg) => pkg.slug === "nomibot");
	assert.ok(basePkg);
	assert.equal(basePkg.version, data.hostVersion);
	const expansionPkgs = data.packages.filter((pkg) => pkg.kind === "expansion");
	assert.equal(expansionPkgs.length, 13);
	for (const pkg of expansionPkgs) {
		assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
		assert.equal(pkg.npmName, `@nomibot/${pkg.slug}`);
	}

	// Weather belongs strictly to @nomibot/discovery (never @nomibot/weather or nomibot/weather).
	const weatherMeta = data.collections.find((c) => c.slug === "weather");
	assert.ok(weatherMeta);
	assert.equal(weatherMeta.npmName, "@nomibot/discovery");
	assert.equal(weatherMeta.subpath, "@nomibot/discovery/weather");
	assert.equal(weatherMeta.packFile, "packs/weather.js");
});

test("exporter logic produces valid snippets, voidBot alias, and independent versions across all packages", async () => {
	const exp = await importTsModule("../src/lib/export.ts");
	const data = await buildCatalogData();

	// Core snippet
	assert.equal(exp.installCommandFor("twig"), `npm install nomibot@${data.hostVersion}`);
	assert.equal(exp.packScriptUrlFor("twig"), null);
	const coreTsx = exp.generateSnippet("twig", exp.defaults, "light", "react");
	assert.ok(coreTsx.includes('import NomiBot from "nomibot";'));
	assert.ok(coreTsx.includes('character="twig"'));
	assert.doesNotMatch(coreTsx, /"use client"/);
	buildSync({ stdin: { contents: coreTsx, loader: "tsx" }, write: false });

	// Bundled theme snippet (including reserved-word `void`)
	assert.equal(exp.installCommandFor("void"), `npm install nomibot@${data.hostVersion}`);
	assert.equal(
		exp.packScriptUrlFor("void"),
		`https://cdn.jsdelivr.net/npm/nomibot@${data.hostVersion}/packs/space.js`,
	);
	const voidTsx = exp.generateSnippet("void", exp.defaults, "dark", "react");
	assert.ok(voidTsx.includes('import "nomibot/space";'));
	assert.ok(voidTsx.includes('character="void"'));
	buildSync({ stdin: { contents: voidTsx, loader: "tsx" }, write: false });

	// Every single expansion package (13) and collection (43) emits clean client-component React + versioned HTML pack URLs.
	const expansionCollections = data.collections.filter((c) => c.kind === "expansion");
	assert.equal(expansionCollections.length, 43);
	for (const meta of expansionCollections) {
		const sampleRow = data.rows.find((row) => data.collections[row[5]].name === meta.name);
		assert.ok(sampleRow, meta.name);
		const id = sampleRow[0];
		assert.equal(
			exp.installCommandFor(id),
			`npm install nomibot@${data.hostVersion} ${meta.npmName}@${meta.packageVersion}`,
		);
		assert.equal(
			exp.packScriptUrlFor(id),
			`https://cdn.jsdelivr.net/npm/${meta.npmName}@${meta.packageVersion}/${meta.packFile}`,
		);
		const tsx = exp.generateSnippet(id, exp.defaults, "light", "react");
		assert.ok(tsx.startsWith('"use client";\n\n'));
		assert.ok(tsx.includes(`import NomiBot, { ${id} } from "${meta.npmName}/react";`));
		assert.ok(tsx.includes(`character={${id}}`));
		buildSync({ stdin: { contents: tsx, loader: "tsx" }, write: false });
	}
});
