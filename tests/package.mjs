import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const [pkg] = JSON.parse(
	execFileSync(
		process.execPath,
		[process.env.npm_execpath, "pack", "--dry-run", "--json", "--silent"],
		{ encoding: "utf8" },
	),
);
console.log(pkg.filename, pkg.size, "bytes compressed");

const expectedFiles = [
	"README.md",
	"bots.d.ts",
	"bots.js",
	"index.d.ts",
	"index.js",
	"nomibot.js",
	"package.json",
	"packs/all.js",
	"packs/arcade.js",
	"packs/cafe.js",
	"packs/cyber.js",
	"packs/everyday.js",
	"packs/fantasy.js",
	"packs/nature.js",
	"packs/ocean.js",
	"packs/pack.d.ts",
	"packs/space.js",
	"packs/studio.js",
	"packs/transit.js",
];

assert.deepEqual(pkg.files.map((f) => f.path).sort(), expectedFiles);

const coreBuf = readFileSync(new URL("../nomibot.js", import.meta.url));
const coreGz = gzipSync(coreBuf, { level: 9 }).length;
console.log(`Core nomibot.js: ${coreBuf.length} B raw, ${coreGz} B gzip`);
assert.ok(coreBuf.length <= 58000, `Core nomibot.js raw ${coreBuf.length} exceeds 58 kB budget`);
assert.ok(coreGz <= 22000, `Core nomibot.js gzip ${coreGz} exceeds 22 kB budget`);

for (const slug of [
	"fantasy",
	"everyday",
	"space",
	"nature",
	"ocean",
	"cafe",
	"arcade",
	"studio",
	"transit",
	"cyber",
]) {
	const buf = readFileSync(new URL(`../packs/${slug}.js`, import.meta.url));
	const gz = gzipSync(buf, { level: 9 }).length;
	assert.ok(gz <= 9000, `packs/${slug}.js gzip ${gz} exceeds 9 kB budget`);
}

const allGz = gzipSync(readFileSync(new URL("../packs/all.js", import.meta.url)), {
	level: 9,
}).length;
assert.ok(allGz <= 58000, `packs/all.js gzip ${allGz} exceeds 58 kB budget`);

const botsGz = gzipSync(readFileSync(new URL("../bots.js", import.meta.url)), { level: 9 }).length;
assert.ok(botsGz <= 60000, `bots.js gzip ${botsGz} exceeds 60 kB budget`);

assert.ok(pkg.size <= 215000, `Package tarball ${pkg.size} exceeds 215 kB compressed budget`);

await import("../nomibot.js");
await import("../packs/cafe.js");
await import("../packs/studio.js");
await import("../packs/transit.js");
await import("../packs/cyber.js");
const bots = await import("../bots.js");
assert.equal(bots.boba.profile.name, "Boba");
assert.equal(bots.brush.profile.name, "Brush");
assert.equal(bots.loco.profile.name, "Loco");
assert.equal(bots.floppy.profile.name, "Floppy");
assert.equal(bots.voidBot.profile.name, "Void");
assert.equal(bots.void, bots.voidBot);
