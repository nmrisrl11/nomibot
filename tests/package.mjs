import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";

const [pkg] = JSON.parse(
	execFileSync(
		process.execPath,
		[process.env.npm_execpath, "pack", "--dry-run", "--json", "--silent"],
		{ encoding: "utf8" },
	),
);
console.log(pkg.filename, pkg.size, "bytes compressed");
assert.deepEqual(pkg.files.map((f) => f.path).sort(), [
	"README.md",
	"index.d.ts",
	"index.js",
	"nomibot.js",
	"package.json",
]);
assert.ok(pkg.size <= 40000, "Review changes exceeding the 40 kB package budget");
await import("../nomibot.js");
