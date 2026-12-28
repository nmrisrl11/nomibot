import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import test, { after, before } from "node:test";
import { fileURLToPath } from "node:url";
import { preview } from "vite";

const { chromium } = createRequire(import.meta.url)("playwright");
const playgroundRoot = fileURLToPath(new URL("..", import.meta.url));
const distDir = join(playgroundRoot, "dist");
const docsSrcDir = join(playgroundRoot, "src", "docs");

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

test("landing page stays isolated, docs.html defers search chunk, and Lucide imports use *Icon suffix", () => {
	const indexHtml = readFileSync(join(distDir, "index.html"), "utf8");
	assert.doesNotMatch(indexHtml, /fumadocs/i);
	assert.doesNotMatch(indexHtml, /docs-search/i);

	const docsHtml = readFileSync(join(distDir, "docs.html"), "utf8");
	assert.match(docsHtml, /Overview — NomiBot Docs/);
	assert.match(docsHtml, /name="google-site-verification"/);
	assert.match(docsHtml, /property="og:image:type"\s+content="image\/jpeg"/);
	assert.match(docsHtml, /property="og:image:width"\s+content="1200"/);
	assert.match(docsHtml, /property="og:image:height"\s+content="630"/);
	assert.match(docsHtml, /property="og:image:alt"/);
	assert.match(docsHtml, /name="twitter:image:alt"/);
	assert.match(docsHtml, /"CollectionPage"/);
	assert.doesNotMatch(
		docsHtml,
		/modulepreload[^>]+(?:search-dialog|fumadocs-search|server\.edge|nomibot-)/i,
		"docs.html must not eagerly modulepreload search runtime, server.edge, or nomibot",
	);

	// Verify /docs entrypoint mounts the production-guarded VercelAnalytics component.
	const docsAppSrc = readFileSync(join(docsSrcDir, "docs-app.tsx"), "utf8");
	assert.match(docsAppSrc, /<VercelAnalytics\s*\/>/);

	const searchRaw = readFileSync(join(distDir, "docs-search.json"), "utf8");
	const searchIndex = JSON.parse(searchRaw);
	assert.equal(searchIndex.type, "advanced");
	assert.ok(
		Buffer.byteLength(searchRaw, "utf8") <= 175_000,
		`expected lean docs-search.json (<= 175 KB), got ${Buffer.byteLength(searchRaw, "utf8")} B`,
	);

	// Enforce canonical Lucide *Icon suffix across all playground/src/docs source files.
	for (const entry of readdirSync(docsSrcDir)) {
		if (!entry.endsWith(".ts") && !entry.endsWith(".tsx")) continue;
		const src = readFileSync(join(docsSrcDir, entry), "utf8");
		const matches = src.matchAll(/import\s*\{([^}]+)\}\s*from\s*["']lucide-react["']/g);
		for (const match of matches) {
			const specifiers = match[1]
				.split(",")
				.map((s) => s.trim())
				.filter(Boolean);
			for (const spec of specifiers) {
				if (spec === "type LucideIcon") continue;
				assert.doesNotMatch(spec, /\bas\b/, `${entry}: avoid Lucide rename alias (${spec})`);
				assert.match(
					spec,
					/^(?:type\s+)?[A-Z][A-Za-z0-9]*Icon$/,
					`${entry}: Lucide import must use *Icon suffix (${spec})`,
				);
			}
		}
	}
});

test("/docs portal: left-flush sidebar, full-width 0-CLS preview, clean callouts/tabs, TOC scroll, lazy search, theme sync & a11y", async (t) => {
	const browser = await chromium.launch({ channel: process.env.NOMIBOT_BROWSER || undefined });
	t.after(() => browser.close());

	const page = await browser.newPage({
		colorScheme: "light",
		viewport: { width: 1440, height: 900 },
	});
	const errors = [];
	const consoleErrors = [];
	const analyticsRequests = [];
	page.on("pageerror", (error) => errors.push(error.message));
	page.on("requestfailed", (request) => errors.push(request.url()));
	page.on("request", (request) => {
		const url = request.url();
		if (url.includes("/_vercel/insights") || url.includes("/ph/capture")) {
			analyticsRequests.push(url);
		}
	});
	page.on("console", (msg) => {
		if (msg.type() === "error") consoleErrors.push(msg.text());
	});
	page.setDefaultTimeout(15000);

	const findBlurredElements = () =>
		page.evaluate(() => {
			const blurred = [];
			for (const el of document.querySelectorAll("*")) {
				const s = getComputedStyle(el);
				const bf = s.backdropFilter || "";
				const wbf = s.webkitBackdropFilter || "";
				if ((bf && bf !== "none") || (wbf && wbf !== "none") || s.filter.includes("blur(")) {
					blurred.push({
						tag: el.tagName.toLowerCase(),
						cls: typeof el.className === "string" ? el.className.slice(0, 60) : "",
						backdropFilter: bf || wbf,
						filter: s.filter,
					});
				}
			}
			return blurred;
		});

	const findUnidentifiedFormFields = () =>
		page.evaluate(() => {
			const issues = [];
			for (const el of document.querySelectorAll("input, select, textarea")) {
				if (!el.id.trim() || !el.getAttribute("name")?.trim()) {
					issues.push(el.outerHTML.slice(0, 100));
				}
			}
			return issues;
		});

	// 1. Landing page requests ZERO Fumadocs chunks.
	const landingRequests = [];
	const trackLanding = (request) => landingRequests.push(request.url());
	page.on("request", trackLanding);
	const homeRes = await page.goto(base);
	assert.equal(homeRes?.status(), 200);
	await page.waitForSelector("#chosen");
	page.off("request", trackLanding);
	assert.equal(
		landingRequests.some((url) => /fumadocs|docs-search|search-dialog/i.test(url)),
		false,
		`expected zero fumadocs requests on /, got: ${landingRequests.filter((u) => /fumadocs|docs-search|search-dialog/i.test(u)).join(", ")}`,
	);

	// 2. Unknown routes still return true HTTP 404 (no global SPA catch-all).
	for (const unknownPath of ["nonexistent", "character-lab"]) {
		const notFoundRes = await page.request.get(base + unknownPath);
		assert.equal(notFoundRes.status(), 404, `expected HTTP 404 for /${unknownPath}`);
	}

	// 3. Static search index responds HTTP 200.
	const searchRes = await page.request.get(base + "docs-search.json");
	assert.equal(searchRes.status(), 200);

	// 4. Cold /docs load: ZERO eager search-dialog / docs-search.json requests & ZERO CLS.
	const docsInitialRequests = [];
	const trackDocsInitial = (request) => docsInitialRequests.push(request.url());
	page.on("request", trackDocsInitial);
	await page.addInitScript(() => {
		window.__docsCls = 0;
		new PerformanceObserver((list) => {
			for (const entry of list.getEntries()) {
				if (!entry.hadRecentInput) window.__docsCls += entry.value;
			}
		}).observe({ type: "layout-shift", buffered: true });
	});

	const docsRes = await page.goto(base + "docs", { waitUntil: "networkidle" });
	assert.equal(docsRes?.status(), 200);
	await page.evaluate(() => document.fonts.ready);
	await page.waitForSelector("h1");
	await page.waitForSelector("nomi-footer.docs-preview-bot");
	await page.waitForTimeout(300);
	page.off("request", trackDocsInitial);

	assert.equal(await page.locator("h1").first().textContent(), "Overview");
	assert.equal(await page.title(), "Overview — NomiBot Docs");
	assert.equal(
		docsInitialRequests.some((url) => /search-dialog|docs-search\.json/i.test(url)),
		false,
		`expected search runtime to load lazily, got: ${docsInitialRequests.filter((u) => /search-dialog|docs-search\.json/i.test(u)).join(", ")}`,
	);

	const initialCls = await page.evaluate(() => window.__docsCls);
	assert.ok(initialCls <= 0.005, `expected near-zero CLS on /docs, got ${initialCls}`);

	// 4b. Cold mobile (390x844) /docs load also maintains near-zero CLS (<= 0.005).
	const mobilePage = await browser.newPage({
		colorScheme: "light",
		viewport: { width: 390, height: 844 },
	});
	t.after(() => mobilePage.close());
	await mobilePage.addInitScript(() => {
		window.__docsMobileCls = 0;
		new PerformanceObserver((list) => {
			for (const entry of list.getEntries()) {
				if (!entry.hadRecentInput) window.__docsMobileCls += entry.value;
			}
		}).observe({ type: "layout-shift", buffered: true });
	});
	const mobileDocsRes = await mobilePage.goto(base + "docs", { waitUntil: "networkidle" });
	assert.equal(mobileDocsRes?.status(), 200);
	await mobilePage.evaluate(() => document.fonts.ready);
	await mobilePage.waitForSelector("h1");
	await mobilePage.waitForTimeout(300);
	const mobileCls = await mobilePage.evaluate(() => window.__docsMobileCls);
	assert.ok(mobileCls <= 0.005, `expected near-zero mobile CLS on /docs, got ${mobileCls}`);
	await mobilePage.close();

	// 5. Full-width <CompanionPreview /> fills the stage cleanly, clips rounded corners, uses accurate copywriting,
	//    and keeps Twig contained inside the preview box after dragging sideways and scrolling.
	const previewInfo = await page.evaluate(() => {
		const card = document.querySelector("[data-docs-preview]");
		const stage = card?.querySelector(".docs-preview-stage");
		const label = card?.querySelector("[data-docs-preview-label]");
		const bot = document.querySelector("nomi-footer.docs-preview-bot");
		return {
			ratio:
				card && bot ? bot.getBoundingClientRect().width / card.getBoundingClientRect().width : 0,
			cardOverflow: card ? getComputedStyle(card).overflow : "",
			stageOverflow: stage ? getComputedStyle(stage).overflow : "",
			labelText: label?.textContent?.trim() ?? "",
			cardText: card?.textContent ?? "",
		};
	});
	assert.ok(
		previewInfo.ratio >= 0.85,
		`expected full-width CompanionPreview (>= 0.85), got ${previewInfo.ratio}`,
	);
	assert.equal(
		previewInfo.cardOverflow,
		"hidden",
		"CompanionPreview card must clip rounded corners",
	);
	assert.equal(
		previewInfo.stageOverflow,
		"hidden",
		"CompanionPreview stage must contain companion",
	);
	assert.equal(previewInfo.labelText, "Live preview");
	assert.doesNotMatch(previewInfo.cardText, /Interactive footer/i);

	// Drag Twig sideways inside <CompanionPreview />, then scroll down & verify Twig never escapes the preview stage.
	const previewButtonBox = await page.evaluate(() => {
		const btn = document
			.querySelector("nomi-footer.docs-preview-bot")
			?.shadowRoot?.querySelector("nomi-bot")
			?.shadowRoot?.querySelector("button");
		if (!btn) return null;
		const r = btn.getBoundingClientRect();
		return { x: r.x, y: r.y, width: r.width, height: r.height };
	});
	assert.ok(previewButtonBox, "expected live Twig button inside Overview CompanionPreview");
	await page.mouse.move(
		previewButtonBox.x + previewButtonBox.width / 2,
		previewButtonBox.y + previewButtonBox.height / 2,
	);
	await page.mouse.down();
	await page.mouse.move(previewButtonBox.x - 90, previewButtonBox.y + previewButtonBox.height / 2, {
		steps: 8,
	});
	await page.mouse.up();
	await page.waitForTimeout(120);
	await page.evaluate(() => window.scrollTo({ top: 140, behavior: "instant" }));
	await page.waitForTimeout(220);
	const afterDragScroll = await page.evaluate(() => {
		const stage = document.querySelector("[data-docs-preview] .docs-preview-stage");
		const btn = document
			.querySelector("nomi-footer.docs-preview-bot")
			?.shadowRoot?.querySelector("nomi-bot")
			?.shadowRoot?.querySelector("button");
		if (!stage || !btn) return null;
		const sr = stage.getBoundingClientRect();
		const br = btn.getBoundingClientRect();
		return {
			stageTop: sr.top,
			stageBottom: sr.bottom,
			btnTop: br.top,
			btnBottom: br.bottom,
		};
	});
	assert.ok(afterDragScroll);
	assert.ok(
		afterDragScroll.btnTop >= afterDragScroll.stageTop - 16 &&
			afterDragScroll.btnBottom <= afterDragScroll.stageBottom + 12,
		`Twig escaped preview stage after drag + scroll: ${JSON.stringify(afterDragScroll)}`,
	);
	await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));

	// 6. Left-flush sidebar at 1280px, 1440px, and 1920px.
	for (const width of [1280, 1440, 1920]) {
		await page.setViewportSize({ width, height: 900 });
		const { sidebarLeft, childLeft } = await page.evaluate(() => {
			const sidebar = document.querySelector("#nd-sidebar");
			const firstChild = sidebar?.firstElementChild;
			return {
				sidebarLeft: sidebar ? sidebar.getBoundingClientRect().left : -1,
				childLeft: firstChild ? firstChild.getBoundingClientRect().left : -1,
			};
		});
		assert.ok(
			sidebarLeft >= 0 && sidebarLeft <= 1,
			`sidebar not flush left at ${width}px: ${sidebarLeft}`,
		);
		assert.ok(
			childLeft >= 0 && childLeft <= 1,
			`sidebar content not flush left at ${width}px: ${childLeft}`,
		);
	}
	await page.setViewportSize({ width: 1440, height: 900 });

	// 7. Sidebar footer renders labeled GitHub link + compact theme switch cleanly with strictly 1 hairline divider.
	const footerInfo = await page.evaluate(() => {
		const footer = document.querySelector("#nd-sidebar [data-docs-sidebar-footer]");
		const wrapper = footer?.parentElement;
		const githubLink = footer?.querySelector('a[href*="github.com"]');
		const toggle = footer?.querySelector("[data-theme-toggle]");
		return {
			hasFooter: Boolean(footer),
			githubText: githubLink?.textContent?.trim() ?? "",
			githubTitle: githubLink?.getAttribute("title") ?? "",
			hasToggle: Boolean(toggle),
			footerBorderTop: footer ? getComputedStyle(footer).borderTopWidth : "",
			wrapperBorderTop: wrapper ? getComputedStyle(wrapper).borderTopWidth : "",
		};
	});
	assert.equal(footerInfo.hasFooter, true);
	assert.match(footerInfo.githubText, /GitHub/);
	assert.ok(footerInfo.githubTitle.length > 0);
	assert.equal(footerInfo.hasToggle, true);
	assert.equal(
		footerInfo.footerBorderTop,
		"0px",
		"desktop sidebar footer inner row must not add a second border",
	);
	assert.equal(
		footerInfo.wrapperBorderTop,
		"1px",
		"desktop sidebar footer wrapper must render 1 hairline divider",
	);

	// 8. A11y: zero untitled links, zero unidentified form fields, zero backdrop-blur, and focusable #nd-page skip target.
	const a11ySummary = await page.evaluate(() => {
		const untitled = [...document.querySelectorAll("a")].filter(
			(a) => !a.getAttribute("title"),
		).length;
		const article = document.getElementById("nd-page");
		return { untitled, articleTabIndex: article?.getAttribute("tabindex") };
	});
	assert.equal(a11ySummary.untitled, 0, "expected 0 untitled <a> elements on /docs");
	assert.equal(a11ySummary.articleTabIndex, "-1");
	assert.deepEqual(await findUnidentifiedFormFields(), []);
	assert.deepEqual(await findBlurredElements(), []);

	// 9. Quick Start: zero colored Callout left stripe, clean Tabs spacing, and rock-solid TOC scrolling.
	await page.locator("aside").getByRole("link", { name: "Quick Start" }).click();
	await page.waitForFunction(() => document.querySelector("h1")?.textContent === "Quick Start");
	await page.waitForSelector("[data-docs-callout]");

	const quickStartUi = await page.evaluate(() => {
		const callout = document.querySelector("[data-docs-callout]");
		const stripes = document.querySelectorAll('[data-docs-callout] [role="none"]').length;
		const panel = document.querySelector("[data-docs-tabs] [data-docs-tab-panel]");
		const tablist = document.querySelector('[data-docs-tabs] [role="tablist"]');
		return {
			stripes,
			calloutBorderLeft: callout ? getComputedStyle(callout).borderLeftWidth : "",
			tabPanelPaddingTop: panel ? parseFloat(getComputedStyle(panel).paddingTop) : 0,
			tablistOverflowY: tablist ? getComputedStyle(tablist).overflowY : "",
			tablistScrollHeight: tablist?.scrollHeight ?? 0,
			tablistClientHeight: tablist?.clientHeight ?? 0,
		};
	});
	assert.equal(quickStartUi.stripes, 0, "callout must not render Fumadocs colored vertical stripe");
	assert.equal(quickStartUi.calloutBorderLeft, "1px");
	assert.ok(
		quickStartUi.tabPanelPaddingTop >= 20,
		`expected generous Tabs panel padding-top (>= 20px), got ${quickStartUi.tabPanelPaddingTop}px`,
	);
	assert.equal(
		quickStartUi.tablistOverflowY,
		"hidden",
		"Tabs header bar must set overflow-y: hidden to prevent stray vertical scrollbar",
	);
	assert.ok(
		quickStartUi.tablistScrollHeight <= quickStartUi.tablistClientHeight,
		`Tabs header bar must have zero vertical overflow (scrollHeight=${quickStartUi.tablistScrollHeight}, clientHeight=${quickStartUi.tablistClientHeight})`,
	);

	// TOC click scrolls accurately AND re-clicking the same TOC item still scrolls back!
	const tocTarget = page.locator('#nd-toc a[href="#entry-points-at-a-glance"]').first();
	await tocTarget.waitFor({ state: "visible" });
	await tocTarget.click();
	await page.waitForFunction(() => {
		const el = document.getElementById("entry-points-at-a-glance");
		return el !== null && window.scrollY > 100 && Math.abs(el.getBoundingClientRect().top) < 120;
	});

	// Scroll back to top once settled, then click the EXACT SAME TOC item again.
	await page.waitForTimeout(250);
	await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
	await page.waitForFunction(() => window.scrollY === 0);
	await tocTarget.click();
	await page.waitForFunction(() => {
		const el = document.getElementById("entry-points-at-a-glance");
		return el !== null && window.scrollY > 100 && Math.abs(el.getBoundingClientRect().top) < 120;
	});

	// 10. Cold deep link with #hash scrolls accurately once lazy MDX mounts.
	const deepRes = await page.goto(base + "docs/reference/styling#layout-tips");
	assert.equal(deepRes?.status(), 200);
	await page.waitForFunction(
		() => document.querySelector("h1")?.textContent === "Styling & Customization",
	);
	await page.waitForFunction(() => {
		const el = document.getElementById("layout-tips");
		if (!el) return false;
		const { top } = el.getBoundingClientRect();
		return window.scrollY > 100 && top >= 0 && top < window.innerHeight;
	});
	const stylingPreviewLabels = await page.evaluate(() =>
		[...document.querySelectorAll("[data-docs-preview-label]")].map((el) => el.textContent?.trim()),
	);
	assert.deepEqual(stylingPreviewLabels, ["Dark preview", "Light preview"]);
	const stylingSeo = await page.evaluate(() => ({
		canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
		robots: document.querySelector('meta[name="robots"]')?.getAttribute("content"),
	}));
	assert.equal(stylingSeo.canonical, "https://try-nomibot.vercel.app/docs/reference/styling");
	assert.match(stylingSeo.robots ?? "", /^index/);

	// 11. Client-side navigation to Expansions + static client-side search on Ctrl+K.
	await page.locator("aside").getByRole("link", { name: "Optional Expansions" }).click();
	await page.waitForFunction(
		() => document.querySelector("h1")?.textContent === "Optional Expansions",
	);

	await page.keyboard.press("Control+k");
	const searchInput = page.locator("[data-fd-search-dialog-input]").first();
	await searchInput.waitFor({ state: "visible" });
	assert.equal(await searchInput.getAttribute("id"), "fd-docs-search-input");
	assert.equal(await searchInput.getAttribute("name"), "docs-search");
	assert.deepEqual(await findUnidentifiedFormFields(), []);
	assert.deepEqual(await findBlurredElements(), []);
	await searchInput.fill("Props & Attributes");
	const resultOption = page.locator('#fd-search-list [role="option"]', {
		hasText: /Props & Attributes/i,
	});
	await resultOption.first().waitFor({ state: "visible" });
	await resultOption.first().click();
	await page.waitForFunction(
		() => document.querySelector("h1")?.textContent === "Props & Attributes",
	);

	// 12. Theme toggle switches /docs to dark, persists nomibot.theme, and syncs to /.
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

	// 13. Break-UI responsive overflow check across 320px–1920px & mobile 390px drawer footer single hairline.
	await page.goto(base + "docs");
	await page.waitForSelector("h1");
	for (const width of [320, 390, 768, 1280, 1440, 1920]) {
		await page.setViewportSize({ width, height: 800 });
		await page.waitForFunction(() => document.documentElement.scrollWidth <= innerWidth);
	}

	await page.setViewportSize({ width: 390, height: 844 });
	await page.locator('#nd-subnav button[aria-label="Open Sidebar"]').click();
	await page.waitForSelector('[data-state="open"] [data-docs-sidebar-footer]');
	const mobileDrawerBorders = await page.evaluate(() => {
		const footer = document.querySelector('[data-state="open"] [data-docs-sidebar-footer]');
		const wrapper = footer?.parentElement;
		const borderedNodes = [];
		let node = footer;
		while (node && node.getAttribute?.("data-state") !== "open") {
			if (parseFloat(getComputedStyle(node).borderTopWidth) > 0) {
				borderedNodes.push(node.tagName.toLowerCase());
			}
			node = node.parentElement;
		}
		return {
			footerBorderTop: footer ? getComputedStyle(footer).borderTopWidth : "",
			wrapperBorderTop: wrapper ? getComputedStyle(wrapper).borderTopWidth : "",
			borderedCount: borderedNodes.length,
		};
	});
	assert.equal(
		mobileDrawerBorders.footerBorderTop,
		"0px",
		"mobile drawer footer inner row must not add a second border",
	);
	assert.equal(
		mobileDrawerBorders.wrapperBorderTop,
		"1px",
		"mobile drawer footer wrapper must render 1 hairline divider",
	);
	assert.equal(
		mobileDrawerBorders.borderedCount,
		1,
		`expected strictly 1 top border above mobile drawer footer, found ${mobileDrawerBorders.borderedCount}`,
	);
	assert.deepEqual(await findBlurredElements(), []);
	await page.keyboard.press("Escape");

	// Mobile SearchDialog at 390x844 has zero backdrop-blur, valid id/name, and zero overflow.
	await page.keyboard.press("Control+k");
	const mobileSearchInput = page.locator("[data-fd-search-dialog-input]").first();
	await mobileSearchInput.waitFor({ state: "visible" });
	assert.equal(await mobileSearchInput.getAttribute("id"), "fd-docs-search-input");
	assert.equal(await mobileSearchInput.getAttribute("name"), "docs-search");
	assert.deepEqual(await findUnidentifiedFormFields(), []);
	assert.deepEqual(await findBlurredElements(), []);
	assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
	await page.keyboard.press("Escape");

	assert.deepEqual(analyticsRequests, []);
	assert.deepEqual(consoleErrors, []);
	assert.deepEqual(errors, []);
});

test("docs return unique metadata before JavaScript and 404 for unknown routes", async () => {
	const sitemap = readFileSync(join(distDir, "sitemap.xml"), "utf8");
	const routes = [...sitemap.matchAll(/<loc>(https:[^<]+\/docs[^<]*)<\/loc>/g)].map(
		(match) => new URL(match[1]),
	);
	const titles = new Set();
	assert.equal(routes.length, 11);
	for (const url of routes) {
		const response = await fetch(new URL(url.pathname + "?test=1", base));
		assert.equal(response.status, 200, url.pathname);
		const html = await response.text();
		assert.doesNotMatch(html, /__DOC_/);
		assert.ok(html.includes('rel="canonical" href="' + url.href + '"'));
		assert.ok(html.includes('property="og:url" content="' + url.href + '"'));
		assert.match(
			html,
			/property="og:image"\s+content="https:\/\/try-nomibot\.vercel\.app\/docs-og\.jpg"/,
		);
		const schema = JSON.parse(
			html.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1],
		);
		assert.equal(schema.url, url.href);
		const title = schema.name
			.replaceAll("&", "&amp;")
			.replaceAll("<", "&lt;")
			.replaceAll(">", "&gt;");
		assert.ok(html.includes("<title>" + title + "</title>"));
		assert.ok(html.includes('property="og:title" content="' + title + '"'));
		assert.ok(html.includes('name="twitter:title" content="' + title + '"'));
		titles.add(title);
		if (url.pathname === "/docs/quick-start")
			assert.match(html, /modulepreload[^>]+\/quick-start-[^"]+\.js/);
	}
	assert.equal(titles.size, routes.length);
	for (const path of ["docs/does-not-exist", "docs/guides/unknown/?a=1"]) {
		const missing = await fetch(base + path);
		assert.equal(missing.status, 404);
		assert.match(await missing.text(), /name="robots" content="noindex"/);
	}
	const config = JSON.parse(readFileSync(join(playgroundRoot, "../vercel.json"), "utf8"));
	assert.ok(!config.rewrites.some((rule) => rule.source.startsWith("/docs/")));
});
