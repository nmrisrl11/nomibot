// Run after building the selected expansion. This static review page uses the real renderer
// and the generated named exports, with no site or network dependencies.
import { writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "esbuild";
import { format } from "oxfmt";
import { chromium } from "playwright";
import { readExpansions } from "./expansion-catalog.mjs";
const editions = {
	discovery: ["Discovery", "03"],
	legends: ["Legends & Mysteries", "04"],
	skills: ["Skills & Sports", "05"],
	infrastructure: ["Infrastructure", "06"],
	wildlife: ["Wildlife", "07"],
	ancient: ["Ancient World", "08"],
	arts: ["Creative Arts", "09"],
	culinary: ["Culinary World", "10"],
	engineering: ["Engineering", "11"],
	digital: ["Digital Universe", "12"],
	earth: ["Earth", "13"],
	celebration: ["Celebration", "14"],
	adventure: ["Adventure", "15"],
};
const slug = process.argv[2] ?? "discovery";
const pack = (await readExpansions()).find((p) => p.slug === slug);
if (!pack || !Object.hasOwn(editions, slug)) throw new Error("Unknown preview " + slug);
const { collections } = pack;
const [title, batch] = editions[slug];
const count = Object.values(collections).flat().length;

const cards = Object.entries(collections)
	.map(
		([group, bots]) => `<section id="${group}">
<h2>${group} <small>${title.toUpperCase()} &nbsp; / &nbsp; ${bots.length} COMPANIONS</small></h2>
<div class="sheet">${bots
			.map(
				({ profile: p, motion }) => `<article title="${motion}">
<canvas width="32" height="36" data-id="${p.name.toLowerCase()}" aria-label="${p.name}"></canvas>
<strong>${p.name}</strong><span>${p.trait}</span><em>${p.signature}</em></article>`,
			)
			.join("")}</div></section>`,
	)
	.join("");

const { outputFiles } = await build({
	stdin: {
		contents: `
import * as definitions from "./dist/expansions/${slug}/index.js";
import {characters,registerBots} from "./src/characters.js";
import {drawCharacter} from "./src/draw.js";
registerBots(Object.values(definitions));
const cards=Array.from(document.querySelectorAll("canvas"),canvas=>{
 const state={character:characters.get(canvas.dataset.id),direction:1,preview:3};
 const ctx=canvas.getContext("2d");
 ctx.translate(-16,0);
 return frame=>drawCharacter(ctx,frame,"signature",null,0,null,state,null);
});
const slider=document.querySelector("input"),button=document.querySelector("button");
let timer;
function draw(frame){slider.value=frame;for(const paint of cards)paint(frame)}
function pause(){clearInterval(timer);timer=null;button.textContent="Play"}
button.onclick=()=>{if(timer)return pause();button.textContent="Pause";timer=setInterval(()=>draw((Number(slider.value)+1)%40),100)};
slider.oninput=()=>{pause();draw(Number(slider.value))};
draw(0);
if(!matchMedia("(prefers-reduced-motion: reduce)").matches)button.click();
document.addEventListener("visibilitychange",()=>{if(document.hidden)pause()});
`,
		resolveDir: process.cwd(),
	},
	bundle: true,
	write: false,
	minify: true,
});
const path = resolve("dist/" + slug + ".html");
writeFileSync(
	path,
	`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title} · NomiBot</title>
<style>
*{box-sizing:border-box}body{margin:0;color:#24203a;background:#fff6df;font:16px system-ui}main{max-width:1120px;margin:auto}
header{position:sticky;top:0;z-index:1;display:flex;align-items:center;gap:16px;padding:16px;background:#24203a;color:#fff6df;flex-wrap:wrap}
button,input{accent-color:#ff8440}button{width:90px;border:none;padding:10px;font:bold 15px system-ui;background:#ffb675;border-radius:8px}input{flex:1}
section{padding:26px;background:#fff6df}h2{margin:0 0 20px;text-transform:capitalize;font-size:32px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap}small,em{font: bold 13px monospace;color:#973e21}
.sheet{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(185px,100%),1fr));gap:12px}
article{display:grid;justify-items:center;background:linear-gradient(#36374f 115px,#fffdf6 115px);border:1px solid #ddd1af;border-radius:12px;padding:10px 4px 16px}
canvas{width:96px;height:108px;image-rendering:pixelated}strong{font-size:19px}span{font-size:14px;color:#514967}em{margin-top:7px;text-align:center}
</style><header><b>NomiBot · ${title}</b><button>Play</button><input type="range" min="0" max="39" aria-label="Signature frame"></header>
<main>${cards}</main><script>${outputFiles[0].text}</script></html>`,
);
const browser = await chromium.launch();
try {
	const page = await browser.newPage({
		viewport: { width: 1120, height: 1080 },
		reducedMotion: "reduce",
	});
	await page.goto(pathToFileURL(path).href);
	await page.addStyleTag({ content: "header{position:static}" });
	await page.locator("input").fill("12");
	// Compare the gallery with the standalone footer's signature preview before saving sheets.
	await page.addScriptTag({ path: "nomibot.js" });
	await page.addScriptTag({ path: "dist/expansions/" + slug + "/all.js" });
	await page.evaluate(() => {
		const Bot = customElements.get("nomi-bot");
		for (const canvas of document.querySelectorAll("canvas[data-id]")) {
			const reference = canvas.cloneNode();
			Bot.preview(reference, canvas.dataset.id, 3);
			if (canvas.toDataURL() !== reference.toDataURL())
				throw new Error("Footer preview mismatch for " + canvas.dataset.id);
		}
	});
	for (const group of Object.keys(collections))
		await page
			.locator("#" + group)
			.screenshot({ path: "docs/assets/collections/" + group + ".png" });
	await page.locator("button").click();
	await page.waitForFunction(() => Number(document.querySelector("input").value) > 12);
} finally {
	await browser.close();
}

const sections = Object.entries(collections).map(([group, bots]) =>
	[
		"## " + group[0].toUpperCase() + group.slice(1),
		"",
		"![Signature previews for " + group + "](assets/collections/" + group + ".png)",
		"",
		"| Companion | Inspiration | Design | Personality | Signature |",
		"| --- | --- | --- | --- | --- |",
		...bots.map(
			({ profile: p, design, motion }) =>
				"| " +
				[p.name, p.trait, design, p.personality, "**" + p.signature + "**. " + motion + "."].join(
					" | ",
				) +
				" |",
		),
		"",
		"<details>",
		"<summary>Behavior and interaction preferences</summary>",
		"",
		"Auto mode favors these three actions. Trust, recent activity and repeated taps can change the response.",
		"",
		"| Companion | Favorite actions | Greeting | Tap |",
		"| --- | --- | --- | --- |",
		...bots.map(
			({ profile: p }) =>
				"| " + [p.name, p.actions.split(" ").join(", "), p.hello, p.tap].join(" | ") + " |",
		),
		"",
		"</details>",
	].join("\n"),
);
const roster = await format(
	"docs/" + slug + ".md",
	[
		"# " + title + " · Batch " + batch,
		"The `@nomibot/" +
			slug +
			"` package includes " +
			count +
			" companions. Use the lowercase name as the named export. See the [integration guide](npm.md#optional-expansions) for setup. The signature sheets show frame 12.",
		...sections,
	].join("\n\n") + "\n",
);
if (roster.errors.length) throw new Error(roster.errors[0].message);
writeFileSync("docs/" + slug + ".md", roster.code);
