import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import test, { after, before } from "node:test";
import { fileURLToPath } from "node:url";
import { preview } from "vite";

const { chromium } = createRequire(import.meta.url)("playwright");
const playgroundRoot = fileURLToPath(new URL("..", import.meta.url));
const distDir = join(playgroundRoot, "dist");

let site;
let base;

before(async () => {
	site = await preview({
		root: playgroundRoot,
		preview: { host: "127.0.0.1", port: 0, open: false },
	});
	base = site.resolvedUrls.local[0];
});

after(() => site?.close());

test("landing page index.html stays completely isolated from Fumadocs and MDX chunks", () => {
	const indexHtml = readFileSync(join(distDir, "index.html"), "utf8");
	assert.doesNotMatch(indexHtml, /fumadocs/i);
	assert.doesNotMatch(indexHtml, /docs-search/i);

	const docsHtml = readFileSync(join(distDir, "docs.html"), "utf8");
	assert.match(docsHtml, /Documentation — NomiBot/);

	const searchIndex = JSON.parse(readFileSync(join(distDir, "docs-search.json"), "utf8"));
	assert.equal(searchIndex.type, "advanced");
});

test("/docs portal loads cleanly, supports navigation, static search, theme sync, and preserves true 404s", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());

	const page = await browser.newPage({
		colorScheme: "light",
		viewport: { width: 1280, height: 800 },
	});
	const errors = [];
	const consoleErrors = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("requestfailed", (request) => errors.push(request.url()));
	page.on("console", (msg) => {
		if (msg.type() === "error") consoleErrors.push(msg.text());
	});
	page.setDefaultTimeout(8000);

	// 1. Landing page requests ZERO Fumadocs chunks.
	const landingRequests = [];
	const trackLanding = (request) => landingRequests.push(request.url());
	page.on("request", trackLanding);
	const homeRes = await page.goto(base);
	assert.equal(homeRes?.status(), 200);
	await page.waitForSelector("#chosen");
	page.off("request", trackLanding);
	assert.equal(
		landingRequests.some((url) => /fumadocs|docs-search/i.test(url)),
		false,
		`expected zero fumadocs requests on /, got: ${landingRequests.filter((u) => /fumadocs|docs-search/i.test(u)).join(", ")}`,
	);

	// 2. Unknown routes still return true HTTP 404 (no global SPA catch-all).
	for (const unknownPath of ["nonexistent", "character-lab"]) {
		const notFoundRes = await page.request.get(base + unknownPath);
		assert.equal(notFoundRes.status(), 404, `expected HTTP 404 for /${unknownPath}`);
	}

	// 3. Static search index responds HTTP 200.
	const searchRes = await page.request.get(base + "docs-search.json");
	assert.equal(searchRes.status(), 200);

	// 4. /docs loads cleanly with HTTP 200, sidebar, Overview heading, and live companion preview.
	const docsRes = await page.goto(base + "docs");
	assert.equal(docsRes?.status(), 200);
	await page.evaluate(() => document.fonts.ready);
	await page.waitForSelector("h1");
	assert.equal(await page.locator("h1").first().textContent(), "Overview");
	assert.equal(await page.title(), "Overview — NomiBot Docs");
	await page.waitForSelector("nomi-footer.docs-preview-bot");

	// 5. Client-side navigation between doc pages updates route, heading, and title.
	await page.locator("aside").getByRole("link", { name: "Props & Attributes" }).click();
	await page.waitForFunction(
		() => document.querySelector("h1")?.textContent === "Props & Attributes",
	);
	assert.equal(new URL(page.url()).pathname, "/docs/reference/props-and-attributes");
	assert.equal(await page.title(), "Props & Attributes — NomiBot Docs");
	const propsBody = await page.locator("article").innerText();
	assert.match(propsBody, /showPause/);
	assert.match(propsBody, /pause-control/);

	// Direct deep link into nested /docs/* route also returns HTTP 200.
	const deepRes = await page.goto(base + "docs/companions/expansions");
	assert.equal(deepRes?.status(), 200);
	await page.waitForFunction(
		() => document.querySelector("h1")?.textContent === "Optional Expansions",
	);

	// 6. Static client-side search opens, queries docs-search.json, and navigates to matching page.
	await page.keyboard.press("Control+k");
	const searchInput = page.locator("[data-fd-search-dialog-input]").first();
	await searchInput.waitFor({ state: "visible" });
	await searchInput.fill("Props & Attributes");
	const resultOption = page.locator('#fd-search-list [role="option"]', {
		hasText: /Props & Attributes/i,
	});
	await resultOption.first().waitFor({ state: "visible" });
	await resultOption.first().click();
	await page.waitForFunction(
		() => document.querySelector("h1")?.textContent === "Props & Attributes",
	);

	// 7. Theme toggle switches /docs to dark, persists nomibot.theme, and syncs to /.
	await page.locator("aside [data-theme-toggle]").first().click();
	await page.waitForSelector("html.dark");
	const storedTheme = await page.evaluate(() => localStorage.getItem("nomibot.theme"));
	assert.equal(storedTheme, "dark");

	await page.goto(base);
	await page.waitForSelector("html.dark");
	assert.equal(
		await page.evaluate(() => document.documentElement.classList.contains("dark")),
		true,
	);

	// 8. Responsive overflow check on /docs (mobile + desktop).
	await page.goto(base + "docs");
	await page.waitForSelector("h1");
	for (const width of [390, 1280]) {
		await page.setViewportSize({ width, height: 800 });
		assert.ok(
			await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
			`/docs overflow at ${width}px`,
		);
	}

	assert.deepEqual(consoleErrors, []);
	assert.deepEqual(errors, []);
});
