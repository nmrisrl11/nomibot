import { build, buildSync } from "esbuild";
import { fixture } from "./fixtures/weather.js";
import { buildExpansions, emitExpansion } from "../scripts/expansions.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
const { chromium } = createRequire(import.meta.url)("playwright");
const source = readFileSync(new URL("../nomibot.js", import.meta.url), "utf8");
const allPack = readFileSync(new URL("../packs/all.js", import.meta.url), "utf8");
const cafePack = readFileSync(new URL("../packs/cafe.js", import.meta.url), "utf8");
const studioPack = readFileSync(new URL("../packs/studio.js", import.meta.url), "utf8");
const transitPack = readFileSync(new URL("../packs/transit.js", import.meta.url), "utf8");
const cyberPack = readFileSync(new URL("../packs/cyber.js", import.meta.url), "utf8");
const languagesPack = readFileSync(new URL("../packs/languages.js", import.meta.url), "utf8");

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
	assert.ok(await page.locator("#pause").isHidden());
	await page.locator("nomi-footer").evaluate((el) => el.setAttribute("pause-control", ""));
	assert.ok(await page.locator("#pause").isVisible());
	await page.getByRole("button", { name: "Pause Twig" }).click();
	assert.equal(await page.evaluate(() => window.active()), 0);
	await page.getByRole("button", { name: "Play Twig" }).click();
	assert.equal(await page.evaluate(() => window.active()), 1);
	await page.getByRole("button", { name: "Pause Twig" }).click();
	assert.equal(await page.evaluate(() => window.active()), 0);
	await page.locator("nomi-footer").evaluate((el) => el.removeAttribute("pause-control"));
	assert.ok(await page.locator("#pause").isHidden());
	assert.equal(await page.evaluate(() => window.active()), 1);
	await bot.evaluate((el) => el.removeAttribute("mode"));
	// Dragging Twig sideways and scrolling while visible must keep Twig anchored inside the footer.
	await page.evaluate(() => {
		document.querySelector("nomi-footer").style.marginTop = "160px";
		scrollTo(0, 0);
	});
	const btnBox = await button.boundingBox();
	assert.ok(btnBox);
	await page.mouse.move(btnBox.x + btnBox.width / 2, btnBox.y + btnBox.height / 2);
	await page.mouse.down();
	await page.mouse.move(btnBox.x - 40, btnBox.y + btnBox.height / 2, { steps: 6 });
	await page.mouse.up();
	await advance(4);
	await page.evaluate(() => scrollTo(0, 120));
	await advance(6);
	const dragAfterScroll = await page.evaluate(() => {
		const footer = document.querySelector("nomi-footer").getBoundingClientRect();
		const btn = document
			.querySelector("nomi-footer")
			.shadowRoot.querySelector("nomi-bot")
			.shadowRoot.querySelector("button")
			.getBoundingClientRect();
		return {
			footerTop: footer.top,
			footerBottom: footer.bottom,
			btnTop: btn.top,
			btnBottom: btn.bottom,
		};
	});
	assert.ok(
		dragAfterScroll.btnTop >= dragAfterScroll.footerTop - 24 &&
			dragAfterScroll.btnBottom <= dragAfterScroll.footerBottom + 12,
		`expected dragged bot to stay anchored inside footer after scroll, got ${JSON.stringify(dragAfterScroll)}`,
	);
	await page.evaluate(() => {
		document.querySelector("nomi-footer").style.marginTop = "";
		scrollTo(0, 0);
	});
	// A fast drag on quick hardware can register as a playful toss (-1 trust); restore baseline trust before reduced-motion pet check.
	await bot.evaluate((el) => el.resetTrust());
	await advance(200);
	await page.evaluate(() => scrollTo(0, innerHeight));
	await page.waitForFunction(() => !window.active());
	await page.evaluate(() => {
		window.pass(21000);
		scrollTo(0, 0);
	});
	await page.waitForFunction(() => window.active() === 1);
	assert.equal((await scene()).action, "wink");
	await page.locator("nomi-footer").evaluate((el) => el.setAttribute("pause-control", ""));
	assert.ok(await page.locator("#pause").isVisible());
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.waitForFunction(() => !window.active());
	assert.ok(await page.locator("#pause").isHidden());
	await button.press("p");
	assert.equal(await mood(), "Friendly");
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await page.waitForFunction(() => window.active() === 1);
	assert.ok(await page.locator("#pause").isVisible());
	await page.locator("nomi-footer").evaluate((el) => el.removeAttribute("pause-control"));
	assert.ok(await page.locator("#pause").isHidden());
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
	assert.ok(await p.locator("#pause").isHidden());
	await host.evaluate((el) => el.setAttribute("pause-control", ""));
	assert.ok(await p.locator("#pause").isVisible());
	await p.getByRole("button", { name: "Pause Twig" }).click();
	assert.ok(await bot.locator("button").isDisabled());
	await host.evaluate((el) => el.setAttribute("paused", ""));
	assert.ok(await p.locator("#pause").isHidden());
	await host.evaluate((el) => el.removeAttribute("paused"));
	assert.ok(await p.locator("#pause").isVisible());
	assert.equal(await p.locator("#pause").getAttribute("aria-label"), "Play Twig");
	await host.evaluate((el) => el.removeAttribute("pause-control"));
	assert.ok(await p.locator("#pause").isHidden());
	assert.ok(!(await bot.locator("button").isDisabled()));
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
	// Verify React NomiBot maps showPause (opt-in) to pause-control cleanly.
	const reactBundle = (
		await build({
			stdin: {
				contents: `import NomiBot from "./index.js"; window.__nomiBot = NomiBot;`,
				resolveDir: process.cwd(),
				loader: "js",
			},
			plugins: [
				{
					name: "stub-react",
					setup(b) {
						b.onResolve({ filter: /^react$/ }, () => ({ path: "react", namespace: "stub" }));
						b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({
							contents:
								"export const createElement = (type, props, ...children) => ({ type, props, children });",
						}));
					},
				},
			],
			bundle: true,
			write: false,
		})
	).outputFiles[0].text;
	await p.addScriptTag({ content: reactBundle });
	const reactProps = await p.evaluate(() => ({
		defaulted: window.__nomiBot().props["pause-control"],
		disabled: window.__nomiBot({ showPause: false }).props["pause-control"],
		enabled: window.__nomiBot({ showPause: true }).props["pause-control"],
	}));
	assert.equal(reactProps.defaulted, undefined);
	assert.equal(reactProps.disabled, undefined);
	assert.equal(reactProps.enabled, "");
	assert.deepEqual(errors, []);
});

test("subpath packs support standalone core, reverse load order, late upgrade, and single-bot registration", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());

	// 1. Standalone Core 17 + late pack registration upgrading a mounted footer.
	const page = await browser.newPage({ viewport: { width: 390, height: 480 } });
	const errors = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await page.setContent('<nomi-footer character="boba"></nomi-footer>');
	await page.addScriptTag({ content: source });
	assert.equal(await page.evaluate(() => customElements.get("nomi-bot").roster.length), 17);
	const bot = page.locator("nomi-bot");
	assert.equal(await bot.evaluate((el) => el.character.id), "twig");
	assert.equal(await page.locator("#pause").getAttribute("aria-label"), "Pause Twig");

	await page.addScriptTag({ content: cafePack });
	assert.equal(await page.evaluate(() => customElements.get("nomi-bot").roster.length), 37);
	assert.equal(await bot.evaluate((el) => el.character.id), "boba");
	assert.equal(await bot.locator("button").getAttribute("aria-label"), "Say hello to Boba");
	assert.equal(await page.locator("#pause").getAttribute("aria-label"), "Pause Boba");
	await page.addScriptTag({ content: studioPack });
	await page.addScriptTag({ content: transitPack });
	await page.addScriptTag({ content: cyberPack });
	assert.equal(await page.evaluate(() => customElements.get("nomi-bot").roster.length), 97);
	await page.locator("nomi-footer").evaluate((el) => el.setAttribute("character", "floppy"));
	assert.equal(await bot.evaluate((el) => el.character.id), "floppy");
	assert.equal(await page.locator("#pause").getAttribute("aria-label"), "Pause Floppy");
	await page.locator("nomi-footer").evaluate((el) => el.setAttribute("character", "Floppy"));
	assert.equal(await bot.evaluate((el) => el.character.id), "floppy");
	assert.equal(await page.locator("#pause").getAttribute("aria-label"), "Pause Floppy");
	await bot.evaluate((el) => el.setAttribute("character", "BOBA"));
	assert.equal(await bot.evaluate((el) => el.character.id), "boba");
	await page.close();

	// 2. Reverse load order: pack script executes BEFORE nomibot.js.
	const reverse = await browser.newPage({ viewport: { width: 390, height: 480 } });
	reverse.on("pageerror", (error) => errors.push(error.message));
	await reverse.setContent('<nomi-footer character="boba"></nomi-footer>');
	await reverse.addScriptTag({ content: cafePack });
	await reverse.addScriptTag({ content: languagesPack });
	await reverse.addScriptTag({ content: source });
	assert.equal(await reverse.evaluate(() => customElements.get("nomi-bot").roster.length), 57);
	assert.equal(await reverse.locator("nomi-bot").evaluate((el) => el.character.id), "boba");
	assert.equal(await reverse.locator("#pause").getAttribute("aria-label"), "Pause Boba");
	await reverse.locator("nomi-footer").evaluate((el) => el.setAttribute("character", "oxide"));
	assert.equal(await reverse.locator("#pause").getAttribute("aria-label"), "Pause Oxide");
	await reverse.close();

	// 3. Single-bot registration from tree-shakeable bots.js via Bot.register.
	const single = await browser.newPage({ viewport: { width: 390, height: 480 } });
	single.on("pageerror", (error) => errors.push(error.message));
	const singleBundle = buildSync({
		stdin: {
			contents: `import { plush } from "./bots.js"; window.__plush = plush;`,
			resolveDir: process.cwd(),
			loader: "js",
		},
		bundle: true,
		write: false,
	}).outputFiles[0].text;
	await single.setContent('<nomi-footer character="plush"></nomi-footer>');
	await single.addScriptTag({ content: source });
	await single.addScriptTag({ content: singleBundle });
	assert.equal(
		await single.evaluate(() => {
			customElements.get("nomi-bot").register(window.__plush);
			return customElements.get("nomi-bot").roster.length;
		}),
		18,
	);
	assert.equal(await single.locator("nomi-bot").evaluate((el) => el.character.id), "plush");
	assert.equal(await single.locator("#pause").getAttribute("aria-label"), "Pause Plush");
	await single.close();

	const expansions = await buildExpansions();
	const catalog = await browser.newPage();
	catalog.on("pageerror", (error) => errors.push(error.message));
	await catalog.setContent('<nomi-footer character="rexel"></nomi-footer>');
	await catalog.addScriptTag({ content: source });
	let rosterSize = 17;
	for (const { slug, collections } of expansions) {
		const script = (file) =>
			catalog.addScriptTag({
				content: readFileSync(
					new URL("../dist/expansions/" + slug + "/" + file + ".js", import.meta.url),
					"utf8",
				),
			});
		for (const [group, bots] of Object.entries(collections)) {
			const id = bots[0].profile.name.toLowerCase();
			await catalog
				.locator("nomi-footer")
				.evaluate((el, id) => el.setAttribute("character", id), id);
			await script("packs/" + group);
			assert.equal(await catalog.locator("nomi-bot").evaluate((el) => el.character.id), id);
			rosterSize += bots.length;
		}
		await script("all");
		assert.equal(
			await catalog.evaluate(() => customElements.get("nomi-bot").roster.length),
			rosterSize,
		);
	}
	await catalog.close();
	await emitExpansion(fixture, "dist/tests");
	const weather = readFileSync(new URL("../dist/tests/weather/all.js", import.meta.url), "utf8");
	for (const scripts of [
		[source, weather],
		[weather, source],
	]) {
		const expansion = await browser.newPage();
		expansion.on("pageerror", (error) => errors.push(error.message));
		await expansion.setContent('<nomi-footer character="drizzle"></nomi-footer>');
		for (const content of [...scripts, weather, cafePack])
			await expansion.addScriptTag({ content });
		assert.equal(await expansion.locator("nomi-bot").evaluate((el) => el.character.id), "drizzle");
		assert.equal(await expansion.evaluate(() => customElements.get("nomi-bot").roster.length), 39);
		await expansion.locator("nomi-footer").evaluate((el) => el.setAttribute("character", "squall"));
		assert.equal(await expansion.locator("nomi-bot").evaluate((el) => el.character.id), "squall");
		await expansion.close();
	}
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
	await page.addScriptTag({ content: allPack });
	let roster = await page.evaluate(() => customElements.get("nomi-bot").roster);
	assert.equal(roster.length, 317);
	const types = readFileSync(new URL("../index.d.ts", import.meta.url), "utf8").split(
		"export type NomiBotCharacter =",
	)[0];
	assert.deepEqual(
		roster.map((c) => c.id),
		Array.from(types.matchAll(/\| "([a-z]+)"/g), (m) => m[1]),
	);
	assert.equal(new Set(roster.map((c) => c.signature)).size, 317);
	const coreIds = new Set([
		"twig",
		"pixel",
		"byte",
		"sprite",
		"glitch",
		"cache",
		"patch",
		"voxel",
		"echo",
		"kernel",
		"syntax",
		"dash",
		"orbit",
		"proxy",
		"vector",
		"bug",
		"flux",
	]);
	const layeredIds = new Set(roster.map((c) => c.id).filter((id) => !coreIds.has(id)));
	assert.equal(layeredIds.size, 300);
	for (const id of [
		"crown",
		"rune",
		"snap",
		"relay",
		"spore",
		"keys",
		"luna",
		"acorn",
		"maple",
		"beacon",
		"whale",
		"boba",
		"sushi",
		"cab",
		"plush",
		"brush",
		"carve",
		"loco",
		"jeep",
		"floppy",
		"term",
		"jolt",
		"puck",
		"nucleus",
		"muse",
		"peak",
		"scope",
	]) {
		assert.ok(
			roster.some((c) => c.id === id),
			`${id} is registered by packs/all.js`,
		);
	}
	// Run the same live footer interactions for every optional definition.
	const packages = await buildExpansions();
	for (const { slug } of packages) {
		await page.addScriptTag({ path: "dist/expansions/" + slug + "/all.js" });
	}
	roster = await page.evaluate(() => customElements.get("nomi-bot").roster);
	assert.equal(
		roster.length,
		317 + packages.flatMap((p) => Object.values(p.collections).flat()).length,
	);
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
			const first = canvas.toDataURL();
			let reduced, last;
			for (let i = 0; i < 40; i++) {
				window.step(1);
				const image = canvas.toDataURL();
				if (i === 11) reduced = image;
				if (i === 38) last = image;
				frames.add(image);
			}
			const looped = last === first && canvas.toDataURL() === first;
			const button = el.shadowRoot.querySelector("button");
			el.setAttribute("mode", "idle");
			const idle = canvas.toDataURL();
			button.click();
			button.click();
			window.step(5);
			const reacted = canvas.toDataURL() !== idle;
			el.setAttribute("paused", "");
			const paused = button.disabled && window.active() === 0;
			el.removeAttribute("paused");
			window.step(44);
			for (const action of ["nap", "wave", "hop", "debug", "dance", "coffee", "walk", "idle"]) {
				el.setAttribute("mode", action);
				window.step(12);
			}
			el.setAttribute("mode", "auto");
			el.greet("lean");
			window.step(41);
			const resting = el.shadowRoot.querySelector("button").style.transform;
			window.step(100);
			return { count: frames.size, signature: reduced, resting, looped, first, reacted, paused };
		});
		assert.ok(result.reacted, name + " reacts to repeated taps");
		assert.ok(result.paused, name + " suspends playback");
		assert.ok(result.count >= 3, name);
		assert.ok(result.resting, name);
		assert.notEqual(result.signature, result.first, name + " has a reduced-motion pose");
		assert.ok(result.looped, name + " returns to the starting pose");
		signatures.add(result.signature);
	}
	assert.equal(signatures.size, roster.length);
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
