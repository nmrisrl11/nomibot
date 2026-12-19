import { buildSync } from "esbuild";
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const source = readFileSync(new URL("../../nomibot.js", import.meta.url), "utf8");
const { version } = createRequire(import.meta.url)("../../package.json");
const cdn = "https://cdn.jsdelivr.net/npm";
const coreUrl = `${cdn}/nomibot@${version}/nomibot.js`;
const packPrefix = `${cdn}/nomibot@${version}/packs/`;
const distDir = fileURLToPath(new URL("../dist", import.meta.url));

import { preview } from "vite";
import { before, after } from "node:test";
let site, base;
before(async () => {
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
	await page.getByRole("option", { name: optionName, exact: true }).click();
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

test("production dist excludes all dev-only character-lab artifacts", () => {
	const files = listFilesRecursive(distDir);
	const labPaths = files.filter((filePath) => /character-lab/i.test(filePath));
	assert.deepEqual(labPaths, []);

	for (const filePath of files) {
		if (filePath.endsWith(".html") || filePath.endsWith(".js") || filePath.endsWith(".css")) {
			const content = readFileSync(filePath, "utf8");
			assert.doesNotMatch(content, /character-lab/i, `unexpected character-lab ref in ${filePath}`);
		}
	}
});

test("playground loads deep links, previews every character, and supports roster browser without layout shift", async (t) => {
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

	// Evergreen UI copywriting: no hardcoded byte sizes or static bot counts.
	const bodyText = await page.evaluate(() => document.body.innerText);
	assert.doesNotMatch(bodyText, /\b\d+\s*kB\b/i);
	assert.doesNotMatch(bodyText, /\b\d+\s+(?:pixel\s+)?bots\b/i);

	// Header and footer omit static count badges; below-fold sections defer until scroll/interaction.
	assert.doesNotMatch(await page.locator("header").textContent(), /\b\d+\s+bots\b/i);
	assert.doesNotMatch(await page.locator("footer").textContent(), /\b\d+\s+bots\b/i);
	assert.equal(await page.locator("#footer-studio nomi-footer").count(), 0);
	assert.equal(await page.locator("footer nomi-footer.site-footer-bot").count(), 0);

	// Initial load stays lean (Core 17 + intersecting collection only, not all 317 bots eagerly).
	const initialRegistered = await page.evaluate(() => customElements.get("nomi-bot").roster.length);
	assert.ok(
		initialRegistered >= 17 && initialRegistered < 317,
		`expected lazy load, got ${initialRegistered}`,
	);

	// Scrolling toward the below-fold studio hydrates FooterStudio, CodeExporter, PlayGuide, and footer bot.
	await page.locator("#footer-studio").scrollIntoViewIfNeeded();
	await page.waitForSelector("footer nomi-footer.site-footer-bot");
	await page.waitForSelector("#install-command");
	await page.evaluate(() => window.scrollTo(0, 0));

	// Footer renders live .site-footer-bot (pause hidden via ::part) + Buy me a coffee in Resources.
	const footerBot = page.locator("footer nomi-footer.site-footer-bot");
	assert.equal(await footerBot.count(), 1);
	assert.equal(await footerBot.getAttribute("character"), "orbit");
	const footerPauseDisplay = await page.evaluate(() => {
		const el = document.querySelector("footer nomi-footer.site-footer-bot");
		const pause = el?.shadowRoot?.querySelector("#pause");
		return pause ? getComputedStyle(pause).display : null;
	});
	assert.equal(footerPauseDisplay, "none");
	const resourcesNav = page.locator("footer").getByRole("navigation", { name: "Resources" });
	const supportLink = resourcesNav.getByRole("link", { name: "Buy me a coffee" });
	assert.equal(await supportLink.getAttribute("href"), "https://buymeacoffee.com/nmrisrl11");
	assert.equal(await supportLink.getAttribute("target"), "_blank");
	assert.equal(await supportLink.locator("svg").count(), 1);
	assert.equal(
		await supportLink.evaluate((el) => el.firstChild?.nodeType === Node.TEXT_NODE),
		true,
	);

	// Every <a> element on the page carries a non-empty descriptive title attribute.
	assert.equal(
		await page.evaluate(() => document.querySelectorAll("a:not([title]), a[title='']").length),
		0,
	);

	// Every form field carries an id or name attribute (0 DevTools form-field issues).
	const unlabeledControls = await page.evaluate(() => {
		const issues = [];
		for (const el of document.querySelectorAll("input, select, textarea")) {
			if (!el.id && !el.getAttribute("name")) {
				issues.push(el.outerHTML.slice(0, 80));
			}
		}
		return issues;
	});
	assert.deepEqual(unlabeledControls, []);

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

	// Desktop Collection Rail keeps All, Core, then themed collections A-Z, with uniform tile dimensions and locked tray height (0 CLS).
	const expectedCollectionLabels = [
		"All",
		"Core",
		"AI Agents",
		"Arcade",
		"Cafe",
		"Cloud",
		"Cyber",
		"DevTools",
		"Everyday",
		"Fantasy",
		"Frameworks",
		"Languages",
		"Nature",
		"Ocean",
		"Space",
		"Studio",
		"Transit",
	];
	const expectedCollectionFilters = ["all", ...expectedCollectionLabels.slice(1)];
	const waitForTileCount = (expected) =>
		page.waitForFunction(
			(count) => document.querySelectorAll("#characters button").length === count,
			expected,
		);
	await waitForTileCount(317);
	const collectionRail = page.getByRole("navigation", { name: "Collections" });
	assert.equal(await collectionRail.isVisible(), true);
	const railEntries = await collectionRail
		.locator("button[data-collection-filter]")
		.evaluateAll((buttons) =>
			buttons.map((button) => ({
				filter: button.getAttribute("data-collection-filter"),
				label: button.querySelector("span")?.textContent?.trim() ?? "",
			})),
		);
	assert.deepEqual(
		railEntries.map((entry) => entry.filter),
		expectedCollectionFilters,
	);
	assert.deepEqual(
		railEntries.map((entry) => entry.label),
		expectedCollectionLabels,
	);
	const themedRailLabels = railEntries.slice(2).map((entry) => entry.label);
	assert.deepEqual(
		themedRailLabels,
		[...themedRailLabels].sort((a, b) => a.localeCompare(b)),
	);
	const trayBoxBaseline = await page.locator(".roster-tray").boundingBox();
	const tileMetrics = await page.evaluate(() => {
		const tiles = [...document.querySelectorAll("#characters button")];
		return tiles.map((el) => {
			const rect = el.getBoundingClientRect();
			return { w: Math.round(rect.width), h: Math.round(rect.height) };
		});
	});
	assert.equal(tileMetrics.length, 317);
	assert.equal(await page.locator("#characters button span").count(), 0);
	for (const metric of tileMetrics) {
		assert.equal(metric.w, tileMetrics[0].w);
		assert.equal(metric.h, tileMetrics[0].h);
	}

	for (const [filterValue, expectedCount] of Object.entries({
		Core: 17,
		"AI Agents": 20,
		Arcade: 20,
		Cafe: 20,
		Cloud: 20,
		Cyber: 20,
		DevTools: 20,
		Everyday: 20,
		Fantasy: 20,
		Frameworks: 20,
		Languages: 20,
		Nature: 20,
		Ocean: 20,
		Space: 20,
		Studio: 20,
		Transit: 20,
		all: 317,
	})) {
		const railButton = collectionRail.locator(`button[data-collection-filter="${filterValue}"]`);
		await railButton.click();
		assert.equal(await railButton.getAttribute("aria-pressed"), "true");
		assert.equal(await page.locator("#characters button").count(), expectedCount);
		const trayBox = await page.locator(".roster-tray").boundingBox();
		assert.equal(Math.round(trayBox.height), Math.round(trayBoxBaseline.height));
	}

	// Selecting themed collections via the rail lazily registers their companions on demand.
	await page.waitForFunction(() =>
		customElements.get("nomi-bot").roster.some((entry) => entry.id === "floppy"),
	);

	// Docked inspector collection badge jumps directly to that companion's collection in the rail.
	await page
		.locator('[data-slot="companion-inspector"] button[aria-label="View Core collection"]')
		.click();
	assert.equal(await page.locator("#characters button").count(), 17);
	await collectionRail.locator('button[data-collection-filter="all"]').click();
	assert.equal(await page.locator("#characters button").count(), 317);

	// Search filters by name, personality, signature, and collection with empty state & clear recovery.
	const searchInput = page.locator("#companion-search");
	await searchInput.fill("prism");
	await waitForTileCount(1);
	assert.equal(await page.locator("#characters button").first().textContent(), "Prism");
	assert.equal(
		Math.round((await page.locator(".roster-tray").boundingBox()).height),
		Math.round(trayBoxBaseline.height),
	);

	await searchInput.fill("heart burst");
	await waitForTileCount(1);
	assert.equal(await page.locator("#characters button").first().textContent(), "Pixel");

	await searchInput.fill("vercel");
	await waitForTileCount(1);
	assert.equal(await page.locator("#characters button").first().textContent(), "Peak");
	await searchInput.fill("space");
	await waitForTileCount(20);
	await searchInput.fill("cafe");
	await waitForTileCount(20);
	await searchInput.fill("arcade");
	await waitForTileCount(20);
	await searchInput.fill("transit");
	await waitForTileCount(20);
	await searchInput.fill("languages");
	await waitForTileCount(20);
	await collectionRail.locator('button[data-collection-filter="Languages"]').click();
	await searchInput.fill("rust");
	await waitForTileCount(1);
	assert.equal(await page.locator("#characters button").first().textContent(), "Oxide");
	await collectionRail.locator('button[data-collection-filter="all"]').click();
	await searchInput.fill("cyber");
	await waitForTileCount(20);
	await page.locator('#companions button[aria-label="Clear search"]').click();
	await waitForTileCount(317);

	await searchInput.fill("zzzz-no-match");
	await waitForTileCount(0);
	assert.equal(
		Math.round((await page.locator(".roster-tray").boundingBox()).height),
		Math.round(trayBoxBaseline.height),
	);
	await page
		.locator(".roster-tray")
		.getByRole("button", { name: "Clear search", exact: true })
		.click();
	await waitForTileCount(317);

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

	// Clicking every companion in the roster updates #chosen and avoids hero layout shift.
	await page.setViewportSize({ width: 1280, height: 1100 });
	await page.evaluate(() => window.scrollTo(0, 0));
	const baseline = await measureHeroGeometry(page);
	const buttons = page.locator("#characters button");
	assert.equal(await buttons.count(), 317);
	for (const button of await buttons.all()) {
		await button.click();
		assert.equal(await chosen.textContent(), await button.textContent());
		assert.equal(await page.title(), EXPECTED_TITLE);
		const current = await measureHeroGeometry(page);
		assert.deepEqual(current, baseline);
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
	assert.ok(sortedRemaining.includes("Signature"));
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

	// Shadow DOM pause button renders a crisp SVG path (not "Ⅱ" text).
	const pauseInfo = await page.evaluate(() => {
		const footer = document.querySelector("#footer-studio nomi-footer");
		const pause = footer?.shadowRoot?.querySelector("#pause");
		const path = pause?.querySelector("svg path");
		return {
			text: pause?.textContent?.trim() ?? null,
			d: path?.getAttribute("d") ?? null,
		};
	});
	assert.equal(pauseInfo.text, "");
	assert.ok(pauseInfo.d && pauseInfo.d.length > 0);
	assert.ok(!pauseInfo.text.includes("Ⅱ"));

	// Preview card height stays stable when toggling Customize, #linked, and #show.
	const firstFooterPreview = page.locator("#footer-studio nomi-footer").first().locator("..");
	const previewBefore = await firstFooterPreview.boundingBox();
	await page.click("#edit");
	await page.fill("#label", "Made by Nomer");
	assert.equal(await page.locator('#footer-studio nomi-footer[credit="Made by Nomer"]').count(), 2);
	assert.equal(await page.locator('footer nomi-footer[credit="Created by Nomer"]').count(), 1);
	await page.click("#linked");
	assert.equal(
		await page.evaluate(() => document.querySelectorAll("a:not([title]), a[title='']").length),
		0,
	);
	const previewAfterLinked = await firstFooterPreview.boundingBox();
	assert.equal(Math.round(previewAfterLinked.height), Math.round(previewBefore.height));
	await page.click("#show");
	const previewAfterHide = await firstFooterPreview.boundingBox();
	assert.equal(Math.round(previewAfterHide.height), Math.round(previewBefore.height));
	await page.click("#show");
	await page.click("#linked");

	await page.click("[data-visit=tour]");
	assert.equal(await page.locator("#animation").getAttribute("data-value"), "auto");

	// Mobile (< md) replaces the vertical rail with a compact Radix Select in the same All, Core, A-Z order without horizontal overflow.
	await page.setViewportSize({ width: 390, height: 780 });
	assert.equal(await collectionRail.isVisible(), false);
	assert.equal(await page.locator("#roster-collection-select").isVisible(), true);
	await page.locator("#roster-collection-select").click();
	const mobileCollectionListbox = page.getByRole("listbox");
	await mobileCollectionListbox.waitFor({ state: "visible" });
	const mobileCollectionLabels = await mobileCollectionListbox
		.getByRole("option")
		.evaluateAll((options) =>
			options.map((option) => (option.textContent ?? "").replace(/\s*\d+\s*$/, "").trim()),
		);
	assert.deepEqual(mobileCollectionLabels, expectedCollectionLabels);
	await mobileCollectionListbox.getByRole("option", { name: "Ocean", exact: true }).click();
	assert.equal(await page.locator("#characters button").count(), 20);
	assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
	await selectRadixOption(page, "#roster-collection-select", "All");
	assert.equal(await page.locator("#characters button").count(), 317);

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

test("footer export preserves custom text, links, styles and unified single-package snippets without button shift", async (t) => {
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
	assert.equal(await page.textContent("#install-command"), `npm install nomibot@${version}`);
	const defaultSnippet = await page.textContent("#snippet");
	assert.equal(defaultSnippet.match(/^import /gm)?.length, 1);
	assert.ok(defaultSnippet.includes('import NomiBot from "nomibot";'));
	assert.ok(defaultSnippet.includes('character="twig"'));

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
	const copy = async () => {
		await page.click("#copy-code");
		const code = await page.evaluate(() => window.copied);
		assert.equal(code, await page.textContent("#snippet"));
		return code;
	};
	const jsx = await copy();
	assert.equal(jsx.match(/^import /gm)?.length, 1);
	assert.doesNotMatch(jsx, /import "nomibot\//);
	assert.match(jsx, /character="orbit"/);
	assert.ok(jsx.includes("#202034") && jsx.includes("seasonal") && jsx.includes("20px"));
	buildSync({ stdin: { contents: jsx, loader: "jsx" }, write: false });
	await selectRadixOption(page, "#language", "HTML");
	const html = await copy();
	assert.ok(html.startsWith(`<script defer src="${coreUrl}"></script>\n<nomi-footer`));
	assert.doesNotMatch(html, /\/packs\//);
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
		return route.abort();
	});
	await previewPage.setContent(html);
	assert.equal(await previewPage.locator("nomi-footer a").textContent(), label);
	assert.equal(await previewPage.locator("a").getAttribute("href"), "https://example.org/?a=1&b=2");
	assert.equal(
		await previewPage.locator("nomi-footer[character=orbit][seasonal] nomi-bot").count(),
		1,
	);
	assert.equal(await previewPage.locator("img").count(), 0);
	await page.click("#show");
	const solo = await copy();
	assert.match(solo, /hide-credit/);
	assert.ok(!solo.includes("Nomer"));
	await selectRadixOption(page, "#language", "React");
	assert.match(await copy(), /showCredit=\{false\}/);
	await page.click("button[type=reset]");
	await page.waitForFunction(
		() => !document.querySelector("#snippet").textContent.includes("showCredit"),
	);
	assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));

	// Themed-collection companions export matching single-package subpath imports and HTML pack scripts.
	for (const [id, pack] of [
		["crown", "fantasy"],
		["rune", "fantasy"],
		["ember", "fantasy"],
		["brew", "fantasy"],
		["spore", "fantasy"],
		["moth", "fantasy"],
		["snap", "everyday"],
		["kettle", "everyday"],
		["wash", "everyday"],
		["keys", "everyday"],
		["globe", "everyday"],
		["relay", "space"],
		["cosmo", "space"],
		["halo", "space"],
		["void", "space"],
		["luna", "space"],
		["nebula", "space"],
		["acorn", "nature"],
		["brook", "nature"],
		["maple", "nature"],
		["amber", "nature"],
		["beacon", "ocean"],
		["bottle", "ocean"],
		["whale", "ocean"],
		["conch", "ocean"],
		["boba", "cafe"],
		["sushi", "cafe"],
		["cab", "arcade"],
		["plush", "arcade"],
		["brush", "studio"],
		["carve", "studio"],
		["loco", "transit"],
		["jeep", "transit"],
		["floppy", "cyber"],
		["term", "cyber"],
		["oxide", "languages"],
		["puck", "languages"],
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
		assert.equal(await page.locator(".stage nomi-bot").getAttribute("character"), id);
		await page.locator("#footer-studio").scrollIntoViewIfNeeded();
		await page.waitForFunction(
			(target) =>
				document.querySelectorAll(`#footer-studio nomi-footer[character="${target}"]`).length === 2,
			id,
		);
		assert.equal(await page.locator(`#footer-studio nomi-footer[character="${id}"]`).count(), 2);
		assert.equal(await page.textContent("#install-command"), `npm install nomibot@${version}`);
		const component = await copy();
		assert.equal(component.match(/^import /gm)?.length, 2);
		assert.ok(component.includes(`import NomiBot from "nomibot";\nimport "nomibot/${pack}";`));
		assert.ok(component.includes(`character="${id}"`));
		buildSync({ stdin: { contents: component, loader: "tsx" }, write: false });
		await selectRadixOption(page, "#language", "HTML");
		const markup = await copy();
		assert.equal(await page.locator("#install").count(), 0);
		assert.ok(
			markup.startsWith(
				`<script defer src="${coreUrl}"></script>\n<script defer src="${packPrefix}${pack}.js"></script>\n<nomi-footer`,
			),
		);
		assert.ok(markup.includes(`character="${id}"`));
		assert.doesNotMatch(markup, /<template/);
		await previewPage.goto("about:blank");
		await previewPage.setContent(markup);
		assert.equal(await previewPage.locator("nomi-bot").evaluate((bot) => bot.character.id), id);
		await selectRadixOption(page, "#language", "React");
	}

	await page.getByRole("button", { name: "Twig", exact: true }).click();
	const twigSnippet = await copy();
	assert.equal(twigSnippet.match(/^import /gm)?.length, 1);
	assert.ok(twigSnippet.includes('import NomiBot from "nomibot";'));
	assert.doesNotMatch(twigSnippet, /import "nomibot\//);
	assert.ok(twigSnippet.includes('character="twig"'));
	await selectRadixOption(page, "#language", "HTML");
	const twigHtml = await copy();
	assert.ok(twigHtml.startsWith(`<script defer src="${coreUrl}"></script>\n<nomi-footer`));
	assert.doesNotMatch(twigHtml, /\/packs\//);
	await selectRadixOption(page, "#language", "React");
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

	// Sticky mobile header and its controls stay pixel-locked across scroll positions (0px jitter).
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
			};
		});
	const headerAtTop = await measureHeader();
	for (const y of [120, 400, 900, 1600, 0]) {
		await page.evaluate((scrollY) => window.scrollTo(0, scrollY), y);
		assert.deepEqual(await measureHeader(), headerAtTop, `header shifted at scrollY=${y}`);
	}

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

	// SEO, PWA, and discovery assets respond 200 on the preview server.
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

	// Swapping companions cycles through the roster and updates headline + signature button.
	await page.click("#nf-swap");
	assert.equal(await bot.getAttribute("character"), "pixel");
	assert.equal(await page.locator("#nf-bot-name").textContent(), "Pixel");
	assert.equal(await page.locator("#nf-counter").textContent(), "02 / 317");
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

	assert.deepEqual(analyticsRequests, []);
	assert.deepEqual(errors, []);
});
