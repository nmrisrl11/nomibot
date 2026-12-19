import { buildSync } from "esbuild";
import test, { after, before } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { preview } from "vite";
import { buildExpansions } from "../../scripts/expansions.mjs";
import { buildCatalogData } from "../scripts/generate-catalog.mjs";

const { chromium } = createRequire(import.meta.url)("playwright");
const source = readFileSync(new URL("../../nomibot.js", import.meta.url), "utf8");
const { version } = createRequire(import.meta.url)("../../package.json");
const cdn = "https://cdn.jsdelivr.net/npm";
const coreUrl = `${cdn}/nomibot@${version}/nomibot.js`;
const packPrefix = `${cdn}/nomibot@${version}/packs/`;
const distDir = fileURLToPath(new URL("../dist", import.meta.url));
const repoRoot = fileURLToPath(new URL("../..", import.meta.url));
const catalogData = await buildCatalogData();
const expansionVersions = new Map(
	catalogData.packages
		.filter((pkg) => pkg.kind === "expansion")
		.map((pkg) => [pkg.slug, pkg.version]),
);

let site, base;
before(async () => {
	// Ensure expansion standalone scripts exist for live HTML snippet verification in both script orders.
	if (!existsSync(join(repoRoot, "dist/expansions/adventure/packs/camping.js"))) {
		const prevCwd = process.cwd();
		try {
			process.chdir(repoRoot);
			await buildExpansions();
		} finally {
			process.chdir(prevCwd);
		}
	}
	site = await preview({ preview: { host: "127.0.0.1", port: 0, open: false } });
	base = site.resolvedUrls.local[0];
});
after(() => site?.close());

const EXPECTED_TITLE = "NomiBot — Tiny pixel companions that live on your footer";
const EXPECTED_GSC_TOKEN = "wiH5cVCaWj7CVP8HtnVAvwJdvIz6EP0dWlZj1M1GQBY";

function listFilesRecursive(dir) {
	const results = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const fullPath = join(dir, entry.name);
		if (entry.isDirectory()) {
			results.push(...listFilesRecursive(fullPath));
		} else {
			results.push(fullPath);
		}
	}
	return results;
}

async function selectRadixOption(page, triggerSelector, optionName) {
	await page.locator(triggerSelector).click();
	const listbox = page.getByRole("listbox");
	await listbox.waitFor({ state: "visible" });
	await listbox.getByRole("option", { name: optionName, exact: true }).click();
	await listbox.waitFor({ state: "hidden" });
}

async function measureHeroGeometry(page) {
	return page.evaluate(() => {
		const y = window.scrollY;
		const cta = document.querySelector('.hero a[href="#install-guide"]').getBoundingClientRect();
		const anim = document.querySelector("#animation").getBoundingClientRect();
		const roster = document.querySelector("#companions").getBoundingClientRect();
		return {
			ctaTop: Math.round(cta.top + y),
			animTop: Math.round(anim.top + y),
			animLeft: Math.round(anim.left),
			rosterTop: Math.round(roster.top + y),
		};
	});
}

test("production dist excludes character-lab and splits all 58 lazy collection packs cleanly", () => {
	const files = listFilesRecursive(distDir);
	const labPaths = files.filter((filePath) => /character-lab/i.test(filePath));
	assert.deepEqual(labPaths, []);

	for (const filePath of files) {
		if (filePath.endsWith(".html") || filePath.endsWith(".js") || filePath.endsWith(".css")) {
			const content = readFileSync(filePath, "utf8");
			assert.doesNotMatch(content, /character-lab/i, `unexpected character-lab ref in ${filePath}`);
		}
	}

	// Verify index.html has ZERO eager pack-*, export-*, or server.edge modulepreload links.
	const indexHtml = readFileSync(join(distDir, "index.html"), "utf8");
	assert.doesNotMatch(indexHtml, /rel="modulepreload"[^>]+pack-/i);
	assert.doesNotMatch(indexHtml, /rel="modulepreload"[^>]+export-/i);
	assert.doesNotMatch(indexHtml, /rel="modulepreload"[^>]+server\.edge/i);

	// Verify 404.html ships ZERO React runtime (no react-* or server.edge modulepreload/script).
	const notFoundHtml = readFileSync(join(distDir, "404.html"), "utf8");
	assert.doesNotMatch(notFoundHtml, /react-[A-Za-z0-9_-]+\.js/i);
	assert.doesNotMatch(notFoundHtml, /server\.edge/i);

	// Verify zero dead React SSR server.edge chunk emitted in dist/assets/ and all 58 lazy packs split cleanly.
	const assetNames = readdirSync(join(distDir, "assets"));
	assert.deepEqual(
		assetNames.filter((name) => /server\.edge/i.test(name)),
		[],
		"expected zero dead server.edge SSR chunks in dist/assets",
	);
	const packChunks = assetNames.filter((name) => name.startsWith("pack-") && name.endsWith(".js"));
	assert.ok(
		packChunks.length >= 58,
		`expected at least 58 lazy pack chunks (15 bundled + 43 expansion), got ${packChunks.length}`,
	);
	for (const requiredPrefix of [
		"pack-cafe-",
		"pack-languages-",
		"pack-discovery-weather-",
		"pack-legends-mythology-",
		"pack-wildlife-mammals-",
		"pack-adventure-camping-",
	]) {
		assert.ok(
			packChunks.some((name) => name.startsWith(requiredPrefix)),
			`missing lazy chunk prefix ${requiredPrefix}`,
		);
	}
});

test("playground loads deep links, filters packages & collections, handles lazy failure/retry, and avoids layout shift", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
	const errors = [];
	const analyticsRequests = [];
	const requestedPacks = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("requestfailed", (request) => {
		if (!request.url().includes("pack-adventure-extreme-")) {
			errors.push(request.url());
		}
	});
	page.on("request", (request) => {
		const url = request.url();
		if (url.includes("/_vercel/insights") || url.includes("/ph/capture")) {
			analyticsRequests.push(url);
		}
		if (url.includes("/assets/pack-")) {
			requestedPacks.push(url);
		}
	});
	page.setDefaultTimeout(5000);
	await page.goto(base + "?character=orbit");
	await page.evaluate(() => document.fonts.ready);
	assert.equal(await page.title(), EXPECTED_TITLE);

	// Google Search Console verification tag is present in <head>.
	assert.equal(
		await page.locator('meta[name="google-site-verification"]').getAttribute("content"),
		EXPECTED_GSC_TOKEN,
	);

	// Startup overlay is dismissed and non-blocking once React mounts.
	const startupState = await page.evaluate(() => {
		const el = document.getElementById("startup-screen");
		if (!el) return null;
		const style = getComputedStyle(el);
		return {
			complete: el.hasAttribute("data-startup-complete"),
			ariaHidden: el.getAttribute("aria-hidden"),
			visibility: style.visibility,
			pointerEvents: style.pointerEvents,
			introPresent: Boolean(document.querySelector("#root .startup-intro")),
		};
	});
	assert.deepEqual(startupState, {
		complete: true,
		ariaHidden: "true",
		visibility: "hidden",
		pointerEvents: "none",
		introPresent: false,
	});
	const chosen = page.locator("#chosen");
	assert.equal(await chosen.textContent(), "Orbit");

	// Core deep-link requests ZERO expansion chunks at startup.
	assert.equal(
		requestedPacks.some((url) =>
			/pack-(?:adventure|ancient|arts|celebration|culinary|digital|discovery|earth|engineering|infrastructure|legends|skills|wildlife)-/.test(
				url,
			),
		),
		false,
		`expected zero expansion requests on Core startup, got ${requestedPacks.join(", ")}`,
	);

	// Evergreen UI copywriting: no hardcoded byte sizes or static bot counts.
	const bodyText = await page.evaluate(() => document.body.innerText);
	assert.doesNotMatch(bodyText, /\b\d+\s*kB\b/i);
	assert.doesNotMatch(bodyText, /\b\d+\s+(?:pixel\s+)?bots\b/i);

	// Below-fold sections defer until scroll/interaction.
	assert.equal(await page.locator("#footer-studio nomi-footer").count(), 0);
	assert.equal(await page.locator("footer nomi-footer.site-footer-bot").count(), 0);

	// Initial load stays lean (Core 17 + intersecting collection only, not all 1,177 eagerly).
	const initialRegistered = await page.evaluate(() => customElements.get("nomi-bot").roster.length);
	assert.ok(
		initialRegistered >= 17 && initialRegistered < 1177,
		`expected lazy load, got ${initialRegistered}`,
	);

	// Bounded initial tile count in #characters (40 tiles, not all 1,177 dumped on page load).
	assert.equal(await page.locator("#characters button").count(), 40);
	assert.equal(await page.locator('[data-slot="roster-match-count"]').textContent(), "1177");

	// Scrolling toward the below-fold studio hydrates FooterStudio, CodeExporter, PlayGuide, and footer bot.
	await page.locator("#footer-studio").scrollIntoViewIfNeeded();
	await page.waitForSelector("footer nomi-footer.site-footer-bot");
	await page.waitForSelector("#install-command");
	await page.evaluate(() => window.scrollTo(0, 0));

	// Footer renders live .site-footer-bot (pause hidden by default or via ::part) + Buy me a coffee in Resources.
	const footerBot = page.locator("footer nomi-footer.site-footer-bot");
	assert.equal(await footerBot.count(), 1);
	assert.equal(await footerBot.getAttribute("character"), "orbit");
	const footerPauseHidden = await page.evaluate(() => {
		const el = document.querySelector("footer nomi-footer.site-footer-bot");
		const pause = el?.shadowRoot?.querySelector("#pause");
		return !pause || pause.hidden || getComputedStyle(pause).display === "none";
	});
	assert.equal(footerPauseHidden, true);
	const resourcesNav = page.locator("footer").getByRole("navigation", { name: "Resources" });
	assert.equal(
		await page.locator('footer a[href="#install-guide"]').textContent(),
		"Drop it into your footer",
	);
	const supportLink = resourcesNav.getByRole("link", { name: "Buy me a coffee" });
	assert.equal(await supportLink.getAttribute("href"), "https://buymeacoffee.com/nmrisrl11");
	assert.equal(await supportLink.getAttribute("target"), "_blank");
	assert.equal(await supportLink.locator("svg").count(), 1);
	assert.equal(
		await supportLink.evaluate((el) => el.firstChild?.nodeType === Node.TEXT_NODE),
		true,
	);

	// Every <a> element carries a non-empty descriptive title attribute.
	assert.equal(
		await page.evaluate(() => document.querySelectorAll("a:not([title]), a[title='']").length),
		0,
	);

	// Every form field carries an id or name attribute (including inside Customize panel).
	const findUnlabeledControls = () =>
		page.evaluate(() => {
			const issues = [];
			for (const el of document.querySelectorAll("input, select, textarea")) {
				if (!el.id && !el.getAttribute("name")) {
					issues.push(el.outerHTML.slice(0, 80));
				}
			}
			return issues;
		});
	assert.deepEqual(await findUnlabeledControls(), []);
	await page.click("#edit");
	assert.deepEqual(await findUnlabeledControls(), []);
	await page.click("#edit");

	// Zero backdrop-filter / backdrop-blur anywhere on the main playground.
	const homeBlurredNodes = await page.evaluate(() => {
		const blurred = [];
		for (const el of document.querySelectorAll("*")) {
			const style = getComputedStyle(el);
			const bf = style.backdropFilter || "";
			const wbf = style.webkitBackdropFilter || "";
			if ((bf && bf !== "none") || (wbf && wbf !== "none") || style.filter.includes("blur(")) {
				blurred.push({
					tag: el.tagName.toLowerCase(),
					cls: typeof el.className === "string" ? el.className.slice(0, 60) : "",
					backdropFilter: bf || wbf,
					filter: style.filter,
				});
			}
		}
		return blurred;
	});
	assert.deepEqual(homeBlurredNodes, []);

	// Every non-collapsed aria-controls attribute references an existing DOM element ID.
	const brokenAriaControls = await page.evaluate(() => {
		const broken = [];
		for (const el of document.querySelectorAll("[aria-controls]")) {
			if (el.getAttribute("aria-expanded") === "false") continue;
			const ids = (el.getAttribute("aria-controls") || "").trim().split(/\s+/).filter(Boolean);
			for (const id of ids) {
				if (!document.getElementById(id)) {
					broken.push({ tag: el.tagName, role: el.getAttribute("role"), id });
				}
			}
		}
		return broken;
	});
	assert.deepEqual(brokenAriaControls, []);

	// Desktop Collection Rail shows All + 59 collections (16 Base + 43 Expansion) inside a locked-height rail.
	const collectionRail = page.getByRole("navigation", { name: "Collections" });
	assert.equal(await collectionRail.isVisible(), true);
	const railEntries = await collectionRail
		.locator("button[data-collection-filter]")
		.evaluateAll((buttons) =>
			buttons.map((button) => ({
				filter: button.getAttribute("data-collection-filter"),
				pkg: button.getAttribute("data-package-slug"),
				label: button.querySelector("span")?.textContent?.trim() ?? "",
			})),
		);
	assert.equal(railEntries.length, 60);
	assert.equal(railEntries[0].filter, "all");
	assert.equal(railEntries[1].filter, "Core");
	const baseThemedLabels = railEntries.slice(2, 17).map((entry) => entry.label);
	assert.deepEqual(
		baseThemedLabels,
		[...baseThemedLabels].sort((a, b) => a.localeCompare(b)),
	);

	// Uniform tile dimensions and locked tray height (0 CLS).
	const trayBoxBaseline = await page.locator(".roster-tray").boundingBox();
	const tileMetrics = await page.evaluate(() => {
		const tiles = [...document.querySelectorAll("#characters button")];
		return tiles.map((el) => {
			const rect = el.getBoundingClientRect();
			return { w: Math.round(rect.width), h: Math.round(rect.height) };
		});
	});
	assert.equal(tileMetrics.length, 40);
	assert.equal(await page.locator("#characters button span").count(), 0);
	for (const metric of tileMetrics) {
		assert.equal(metric.w, tileMetrics[0].w);
		assert.equal(metric.h, tileMetrics[0].h);
	}

	// Package filter scopes the rail and tiles cleanly with 0 tray height shift.
	await selectRadixOption(page, "#roster-package-select", "Discovery");
	assert.equal(await page.locator('[data-slot="roster-match-count"]').textContent(), "80");
	assert.equal(await collectionRail.locator("button[data-collection-filter]").count(), 5);
	const trayAfterPkg = await page.locator(".roster-tray").boundingBox();
	assert.equal(Math.round(trayAfterPkg.height), Math.round(trayBoxBaseline.height));

	// Clicking Weather collection under Discovery lazily loads all 20 Weather companions.
	await collectionRail.locator('button[data-collection-filter="Weather"]').click();
	assert.equal(await page.locator("#characters button").count(), 20);
	await page.waitForFunction(() =>
		customElements.get("nomi-bot").roster.some((entry) => entry.id === "funnel"),
	);

	// Select Funnel and inspect the docked inspector badges.
	await page.locator("#characters button", { hasText: /^Funnel$/ }).click();
	assert.equal(await chosen.textContent(), "Funnel");
	const inspectorText = await page.locator('[data-slot="companion-inspector"]').textContent();
	assert.ok(inspectorText?.includes("@nomibot/discovery/weather"));
	assert.ok(inspectorText?.includes(`v${expansionVersions.get("discovery")}`));

	// Reset package filter back to All packages.
	await selectRadixOption(page, "#roster-package-select", "All packages");
	assert.equal(await page.locator('[data-slot="roster-match-count"]').textContent(), "1177");

	// Search filters by name, inspiration, signature, collection, and package with empty state & clear recovery.
	const searchInput = page.locator("#companion-search");
	const waitForSingleCompanion = (name) =>
		page.waitForFunction((expected) => {
			const buttons = document.querySelectorAll("#characters button");
			return buttons.length === 1 && buttons[0]?.textContent === expected;
		}, name);

	await searchInput.fill("tyrannosaurus");
	await waitForSingleCompanion("Rexel");
	assert.equal(await page.locator("#characters button").first().textContent(), "Rexel");

	await searchInput.fill("heart burst");
	await waitForSingleCompanion("Pixel");
	assert.equal(await page.locator("#characters button").first().textContent(), "Pixel");

	await searchInput.fill("vercel");
	await waitForSingleCompanion("Peak");
	assert.equal(await page.locator("#characters button").first().textContent(), "Peak");

	await searchInput.fill("@nomibot/legends");
	await page.waitForFunction(() => document.querySelectorAll("#characters button").length === 40);

	// Empty state with "Search all collections" recovery when filtered to a single collection.
	await collectionRail.locator('button[data-collection-filter="Languages"]').click();
	await searchInput.fill("rexel");
	await page.waitForFunction(() => document.querySelectorAll("#characters button").length === 0);
	await page.getByRole("button", { name: "Search all collections", exact: true }).click();
	await page.waitForFunction(() => document.querySelectorAll("#characters button").length === 1);
	assert.equal(await page.locator("#characters button").first().textContent(), "Rexel");

	await searchInput.fill("zzzz-no-match");
	await page.waitForFunction(() => document.querySelectorAll("#characters button").length === 0);
	await page
		.locator(".roster-tray")
		.getByRole("button", { name: "Clear search", exact: true })
		.click();
	await page.waitForFunction(
		() => document.querySelector('[data-slot="roster-match-count"]')?.textContent === "1177",
	);

	// Shuffle and Prev/Next stepper controls update the selected companion and docked inspector.
	const beforeShuffle = await chosen.textContent();
	await page.click("#roster-shuffle");
	const afterShuffle = await chosen.textContent();
	assert.notEqual(afterShuffle, beforeShuffle);
	assert.ok(
		(await page.locator('[data-slot="companion-inspector"]').textContent()).includes(afterShuffle),
	);

	await page.click("#roster-next");
	const afterNext = await chosen.textContent();
	assert.notEqual(afterNext, afterShuffle);
	await page.click("#roster-prev");
	assert.equal(await chosen.textContent(), afterShuffle);

	// Failed lazy expansion load shows Retry UI and recovers cleanly once network returns.
	let blockExtreme = true;
	await page.route("**/assets/pack-adventure-extreme-*.js", (route) => {
		if (blockExtreme) return route.abort();
		return route.continue();
	});
	await collectionRail.locator('button[data-collection-filter="Extreme"]').click();
	await page.locator("#characters button").first().click();
	await page.waitForSelector('[data-slot="stage-load-error"]');
	assert.equal(await page.locator('[data-retry-collection="Extreme"]').isVisible(), true);
	blockExtreme = false;
	await page.locator('[data-retry-collection="Extreme"]').click();
	await page.waitForSelector('[data-slot="stage-load-error"]', { state: "detached" });
	await page.waitForFunction(() =>
		customElements.get("nomi-bot").roster.some((entry) => entry.id === "kitey"),
	);
	await page.unroute("**/assets/pack-adventure-extreme-*.js");

	// Slow expansion load interrupted by switching to another companion never overwrites the new selection.
	let releaseSlowLoad;
	const slowGate = new Promise((resolve) => {
		releaseSlowLoad = resolve;
	});
	await page.route("**/assets/pack-earth-volcanoes-*.js", async (route) => {
		await slowGate;
		await route.continue();
	});
	await collectionRail.locator('button[data-collection-filter="Volcanoes"]').click();
	await page.locator("#characters button").first().click();
	await page.waitForSelector('[data-slot="stage-load-status"]');
	// Switch immediately to Core Twig before Volcanoes resolves.
	await collectionRail.locator('button[data-collection-filter="Core"]').click();
	await page.locator("#characters button", { hasText: /^Twig$/ }).click();
	assert.equal(await chosen.textContent(), "Twig");
	releaseSlowLoad();
	await page.waitForFunction(() =>
		customElements.get("nomi-bot").roster.some((entry) => entry.id === "ashi"),
	);
	assert.equal(await chosen.textContent(), "Twig");
	assert.equal(await page.locator(".stage nomi-bot").getAttribute("character"), "twig");
	await page.unroute("**/assets/pack-earth-volcanoes-*.js");

	// Clicking a representative cast across Core + expansions updates #chosen with zero hero layout shift.
	await page.setViewportSize({ width: 1280, height: 1100 });
	await page.evaluate(() => window.scrollTo(0, 0));
	const baseline = await measureHeroGeometry(page);
	await collectionRail.locator('button[data-collection-filter="Core"]').click();
	for (const button of await page.locator("#characters button").all()) {
		await button.click();
		assert.equal(await chosen.textContent(), await button.textContent());
		assert.equal(await page.title(), EXPECTED_TITLE);
		assert.deepEqual(await measureHeroGeometry(page), baseline);
		await page.click("#signature");
		assert.equal(await page.locator("#animation").getAttribute("data-value"), "signature");
		assert.equal(await page.locator("nomi-bot[mode=signature]").count(), 3);
	}
	await page.setViewportSize({ width: 1280, height: 800 });

	// Opening Radix Select must not introduce horizontal page shift, and keeps "Auto" first + remaining options A-Z.
	const animBeforeOpen = await page.locator("#animation").boundingBox();
	await page.locator("#animation").click();
	const listbox = page.getByRole("listbox");
	await listbox.waitFor({ state: "visible" });
	const modeLabels = (await listbox.getByRole("option").allTextContents()).map((s) => s.trim());
	assert.equal(modeLabels[0], "Auto");
	const sortedRemaining = modeLabels.slice(1);
	assert.deepEqual(
		sortedRemaining,
		[...sortedRemaining].sort((a, b) => a.localeCompare(b)),
	);
	const animWhileOpen = await page.locator("#animation").boundingBox();
	const bodyMarginRight = await page.evaluate(() => getComputedStyle(document.body).marginRight);
	assert.equal(Math.round(animWhileOpen.x), Math.round(animBeforeOpen.x));
	assert.equal(bodyMarginRight, "0px");
	await page.keyboard.press("Escape");
	await listbox.waitFor({ state: "hidden" });

	// Invalid & fixture deep links fall back cleanly to Twig.
	await page.goto(base + "?character=drizzle");
	await page.evaluate(() => document.fonts.ready);
	assert.equal(await chosen.textContent(), "Twig");
	await page.goto(base + "?character=REXEL");
	await page.waitForFunction(
		() => document.querySelector(".stage nomi-bot")?.character?.id === "rexel",
	);
	assert.equal(await chosen.textContent(), "Rexel");

	// Mobile (< md) replaces desktop rail with #roster-collection-select + #roster-package-select without overflow.
	await page.setViewportSize({ width: 390, height: 780 });
	assert.equal(await collectionRail.isVisible(), false);
	assert.equal(await page.locator("#roster-package-select").isVisible(), true);
	assert.equal(await page.locator("#roster-collection-select").isVisible(), true);
	await selectRadixOption(page, "#roster-collection-select", "Ocean");
	assert.equal(await page.locator("#characters button").count(), 20);
	assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
	await selectRadixOption(page, "#roster-collection-select", "All");
	assert.equal(await page.locator('[data-slot="roster-match-count"]').textContent(), "1177");

	for (const width of [320, 390, 768, 1024, 1440]) {
		await page.setViewportSize({ width, height: 780 });
		assert.ok(
			await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
			String(width),
		);
	}
	assert.deepEqual(analyticsRequests, []);
	assert.deepEqual(errors, []);
});

test("footer export produces verified React and dual-order HTML snippets for Core, bundled themes, and all 13 expansions", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
	const errors = [];
	const analyticsRequests = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("requestfailed", (request) => errors.push(request.url()));
	page.on("request", (request) => {
		const url = request.url();
		if (url.includes("/_vercel/insights") || url.includes("/ph/capture")) {
			analyticsRequests.push(url);
		}
	});
	await page.addInitScript(() =>
		Object.defineProperty(navigator, "clipboard", {
			value: {
				writeText: async (text) => {
					window.copied = text;
				},
			},
		}),
	);
	page.setDefaultTimeout(5000);
	await page.goto(base);
	assert.equal(await page.textContent("#chosen"), "Twig");
	await page.locator("#install-guide").scrollIntoViewIfNeeded();
	await page.waitForSelector("#install-command");
	assert.equal(await page.locator("#install-guide h2").textContent(), "Drop it into your footer");
	const exporterText = (await page.locator("#install-guide").textContent()) ?? "";
	assert.equal(exporterText.includes("Footer.tsx"), false, "no Footer.tsx filename badge pill");
	assert.equal(exporterText.includes("index.html"), false, "no index.html filename badge pill");
	assert.equal(
		await page.locator('#install-guide ul[aria-label="What\'s included"] li').count(),
		4,
	);
	assert.equal(await page.textContent("#install-command"), `npm install nomibot@${version}`);
	const defaultSnippet = await page.textContent("#snippet");
	assert.equal(defaultSnippet.match(/^import /gm)?.length, 1);
	assert.ok(defaultSnippet.includes('import NomiBot from "nomibot";'));
	assert.ok(defaultSnippet.includes('character="twig"'));

	// Full-width balanced layout: CodeBlock spans the full exporter workspace width in both React and HTML.
	const reactBlockWidth = (await page.locator("#install-guide #snippet").boundingBox()).width;
	const exporterWidth = (await page.locator("#install-guide").boundingBox()).width;
	assert.ok(
		reactBlockWidth >= exporterWidth * 0.85,
		`expected full-width code block in React mode (${reactBlockWidth}/${exporterWidth})`,
	);
	await selectRadixOption(page, "#language", "HTML");
	assert.equal(await page.locator("#install-command").count(), 0);
	assert.equal(
		((await page.locator("#install-guide").textContent()) ?? "").includes("index.html"),
		false,
		"no index.html filename badge pill in HTML mode",
	);
	const htmlBlockWidth = (await page.locator("#install-guide #snippet").boundingBox()).width;
	assert.equal(Math.round(htmlBlockWidth), Math.round(reactBlockWidth));
	await selectRadixOption(page, "#language", "React");
	await page.waitForSelector("#install-command");

	// #install and #copy-code buttons keep fixed geometry when toggling Copy -> Copied!
	const installBtn = page.locator("#install");
	const installBefore = await installBtn.boundingBox();
	await installBtn.click();
	await page.waitForFunction(() =>
		document.querySelector("#install")?.textContent?.includes("Copied!"),
	);
	const installAfter = await installBtn.boundingBox();
	assert.equal(Math.round(installAfter.x), Math.round(installBefore.x));
	assert.equal(Math.round(installAfter.width), Math.round(installBefore.width));

	const copyBtn = page.locator("#copy-code");
	const copyBefore = await copyBtn.boundingBox();
	await copyBtn.click();
	await page.waitForFunction(() =>
		document.querySelector("#copy-code")?.textContent?.includes("Copied!"),
	);
	const copyAfter = await copyBtn.boundingBox();
	assert.equal(Math.round(copyAfter.x), Math.round(copyBefore.x));
	assert.equal(Math.round(copyAfter.width), Math.round(copyBefore.width));

	const copy = async () => {
		await page.click("#copy-code");
		const code = await page.evaluate(() => window.copied);
		assert.equal(code, await page.textContent("#snippet"));
		return code;
	};

	const previewPage = await browser.newPage();
	await previewPage.route("https://cdn.jsdelivr.net/**", (route) => {
		const url = route.request().url();
		if (url === coreUrl) {
			return route.fulfill({
				body: source,
				contentType: "application/javascript",
				headers: { "Access-Control-Allow-Origin": "*" },
			});
		}
		if (url.startsWith(packPrefix) && url.endsWith(".js")) {
			const packFile = url.slice(packPrefix.length);
			if (/^[a-z]+\.js$/.test(packFile)) {
				return route.fulfill({
					body: readFileSync(new URL(`../../packs/${packFile}`, import.meta.url), "utf8"),
					contentType: "application/javascript",
					headers: { "Access-Control-Allow-Origin": "*" },
				});
			}
		}
		const expMatch = url.match(
			/^https:\/\/cdn\.jsdelivr\.net\/npm\/@nomibot\/([a-z]+)@([^/]+)\/packs\/([a-z]+)\.js$/,
		);
		if (expMatch) {
			const [, pkgSlug, pkgVersion, groupSlug] = expMatch;
			if (pkgVersion !== expansionVersions.get(pkgSlug)) {
				return route.abort();
			}
			return route.fulfill({
				body: readFileSync(
					new URL(`../../dist/expansions/${pkgSlug}/packs/${groupSlug}.js`, import.meta.url),
					"utf8",
				),
				contentType: "application/javascript",
				headers: { "Access-Control-Allow-Origin": "*" },
			});
		}
		return route.abort();
	});

	// Custom credit, XSS escaping, link validation, seasonal, surface toggle, and hide-credit check.
	await page.setViewportSize({ width: 320, height: 760 });
	await page.getByRole("button", { name: "Orbit", exact: true }).click();
	await page.click("#edit");
	const label = 'Made by "Nomer" & {Co} </a><img src=x>';
	await page.fill("#label", label);
	await page.click("#linked");
	await page.fill("#url", "javascript:void(0)");
	assert.ok(await page.isDisabled("#copy-code"));
	await page.fill("#url", "https://example.org/?a=1&b=2");
	await page.click("#seasonal");
	await selectRadixOption(page, "#size", "20px");
	await page
		.getByRole("tablist", { name: "Code surface theme" })
		.getByRole("tab", { name: "Dark" })
		.click();
	const jsx = await copy();
	assert.equal(jsx.match(/^import /gm)?.length, 1);
	assert.match(jsx, /character="orbit"/);
	assert.ok(jsx.includes("#202034") && jsx.includes("seasonal") && jsx.includes("20px"));
	buildSync({ stdin: { contents: jsx, loader: "jsx" }, write: false });
	await selectRadixOption(page, "#language", "HTML");
	const html = await copy();
	assert.ok(html.startsWith(`<script defer src="${coreUrl}"></script>\n<nomi-footer`));
	await previewPage.setContent(html);
	assert.equal(await previewPage.locator("nomi-footer a").textContent(), label);
	assert.equal(await previewPage.locator("a").getAttribute("href"), "https://example.org/?a=1&b=2");
	assert.equal(await previewPage.locator("img").count(), 0);
	await page.click("#show");
	assert.match(await copy(), /hide-credit/);
	await selectRadixOption(page, "#language", "React");
	assert.match(await copy(), /showCredit=\{false\}/);
	await page.click("button[type=reset]");
	await page.waitForFunction(
		() => !document.querySelector("#snippet").textContent.includes("showCredit"),
	);

	// Representative bundled themes (including Developer Universe & void).
	for (const [id, pack] of [
		["crown", "fantasy"],
		["kettle", "everyday"],
		["void", "space"],
		["acorn", "nature"],
		["whale", "ocean"],
		["boba", "cafe"],
		["plush", "arcade"],
		["brush", "studio"],
		["loco", "transit"],
		["floppy", "cyber"],
		["oxide", "languages"],
		["muse", "ai"],
		["peak", "cloud"],
		["cargo", "devtools"],
		["nucleus", "frameworks"],
	]) {
		await page.goto(base + "?character=" + id);
		await page.waitForFunction(
			(target) => document.querySelector(".stage nomi-bot")?.character?.id === target,
			id,
		);
		await page.locator("#install-guide").scrollIntoViewIfNeeded();
		await page.waitForSelector("#install-command");
		assert.equal(await page.textContent("#install-command"), `npm install nomibot@${version}`);
		const component = await copy();
		assert.ok(component.includes(`import NomiBot from "nomibot";\nimport "nomibot/${pack}";`));
		assert.ok(component.includes(`character="${id}"`));
		buildSync({ stdin: { contents: component, loader: "tsx" }, write: false });
		await selectRadixOption(page, "#language", "HTML");
		const markup = await copy();
		assert.ok(
			markup.startsWith(
				`<script defer src="${coreUrl}"></script>\n<script defer src="${packPrefix}${pack}.js"></script>\n<nomi-footer`,
			),
		);
		await previewPage.goto("about:blank");
		await previewPage.setContent(markup);
		assert.equal(await previewPage.locator("nomi-bot").evaluate((bot) => bot.character.id), id);
		await selectRadixOption(page, "#language", "React");
	}

	// All 13 @nomibot/* expansion packages verified in React + HTML (both script load orders!).
	for (const [id, pkgSlug, groupSlug] of [
		["rexel", "discovery", "dinosaurs"],
		["funnel", "discovery", "weather"],
		["mino", "legends", "mythology"],
		["smash", "skills", "sports"],
		["tusk", "infrastructure", "databases"],
		["rusko", "wildlife", "mammals"],
		["reedy", "ancient", "civilizations"],
		["fidda", "arts", "instruments"],
		["pho", "culinary", "cuisine"],
		["grip", "engineering", "robotics"],
		["tux", "digital", "systems"],
		["quartz", "earth", "minerals"],
		["rio", "celebration", "festivals"],
		["tenty", "adventure", "camping"],
	]) {
		await page.goto(base + "?character=" + id);
		await page.waitForFunction(
			(target) => document.querySelector(".stage nomi-bot")?.character?.id === target,
			id,
		);
		await page.locator("#install-guide").scrollIntoViewIfNeeded();
		await page.waitForSelector("#install-command");
		const expVersion = expansionVersions.get(pkgSlug);
		assert.equal(
			await page.textContent("#install-command"),
			`npm install nomibot@${version} @nomibot/${pkgSlug}@${expVersion}`,
		);
		const installSingleLine = await page.locator("#install-command").evaluate((el) => {
			const style = getComputedStyle(el);
			return style.whiteSpace === "nowrap" && el.getBoundingClientRect().height <= 32;
		});
		assert.equal(installSingleLine, true, `${pkgSlug} install command stays single-line`);
		const component = await copy();
		assert.ok(component.startsWith('"use client";\n\n'));
		assert.ok(component.includes(`import NomiBot, { ${id} } from "@nomibot/${pkgSlug}/react";`));
		assert.ok(component.includes(`character={${id}}`));
		buildSync({ stdin: { contents: component, loader: "tsx" }, write: false });

		await selectRadixOption(page, "#language", "HTML");
		const markup = await copy();
		const expScript = `${cdn}/@nomibot/${pkgSlug}@${expVersion}/packs/${groupSlug}.js`;
		assert.ok(
			markup.startsWith(
				`<script defer src="${coreUrl}"></script>\n<script defer src="${expScript}"></script>\n<nomi-footer`,
			),
		);
		// Test normal script order AND reverse script order (expansion before host).
		const lines = markup.split("\n");
		const reversedMarkup = [lines[1], lines[0], ...lines.slice(2)].join("\n");
		for (const variant of [markup, reversedMarkup]) {
			await previewPage.goto("about:blank");
			await previewPage.setContent(variant);
			await previewPage.waitForFunction(
				(target) =>
					document.querySelector("nomi-footer")?.shadowRoot?.querySelector("nomi-bot")?.character
						?.id === target,
				id,
			);
			assert.equal(await previewPage.locator("nomi-bot").evaluate((bot) => bot.character.id), id);
		}
		await selectRadixOption(page, "#language", "React");
	}

	// Clipboard failure falls back to text selection cleanly.
	await page.evaluate(() => {
		navigator.clipboard.writeText = () => Promise.reject();
	});
	await page.click("#copy-code");
	assert.equal(
		await page.evaluate(() => window.getSelection().toString()),
		await page.textContent("#snippet"),
	);
	assert.deepEqual(analyticsRequests, []);
	assert.deepEqual(errors, []);
});

test("theme, keyboard, reduced motion, and SEO discovery assets work across navigation", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const page = await browser.newPage({
		colorScheme: "light",
		viewport: { width: 390, height: 800 },
	});
	page.setDefaultTimeout(6000);
	await page.goto(base + "?character=echo");
	assert.equal(await page.title(), EXPECTED_TITLE);

	// Sticky mobile header and its controls stay pixel-locked across scroll positions (0px jitter) at 390px and 320px.
	const measureHeader = () =>
		page.evaluate(() => {
			const pick = (selector) => {
				const r = document.querySelector(selector).getBoundingClientRect();
				return { top: r.top, left: r.left, width: r.width, height: r.height };
			};
			return {
				header: pick("header"),
				brand: pick('header a[href="./"]'),
				theme: pick('header [aria-label="Dark mode"]'),
				cta: pick('header a[href="#install-guide"]'),
				menu: pick('header button[aria-label="Open navigation menu"]'),
			};
		});
	for (const width of [390, 320]) {
		await page.setViewportSize({ width, height: 800 });
		await page.evaluate(() => window.scrollTo(0, 0));
		const headerAtTop = await measureHeader();
		assert.equal(headerAtTop.header.height, 57, `expected compact sticky header at ${width}px`);
		for (const y of [120, 400, 900, 1600, 0]) {
			await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
			assert.deepEqual(
				await measureHeader(),
				headerAtTop,
				`header shifted at width=${width} scrollY=${y}`,
			);
		}
		assert.ok(
			await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
			`mobile header overflow at ${width}px`,
		);
		if (width >= 380) {
			const quickDocs = page.locator('header a[href="/docs"]:visible');
			assert.equal(await quickDocs.count(), 1, `direct Docs link visible at ${width}px`);
		}
		// Mobile nav popover exposes Studio, Guide, Docs, and GitHub with zero overflow and zero backdrop-blur.
		await page.locator('header button[aria-label="Open navigation menu"]').click();
		const mobileNav = page.getByRole("navigation", { name: "Mobile navigation" });
		await mobileNav.waitFor({ state: "visible" });
		for (const label of ["Studio", "Guide", "Docs", "GitHub"]) {
			const link = mobileNav.getByRole("link", { name: label });
			assert.equal(await link.isVisible(), true, `mobile nav link ${label} at ${width}px`);
			assert.ok((await link.getAttribute("title"))?.length, `mobile nav ${label} title`);
		}
		assert.equal(await mobileNav.getByRole("link", { name: "Docs" }).getAttribute("href"), "/docs");
		assert.ok(
			await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
			`mobile nav popover overflow at ${width}px`,
		);
		const popoverBlurred = await page.evaluate(() => {
			const nodes = [];
			for (const el of document.querySelectorAll("*")) {
				const s = getComputedStyle(el);
				const bf = s.backdropFilter || "";
				const wbf = s.webkitBackdropFilter || "";
				if ((bf && bf !== "none") || (wbf && wbf !== "none") || s.filter.includes("blur(")) {
					nodes.push(el.tagName);
				}
			}
			return nodes;
		});
		assert.deepEqual(popoverBlurred, [], `zero backdrop-blur with mobile nav open at ${width}px`);
		await page.keyboard.press("Escape");
		await mobileNav.waitFor({ state: "hidden" });
	}
	await page.setViewportSize({ width: 390, height: 800 });

	await page.click('[aria-label="Dark mode"]');
	await page.reload();
	await page.waitForSelector("html.dark");
	await page.locator(".stage nomi-bot button").press("p");
	assert.equal(await page.locator(".stage nomi-bot").getAttribute("character"), "echo");
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.waitForSelector("#pause:disabled");

	// JSON-LD structured data exists and parses cleanly.
	const jsonLd = await page.evaluate(() => {
		const script = document.querySelector('script[type="application/ld+json"]');
		return script ? JSON.parse(script.textContent) : null;
	});
	assert.ok(jsonLd && Array.isArray(jsonLd["@graph"]) && jsonLd["@graph"].length >= 3);

	// SEO, PWA, and discovery assets respond 200 on the preview server and align with v1.0.0 + /docs.
	for (const asset of [
		"manifest.webmanifest",
		"robots.txt",
		"sitemap.xml",
		"llms.txt",
		"favicon.ico",
		"og-image.jpg",
	]) {
		const response = await page.request.get(base + asset);
		assert.equal(response.status(), 200, asset);
	}

	const robotsTxt = await (await page.request.get(base + "robots.txt")).text();
	assert.match(robotsTxt, /Allow:\s*\//);
	assert.match(robotsTxt, /Sitemap:\s*https:\/\/try-nomibot\.vercel\.app\/sitemap\.xml/);

	const sitemapXml = await (await page.request.get(base + "sitemap.xml")).text();
	const sitemapLocs = Array.from(sitemapXml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1]);
	assert.equal(sitemapLocs.length, 12, "sitemap lists home + 11 /docs routes");
	assert.ok(sitemapLocs.includes("https://try-nomibot.vercel.app/"));
	assert.ok(sitemapLocs.includes("https://try-nomibot.vercel.app/docs"));
	assert.ok(sitemapLocs.includes("https://try-nomibot.vercel.app/docs/quick-start"));
	assert.ok(sitemapLocs.includes("https://try-nomibot.vercel.app/docs/reference/authoring"));

	const llmsTxt = await (await page.request.get(base + "llms.txt")).text();
	assert.match(llmsTxt, /nomibot@1\.0\.0/);
	assert.match(llmsTxt, /MIT/);
	assert.match(llmsTxt, /showPause/);
	assert.match(llmsTxt, /pause-control/);
	for (const loc of sitemapLocs) {
		assert.ok(llmsTxt.includes(loc), `llms.txt includes ${loc}`);
	}
});

test("404 page renders interactive meadow companion, respects theme, and avoids overflow", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const page = await browser.newPage({
		colorScheme: "light",
		viewport: { width: 1280, height: 800 },
	});
	const errors = [];
	const analyticsRequests = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("requestfailed", (request) => errors.push(request.url()));
	page.on("request", (request) => {
		const url = request.url();
		if (url.includes("/_vercel/insights") || url.includes("/ph/capture")) {
			analyticsRequests.push(url);
		}
	});
	page.setDefaultTimeout(5000);

	await page.goto(base + "404.html");
	await page.evaluate(() => document.fonts.ready);

	assert.equal(await page.title(), "Page not found — NomiBot");
	assert.equal(await page.locator('meta[name="robots"]').getAttribute("content"), "noindex");

	const status = page.locator(".not-found-status");
	assert.equal(await status.isVisible(), true);
	assert.match((await status.textContent()) ?? "", /404/);
	assert.equal(await page.locator("h1").isVisible(), true);

	// Live <nomi-bot> and meadow canvas are mounted and interactive.
	const bot = page.locator("#nf-bot");
	assert.equal(await bot.count(), 1);
	assert.equal(await bot.getAttribute("character"), "twig");
	const botButton = page.locator("#nf-bot button");
	assert.equal(await botButton.isVisible(), true);
	const meadowSize = await page.evaluate(() => {
		const c = document.getElementById("nf-meadow");
		return c ? { w: c.width, h: c.height } : null;
	});
	assert.ok(meadowSize && meadowSize.w > 0 && meadowSize.h > 0);

	// Swapping companions cycles through the full 1,177 roster and updates headline + signature button.
	await page.click("#nf-swap");
	assert.equal(await bot.getAttribute("character"), "pixel");
	assert.equal(await page.locator("#nf-bot-name").textContent(), "Pixel");
	assert.equal(await page.locator("#nf-counter").textContent(), "02 / 1177");
	assert.equal(await page.locator("#nf-signature-label").textContent(), "Heart burst");

	// Signature move activates signature mode and Explore 404 resumes auto mode.
	await page.click("#nf-signature");
	assert.equal(await bot.getAttribute("mode"), "signature");
	await page.click("#nf-visit");
	assert.equal(await bot.getAttribute("mode"), "auto");

	// Keyboard petting works directly on the live companion.
	await botButton.press("p");
	assert.equal(await bot.getAttribute("character"), "pixel");

	// All links on 404 carry descriptive titles and include playground + companions CTAs.
	assert.equal(
		await page.evaluate(() => document.querySelectorAll("a:not([title]), a[title='']").length),
		0,
	);
	assert.ok((await page.locator('a[href="/"]').count()) >= 2);
	assert.ok((await page.locator('a[href="/#companions"]').count()) >= 1);

	for (const width of [320, 1280]) {
		await page.setViewportSize({ width, height: 800 });
		assert.ok(
			await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
			`404 light overflow at ${width}px`,
		);
	}

	// Theme toggle persists nomibot.theme = "dark" and survives reload without light FOUC.
	await page.click("#nf-theme-toggle");
	await page.waitForSelector("html.dark");
	await page.reload();
	await page.waitForSelector("html.dark");
	const darkState = await page.evaluate(() => ({
		hasDarkClass: document.documentElement.classList.contains("dark"),
		colorScheme: document.documentElement.style.colorScheme,
		themeColor: document.querySelector('meta[name="theme-color"]')?.getAttribute("content") ?? null,
	}));
	assert.deepEqual(darkState, {
		hasDarkClass: true,
		colorScheme: "dark",
		themeColor: "#11121c",
	});

	for (const width of [320, 1280]) {
		await page.setViewportSize({ width, height: 800 });
		assert.ok(
			await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
			`404 dark overflow at ${width}px`,
		);
	}

	const notFoundBlurred = await page.evaluate(() => {
		const blurred = [];
		for (const el of document.querySelectorAll("*")) {
			const s = getComputedStyle(el);
			const bf = s.backdropFilter || "";
			const wbf = s.webkitBackdropFilter || "";
			if ((bf && bf !== "none") || (wbf && wbf !== "none") || s.filter.includes("blur(")) {
				blurred.push(el.tagName);
			}
		}
		return blurred;
	});
	assert.deepEqual(notFoundBlurred, []);

	assert.deepEqual(analyticsRequests, []);
	assert.deepEqual(errors, []);
});
