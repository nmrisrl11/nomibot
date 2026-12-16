import { buildSync } from "esbuild";
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const source = readFileSync(new URL("../../nomibot.js", import.meta.url), "utf8");

import { preview } from "vite";
import { before, after } from "node:test";
let site, base;
before(async () => {
	site = await preview({ preview: { host: "127.0.0.1", port: 0, open: false } });
	base = site.resolvedUrls.local[0];
});
after(() => site?.close());

async function selectRadixOption(page, triggerSelector, optionName) {
	await page.locator(triggerSelector).click();
	await page.getByRole("option", { name: optionName, exact: true }).click();
}

test("playground loads deep links and previews every character", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const page = await browser.newPage();
	const errors = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("requestfailed", (request) => errors.push(request.url()));
	page.setDefaultTimeout(5000);
	await page.goto(base + "?character=orbit");
	const chosen = page.locator("#chosen");
	assert.equal(await chosen.textContent(), "Orbit");
	const buttons = page.locator("#characters button");
	assert.equal(await buttons.count(), 17);
	for (const button of await buttons.all()) {
		await button.click();
		assert.equal(await chosen.textContent(), await button.textContent());
		await page.click("#signature");
		assert.equal(await page.locator("#animation").getAttribute("data-value"), "signature");
		assert.equal(await page.locator("nomi-bot[mode=signature]").count(), 3);
	}
	await page.click("#edit");
	await page.fill("#label", "Made by Nomer");
	assert.equal(await page.locator('nomi-footer[credit="Made by Nomer"]').count(), 2);
	await page.click("[data-visit=tour]");
	assert.equal(await page.locator("#animation").getAttribute("data-value"), "auto");
	for (const width of [320, 390, 768, 1024, 1440]) {
		await page.setViewportSize({ width, height: 780 });
		assert.ok(
			await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth),
			String(width),
		);
	}
	assert.deepEqual(errors, []);
});

test("footer export preserves custom text, links, styles and visibility", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const page = await browser.newPage({ viewport: { width: 320, height: 760 } });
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
	await preview.route("https://cdn.jsdelivr.net/**", (route) =>
		route.fulfill({ body: source, contentType: "application/javascript" }),
	);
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
	await page.evaluate(() => {
		navigator.clipboard.writeText = () => Promise.reject();
	});
	await page.click("#copy-code");
	assert.equal(
		await page.evaluate(() => window.getSelection().toString()),
		await page.textContent("#snippet"),
	);
});

test("theme, gallery, keyboard and motion preferences survive navigation", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const page = await browser.newPage({
		colorScheme: "light",
		viewport: { width: 390, height: 800 },
	});
	page.setDefaultTimeout(6000);
	await page.goto(base + "?character=echo");
	await page.click('[aria-label="Dark mode"]');
	await page.reload();
	await page.waitForSelector("html.dark");
	await page.locator(".stage nomi-bot button").press("p");
	assert.equal(await page.locator(".stage nomi-bot").getAttribute("character"), "echo");
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.waitForSelector("#pause:disabled");
	await page.click('a[href="#gallery"]');
	await page.waitForSelector(".gallery article");
	assert.equal(await page.locator(".gallery article").count(), 16);
	await page.click('[aria-label="Star Pixel"]');
	await page.reload();
	await page.waitForSelector('[aria-label="Star Pixel"][aria-pressed=true]');
	await selectRadixOption(page, '[aria-label="Expression"]', "Signature");
	await page.getByRole("link", { name: "Orbit", exact: true }).click();
	await page.waitForSelector("#chosen");
	assert.equal(await page.textContent("#chosen"), "Orbit");
	await page.goto(base + "gallery.html");
	await page.waitForSelector(".gallery article");
	assert.equal(await page.locator(".gallery article").count(), 16);
});
