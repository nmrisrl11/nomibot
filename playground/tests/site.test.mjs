import { buildSync } from "esbuild";
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const source = readFileSync(new URL("../../nomibot.js", import.meta.url), "utf8");
const { version } = createRequire(import.meta.url)("../../package.json");
const { version: packVersion } = createRequire(import.meta.url)("../../packs/package.json");
const cdn = "https://cdn.jsdelivr.net/npm";
const coreUrl = `${cdn}/nomibot@${version}/nomibot.js`;
const packUrl = `${cdn}/nomibot-packs@${packVersion}/dist`;

import { preview } from "vite";
import { before, after } from "node:test";
let site, base;
before(async () => {
	site = await preview({ preview: { host: "127.0.0.1", port: 0, open: false } });
	base = site.resolvedUrls.local[0];
});
after(() => site?.close());

const EXPECTED_TITLE = "NomiBot — Tiny pixel companions that live on your footer";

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

test("playground loads deep links, previews every character, and avoids layout shift", async (t) => {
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

	// Header and footer omit static "35 bots" count badges; footer renders live .site-footer-bot (pause hidden via ::part) + Buy me a coffee in Resources.
	assert.ok(!(await page.locator("header").textContent()).includes("35 bots"));
	assert.ok(!(await page.locator("footer").textContent()).includes("35 bots"));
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

	const baseline = await measureHeroGeometry(page);
	const buttons = page.locator("#characters button");
	assert.equal(await buttons.count(), 35);
	for (const [group, count] of Object.entries({ Core: 17, Fantasy: 6, Everyday: 6, Space: 6 })) {
		assert.equal(
			await page.getByRole("group", { name: group, exact: true }).locator("button").count(),
			count,
		);
	}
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

test("footer export preserves custom text, links, styles and visibility without button shift", async (t) => {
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
	assert.equal(await page.textContent("#install-command"), "npm install nomibot");
	assert.doesNotMatch(await page.textContent("#snippet"), /registerBots|nomibot-packs/);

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
	assert.match(jsx, /character="orbit"/);
	assert.ok(jsx.includes("#202034") && jsx.includes("seasonal") && jsx.includes("20px"));
	buildSync({ stdin: { contents: jsx, loader: "jsx" }, write: false });
	await selectRadixOption(page, "#language", "HTML");
	const html = await copy();
	const preview = await browser.newPage();
	const modules = new Map([[coreUrl, source]]);
	for (const entry of ["index", "fantasy", "everyday", "space"]) {
		modules.set(
			`${packUrl}/${entry}.js`,
			readFileSync(new URL(`../../packs/dist/${entry}.js`, import.meta.url), "utf8"),
		);
	}
	await preview.route("https://cdn.jsdelivr.net/**", (route) => {
		const body = modules.get(route.request().url());
		return body
			? route.fulfill({
					body,
					contentType: "application/javascript",
					headers: { "Access-Control-Allow-Origin": "*" },
				})
			: route.abort();
	});
	await preview.setContent(html);
	assert.equal(await preview.locator("nomi-footer a").textContent(), label);
	assert.equal(await preview.locator("a").getAttribute("href"), "https://example.org/?a=1&b=2");
	assert.equal(await preview.locator("nomi-footer[character=orbit][seasonal] nomi-bot").count(), 1);
	assert.equal(await preview.locator("img").count(), 0);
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
	for (const [id, pack] of [
		["rune", "fantasy"],
		["snap", "everyday"],
		["relay", "space"],
	]) {
		await page.goto(base + "?character=" + id);
		assert.equal(await page.locator(".stage nomi-bot").getAttribute("character"), id);
		assert.equal(await page.locator(`#footer-studio nomi-footer[character="${id}"]`).count(), 2);
		const component = await copy();
		assert.equal(
			await page.textContent("#install-command"),
			`npm install nomibot@${version} nomibot-packs@${packVersion}`,
		);
		assert.ok(component.includes(`import { ${id} } from "nomibot-packs/${pack}"`));
		assert.ok(component.includes(`registerBots(${id})`));
		const reactTokens = await page.evaluate(() => ({
			keywords: [...document.querySelectorAll("#snippet .syntax-keyword")].map(
				(el) => el.textContent,
			),
			tags: [...document.querySelectorAll("#snippet .syntax-tag")].map((el) => el.textContent),
		}));
		for (const kw of ["declare", "module", "interface"]) {
			assert.ok(reactTokens.keywords.includes(kw), `missing React keyword highlight: ${kw}`);
		}
		assert.ok(
			reactTokens.tags.includes("NomiBotPacks"),
			"missing React tag highlight: NomiBotPacks",
		);
		buildSync({ stdin: { contents: component, loader: "tsx" }, write: false });
		await selectRadixOption(page, "#language", "HTML");
		const markup = await copy();
		assert.equal(await page.locator("#install").count(), 0);
		assert.ok(markup.includes(`import { ${id} } from "${packUrl}/${pack}.js"`));
		assert.ok(markup.includes(`registerBots(${id})`));
		const htmlTokens = await page.evaluate(() => ({
			keywords: [...document.querySelectorAll("#snippet .syntax-keyword")].map(
				(el) => el.textContent,
			),
			tags: [...document.querySelectorAll("#snippet .syntax-tag")].map((el) => el.textContent),
			props: [...document.querySelectorAll("#snippet .syntax-prop")].map((el) => el.textContent),
		}));
		for (const tag of ["<template", "</template"]) {
			assert.ok(htmlTokens.tags.includes(tag), `missing HTML tag highlight: ${tag}`);
		}
		for (const prop of ["id", "type"]) {
			assert.ok(htmlTokens.props.includes(prop), `missing HTML prop highlight: ${prop}`);
		}
		for (const kw of ["import", "from", "const"]) {
			assert.ok(htmlTokens.keywords.includes(kw), `missing HTML keyword highlight: ${kw}`);
		}
		await preview.goto("about:blank");
		await preview.setContent(markup);
		assert.equal(await preview.locator("nomi-bot").evaluate((bot) => bot.character.id), id);
	}
	await page.getByRole("button", { name: "Twig", exact: true }).click();
	assert.doesNotMatch(await copy(), /registerBots|packs\//);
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

	// Swapping companions cycles through the 35-bot roster and updates headline + signature button.
	await page.click("#nf-swap");
	assert.equal(await bot.getAttribute("character"), "pixel");
	assert.equal(await page.locator("#nf-bot-name").textContent(), "Pixel");
	assert.equal(await page.locator("#nf-counter").textContent(), "02 / 35");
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
