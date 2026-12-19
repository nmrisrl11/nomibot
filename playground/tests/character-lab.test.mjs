import assert from "node:assert/strict";
import test from "node:test";
import { chromium } from "playwright";
import { createServer } from "vite";
import { buildCatalogData } from "../scripts/generate-catalog.mjs";

const DISCOVERY_VERSION = (await buildCatalogData()).packages.find(
	(pkg) => pkg.slug === "discovery",
)?.version;
assert.ok(DISCOVERY_VERSION, "Expected discovery package version in catalog");

test("character lab workbench inspects all 1,177 companions across base and expansions with bounded live clocks", async (t) => {
	const server = await createServer({ server: { host: "127.0.0.1", port: 0, open: false } });
	await server.listen();
	t.after(() => server.close());
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());
	const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
	const errors = [];
	page.on("pageerror", (error) => errors.push(error.message));
	await page.addInitScript(() => {
		const clocks = new Set();
		const interval = window.setInterval.bind(window);
		const clear = window.clearInterval.bind(window);
		window.setInterval = (fn, delay, ...args) => {
			if (delay !== 1000 / 16) return interval(fn, delay, ...args);
			clocks.add(fn);
			return fn;
		};
		window.clearInterval = (id) => {
			if (!clocks.delete(id)) clear(id);
		};
		window.step = (frames) => {
			while (frames--) for (const tick of clocks) tick();
		};
		window.running = () => clocks.size;
	});

	const base = server.resolvedUrls.local[0];
	await page.goto(base + "character-lab");
	// Inspector view opens with ONLY 2 live Light/Dark footer clocks.
	await page.waitForFunction(() => window.running() === 2);
	await page.waitForFunction(
		() => document.querySelectorAll('canvas[data-loaded="true"]').length > 0,
	);
	assert.equal(await page.locator("#inspector-bot-heading").textContent(), "Muse");

	// Frame scrubber: f=0 Rest vs f=12 Reduced produce distinct pixels, and Grid overlay toggles cleanly.
	const loupeCanvas = page.locator('canvas[aria-label*="on light surface"]').first();
	const frame12Png = await loupeCanvas.evaluate((el) => el.toDataURL());
	await page.getByRole("button", { name: "f=0 Rest" }).click();
	const frame0Png = await loupeCanvas.evaluate((el) => el.toDataURL());
	assert.notEqual(frame12Png, frame0Png, "Loupe frame 12 differs from frame 0");
	await page.locator("#lab-grid-toggle").click();
	assert.equal(await page.locator("figure svg pattern").count(), 2);
	await page.locator("#lab-grid-toggle").click();
	assert.equal(await page.locator("figure svg pattern").count(), 0);

	// Keyboard ArrowRight / ArrowLeft stepping.
	await page.keyboard.press("ArrowRight");
	assert.equal(await page.locator("#inspector-bot-heading").textContent(), "Lilt");
	await page.keyboard.press("ArrowLeft");
	assert.equal(await page.locator("#inspector-bot-heading").textContent(), "Muse");

	// Live Light & Dark signature loop + reduced-motion parity on the 2 inspector footers.
	await page.getByRole("button", { name: /^Signature$/i }).click();
	const bots = page.locator("nomi-bot");
	const sig = await bots.evaluateAll((elements) => {
		const image = (el) => el.shadowRoot.querySelector("canvas").toDataURL();
		const snapshots = elements.map((el) => [image(el)]);
		for (let i = 1; i <= 40; i++) {
			window.step(1);
			elements.forEach((el, index) => snapshots[index].push(image(el)));
		}
		return {
			count: elements.length,
			frames: new Set(snapshots[0]).size,
			matched: snapshots[0].every((value, n) => snapshots[1][n] === value),
			looped: snapshots[0][0] === snapshots[0][40],
			changed: snapshots[0][0] !== snapshots[0][12],
			pose: snapshots[0][12],
		};
	});
	assert.equal(sig.count, 2);
	assert.ok(sig.frames >= 5 && sig.matched && sig.looped && sig.changed);

	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.waitForFunction(() => window.running() === 0);
	const reducedPoses = await bots.evaluateAll((els) =>
		els.map((el) => el.shadowRoot.querySelector("canvas").toDataURL()),
	);
	assert.deepEqual(reducedPoses, [sig.pose, sig.pose]);

	// Restore motion, switch to Auto, and test real pointer drag, pet (P), lean, and reset trust.
	await page.emulateMedia({ reducedMotion: "no-preference" });
	await page.getByRole("button", { name: /^Auto$/i }).click();
	await page.waitForFunction(() => window.running() === 2);

	const dragButton = bots.nth(1).locator("button");
	const box = await dragButton.boundingBox();
	assert.ok(box);
	const x = box.x + box.width / 2;
	const y = box.y + box.height / 2;
	await page.mouse.move(x, y);
	await page.mouse.down();
	await page.mouse.move(x - 20, y - 24);
	assert.equal(await dragButton.getAttribute("data-dragging"), "");
	await page.mouse.up();
	assert.equal(await dragButton.getAttribute("data-dragging"), null);

	await page.getByRole("button", { name: /Reset trust/i }).click();
	const interaction = await bots.evaluateAll((els) => {
		const button = (el) => el.shadowRoot.querySelector("button");
		button(els[0]).dispatchEvent(new KeyboardEvent("keydown", { key: "p", bubbles: true }));
		const moods = els.map((el) => el.mood);
		window.step(41);
		els[0].greet("lean");
		window.step(41);
		return { moods, visiting: Boolean(button(els[0]).style.transform) };
	});
	assert.deepEqual(interaction.moods, ["Friendly", "Friendly"]);
	assert.ok(interaction.visiting);

	// Scope switch to All (1,177 companions accessible) + search for Boba (bundled) & Rexel (expansion).
	await page.getByRole("button", { name: "All", exact: true }).click();
	await page.waitForFunction(() => document.querySelectorAll("aside li").length === 1177);
	await page.locator("#lab-search").fill("boba");
	await page.waitForFunction(
		() =>
			document.querySelector("#inspector-bot-heading")?.textContent === "Boba" &&
			customElements.get("nomi-bot").roster.some((c) => c.id === "boba"),
	);

	// Search expansion companion Rexel -> lazily registers Discovery Dinosaurs and exposes @nomibot/discovery/react import.
	await page.locator("#lab-search").fill("rexel");
	await page.waitForFunction(
		() =>
			document.querySelector("#inspector-bot-heading")?.textContent === "Rexel" &&
			customElements.get("nomi-bot").roster.some((c) => c.id === "rexel"),
	);
	const inspectorText = await page.locator("main").textContent();
	assert.ok(inspectorText?.includes(`@nomibot/discovery@${DISCOVERY_VERSION}`));
	assert.ok(inspectorText?.includes('import NomiBot, { rexel } from "@nomibot/discovery/react";'));
	assert.ok(inspectorText?.includes("Red snout, ivory teeth and tiny arms"));
	await page.getByRole("button", { name: "Clear search" }).click();

	// Filter to an expansion package via #lab-package-select (Discovery = 80 companions).
	await page.locator("#lab-package-select").click();
	await page.getByRole("option", { name: "Discovery (80)", exact: true }).click();
	await page.waitForFunction(() => document.querySelectorAll("aside li").length === 80);

	// Collection Sheet view: viewport-lazy mounting keeps live clocks strictly bounded.
	await page.getByRole("button", { name: /Collection Sheet/i }).click();
	await page.waitForFunction(() => window.running() > 0);
	const sheetClocks = await page.evaluate(() => window.running());
	assert.ok(
		sheetClocks >= 2 && sheetClocks <= 32,
		`Expected bounded viewport-lazy clocks on 1280x900, got ${sheetClocks}`,
	);
	assert.equal(await page.locator("section ul li").count(), 40);

	// Clicking Inspect on a card opens it back in Inspector view with 2 live clocks.
	await page.getByRole("button", { name: "Inspect Rexel" }).click();
	await page.waitForFunction(() => window.running() === 2);
	assert.equal(await page.locator("#inspector-bot-heading").textContent(), "Rexel");

	// Zero horizontal overflow on desktop (1280px) and mobile (390px).
	const desktopOverflow = await page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth,
	);
	assert.equal(desktopOverflow, false, "No horizontal overflow at 1280px");
	await page.setViewportSize({ width: 390, height: 844 });
	const mobileOverflow = await page.evaluate(
		() => document.documentElement.scrollWidth > window.innerWidth,
	);
	assert.equal(mobileOverflow, false, "No horizontal overflow at 390px");

	// Neutral mode stops live clocks.
	await page.getByRole("button", { name: /^Neutral$/i }).click();
	await page.waitForFunction(() => window.running() === 0);

	// Public playground loads cleanly with no runtime errors.
	await page.goto(base);
	await page.waitForSelector("nomi-bot", { state: "attached" });
	assert.deepEqual(errors, []);
});
