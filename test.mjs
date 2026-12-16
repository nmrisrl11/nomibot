import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const source = readFileSync(new URL("./nomibot.js", import.meta.url), "utf8");

test("Twig's footer", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const page = await browser.newPage({ hasTouch: true, viewport: { width: 320, height: 480 } });
	const errors = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await page.setContent(
		"<style>body{margin:0;min-height:200vh}</style><nomi-footer seasonal></nomi-footer>",
	);
	await page.evaluate(() => {
		const callbacks = new Set();
		window.setInterval = (fn) => {
			callbacks.add(fn);
			return fn;
		};
		window.clearInterval = (fn) => callbacks.delete(fn);
		window.active = () => callbacks.size;
		window.step = (n) => {
			for (let i = 0; i < n; i++) for (const fn of callbacks) fn();
		};
		let now = Date.now();
		window.pass = (ms) => (now += ms);
		Date.now = () => now;
		performance.now = () => now;
		const data = new Map([["nomibot.twig.trust.v1", "-4"]]);
		Object.defineProperty(window, "localStorage", {
			value: { getItem: (key) => data.get(key), setItem: (key, value) => data.set(key, value) },
		});
	});
	// Probe the internal clock only in tests. The package exposes no test hooks.
	await page.addScriptTag({
		content: source
			.replace("function daily(hour) {", "window.daily=daily; function daily(hour) {")
			.replace(
				"const walking = action",
				"window.scene={action, resting:state.resting, x:state.x}; const walking = action",
			),
	});
	await page.addScriptTag({ content: source });
	await page.waitForFunction(() => window.active() === 1);
	const bot = page.locator("nomi-bot");
	const button = bot.locator("button");
	const mood = () => bot.evaluate((el) => el.mood);
	const advance = (n) => page.evaluate((n) => window.step(n), n);
	const scene = () => page.evaluate(() => window.scene);
	assert.equal((await scene()).action, "shy");
	assert.deepEqual(await page.evaluate(() => [8, 14, 20, 1].map((hour) => window.daily(hour)[0])), [
		"coffee",
		"hop",
		"yawn",
		"type",
	]);
	assert.equal(await mood(), "Wary");
	await page.evaluate(() => window.pass(1200000));
	await advance(140);
	assert.equal(await mood(), "Curious");
	for (let i = 0; i < 3; i++) {
		await page.evaluate(() => window.pass(1000));
		await button.press("p");
		await advance(36);
	}
	assert.equal(await mood(), "Affectionate");
	await advance(1750);
	assert.equal((await scene()).action, "lean");
	await button.press("Enter");
	await advance(60);
	assert.ok(!(await scene()).resting);
	await bot.evaluate((el) => el.resetTrust());
	await advance(1750);
	assert.equal((await scene()).action, "nap");
	await page.locator("#maker").tap();
	await advance(180);
	assert.ok(!(await scene()).resting);
	for (const width of [320, 390, 1280]) {
		await page.setViewportSize({ width, height: 480 });
		await bot.evaluate((el) => el.greet("tour"));
		const actions = await page.evaluate(() => {
			const seen = new Set();
			for (let i = 0; i < 460; i++) {
				window.step(1);
				seen.add(window.scene.action);
				if (document.body.scrollWidth > innerWidth) throw Error("Footer overflow");
			}
			return [...seen];
		});
		assert.ok(actions.includes("sit") && actions.includes("peek"), JSON.stringify(actions));
	}
	// A slotted credit without strong text must not send the heart to the hidden fallback.
	await page.locator("nomi-footer").evaluate((el) => {
		el.innerHTML = '<span slot="credit">By Alex</span>';
	});
	await bot.evaluate((el) => {
		el.setAttribute("mode", "auto");
		el.greet("credit");
	});
	assert.ok(
		await bot.evaluate((el) => {
			const gift = el.shadowRoot.querySelector("i");
			const name = el.getRootNode().host.querySelector("span").getBoundingClientRect();
			for (let i = 0; i < 100 && gift.hidden; i++) window.step(1);
			window.step(20);
			const rect = gift.getBoundingClientRect();
			return !gift.hidden && Math.abs(rect.left + rect.width / 2 - name.left - name.width / 2) < 2;
		}),
	);
	for (const action of [
		"debug",
		"scarf",
		"inspect",
		"proud",
		"stretch",
		"yawn",
		"sneeze",
		"catch",
	]) {
		await bot.evaluate((el, a) => el.setAttribute("mode", a), action);
		const frames = await bot.locator("canvas").evaluate((canvas) => {
			const images = new Set();
			for (let n = 0; n < 64; n++) {
				window.step(1);
				images.add(canvas.toDataURL());
			}
			return images.size;
		});
		assert.ok(frames >= 3, action);
	}
	await page.getByRole("button", { name: "Pause Twig" }).click();
	assert.equal(await page.evaluate(() => window.active()), 0);
	await page.getByRole("button", { name: "Play Twig" }).click();
	await bot.evaluate((el) => el.removeAttribute("mode"));
	await page.evaluate(() => scrollTo(0, innerHeight));
	await page.waitForFunction(() => !window.active());
	await page.evaluate(() => {
		window.pass(21000);
		scrollTo(0, 0);
	});
	await page.waitForFunction(() => window.active() === 1);
	assert.equal((await scene()).action, "wink");
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.waitForFunction(() => !window.active());
	await button.press("p");
	assert.equal(await mood(), "Friendly");
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await page.waitForFunction(() => window.active() === 1);
	await page.evaluate(() => document.querySelector("nomi-footer").remove());
	assert.equal(await page.evaluate(() => window.active()), 0);
	assert.deepEqual(errors, []);
});

test("custom credits, navigation, responsive layout and playback", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const p = await browser.newPage({ viewport: { width: 320, height: 520 } });
	const errors = [];
	p.on("pageerror", (err) => errors.push(err.message));
	await p.setContent(
		'<style>.host{background:#202034;color:white}.label{font:italic 18px monospace}</style><nomi-footer class="host" character="twig" credit="By Alex" paused></nomi-footer>',
	);
	await p.addScriptTag({ content: source });
	const host = p.locator("nomi-footer");
	const bot = p.locator("nomi-bot");
	const credit = p.locator("#maker");
	assert.equal(await credit.innerText(), "By Alex");
	assert.ok(await bot.locator("button").isDisabled());
	assert.ok(await p.locator("#pause").isHidden());
	await host.evaluate((el) => {
		el.removeAttribute("paused");
		el.innerHTML =
			'<span class="label" slot="credit">Built with care by <a href="#alex">Alex</a></span>';
	});
	assert.equal(
		await p.locator(".label").evaluate((el) => getComputedStyle(el).fontStyle),
		"italic",
	);
	assert.equal(
		await p.locator(".label").evaluate((el) => getComputedStyle(el).color),
		"rgb(255, 255, 255)",
	);
	await p.locator("a").press("Enter");
	assert.equal(await p.evaluate(() => location.hash), "#alex");
	await host.evaluate((el) => el.toggleAttribute("hide-credit", true));
	assert.ok(await credit.isHidden());
	assert.equal(await bot.getAttribute("credit"), null);
	await host.evaluate((el) => {
		el.replaceChildren();
		el.removeAttribute("hide-credit");
		el.setAttribute("credit", "VeryLongCredit".repeat(4));
		el.setAttribute("character", "unknown");
	});
	assert.equal(await bot.evaluate((el) => el.character.name), "Twig");
	assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 320);
	await host.evaluate((el) => el.setAttribute("credit", "<b>Plain text</b>"));
	assert.equal(await credit.innerText(), "<b>Plain text</b>");
	await host.evaluate((el) => el.setAttribute("credit", ""));
	assert.ok(await credit.isHidden());
	await host.evaluate((el) => el.removeAttribute("credit"));
	assert.equal(await credit.innerText(), "Created by Nomer");
	assert.deepEqual(errors, []);
});
