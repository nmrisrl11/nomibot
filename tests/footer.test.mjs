import { buildSync } from "esbuild";
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const source = readFileSync(new URL("../nomibot.js", import.meta.url), "utf8");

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
		content: buildSync({ entryPoints: ["src/element.js"], bundle: true, write: false })
			.outputFiles[0].text.replace(
				"function daily(hour) {",
				"window.daily=daily; function daily(hour) {",
			)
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

test("the full cast shares controls, keeps separate memories and has distinct signatures", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const page = await browser.newPage({ viewport: { width: 390, height: 480 } });
	const errors = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await page.setContent("<nomi-footer></nomi-footer>");
	await page.evaluate(() => {
		const callbacks = new Set();
		window.setInterval = (fn) => {
			callbacks.add(fn);
			return fn;
		};
		window.clearInterval = (fn) => callbacks.delete(fn);
		window.step = (n) => {
			while (n--) for (const fn of callbacks) fn();
		};
		window.active = () => callbacks.size;
	});
	await page.addScriptTag({ content: source });
	const roster = await page.evaluate(() => customElements.get("nomi-bot").roster);
	assert.equal(roster.length, 17);
	const types = readFileSync(new URL("../index.d.ts", import.meta.url), "utf8");
	assert.deepEqual(
		roster.map((c) => c.id),
		Array.from(types.matchAll(/\| "([a-z]+)"/g), (m) => m[1]).slice(0, roster.length),
	);
	assert.equal(new Set(roster.map((c) => c.signature)).size, 17);
	const host = page.locator("nomi-footer"),
		bot = page.locator("nomi-bot");
	const signatures = new Set();
	for (const { name, id } of roster) {
		await host.evaluate((el, id) => el.setAttribute("character", id), id);
		await page.waitForFunction(() => window.active() === 1);
		assert.equal(await bot.evaluate((el) => el.mood), "Curious", name);
		const button = bot.locator("button");
		assert.equal(await button.getAttribute("aria-label"), "Say hello to " + name);
		await button.press("p");
		assert.equal(await bot.evaluate((el) => el.mood), "Friendly");
		const result = await bot.evaluate((el) => {
			const canvas = el.shadowRoot.querySelector("canvas");
			const frames = new Set();
			el.setAttribute("mode", "signature");
			for (let i = 0; i < 40; i++) {
				window.step(1);
				frames.add(canvas.toDataURL());
			}
			const signature = canvas.toDataURL();
			for (const action of ["nap", "wave", "hop", "debug", "dance", "coffee", "walk", "idle"]) {
				el.setAttribute("mode", action);
				window.step(12);
			}
			el.setAttribute("mode", "auto");
			el.greet("lean");
			window.step(41);
			const resting = el.shadowRoot.querySelector("button").style.transform;
			window.step(100);
			return { count: frames.size, signature, resting };
		});
		assert.ok(result.count >= 3, name);
		assert.ok(result.resting, name);
		signatures.add(result.signature);
	}
	assert.equal(signatures.size, 17);
	await host.evaluate((el) => el.setAttribute("character", "twig"));
	assert.equal(await bot.evaluate((el) => el.mood), "Friendly");
	await bot.evaluate((el) => el.resetTrust());
	await host.evaluate((el) => el.setAttribute("character", "orbit"));
	assert.equal(await bot.evaluate((el) => el.mood), "Friendly");
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.waitForFunction(() => !window.active());
	await host.evaluate((el) => el.setAttribute("character", "dash"));
	assert.equal(await page.evaluate(() => window.active()), 0);
	assert.deepEqual(errors, []);
});
test("playground loads deep links and previews every character", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const page = await browser.newPage();
	const errors = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("requestfailed", (request) => errors.push(request.url()));
	await page.goto(new URL("../playground/index.html?character=orbit", import.meta.url).href);
	const chosen = page.locator("#chosen");
	assert.equal(await chosen.textContent(), "Orbit");
	const buttons = page.locator("#characters button");
	assert.equal(await buttons.count(), 17);
	for (const button of await buttons.all()) {
		await button.click();
		assert.equal(await chosen.textContent(), await button.textContent());
		await page.click("#signature");
		assert.equal(await page.locator("#animation").inputValue(), "signature");
		assert.equal(await page.locator("nomi-bot[mode=signature]").count(), 3);
	}
	await page.click("#edit");
	await page.fill("#label", "Made by Nomer");
	assert.equal(await page.locator('nomi-footer[credit="Made by Nomer"]').count(), 2);
	await page.click("[data-visit=tour]");
	assert.equal(await page.locator("#animation").inputValue(), "auto");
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
	await page.goto(new URL("../playground/index.html", import.meta.url).href);
	await page.getByRole("button", { name: "Orbit", exact: true }).click();
	await page.click("#edit");
	const label = 'Made by "Nomer" & {Co} </a><img src=x>';
	await page.fill("#label", label);
	await page.check("#linked");
	await page.fill("#url", "javascript:void(0)");
	assert.ok(await page.isDisabled("#copy-code"));
	await page.fill("#url", "https://example.org/?a=1&b=2");
	await page.check("#seasonal");
	await page.selectOption("#size", "20");
	await page.selectOption("#palette", "Dark");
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
	await page.selectOption("#language", "html");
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
	await page.uncheck("#show");
	const solo = await copy();
	assert.match(solo, /hide-credit/);
	assert.ok(!solo.includes("Nomer"));
	await page.selectOption("#language", "react");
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
