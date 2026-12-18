import assert from "node:assert/strict";
import { allThemedBots } from "../src/collections/index.js";
import { headFor, registerLayeredHead } from "../src/heads.js";
import { registerLayeredSignature } from "../src/signatures.js";

// Exercise the real compositor, including run lengths, mirrors and layer order.
// The signature canvas is redrawn on each frame, including both resting endpoints.
export function render({ profile, head, animate }, checkBounds = false) {
	const pixels = new Uint32Array(32 * 36);
	const context = {
		clearRect() {
			pixels.fill(0);
		},
		fillRect(x, y, width) {
			if (checkBounds) {
				assert.match(this.fillStyle, /^#[0-9a-f]{6}$/i, profile.name);
				assert.ok(
					Number.isInteger(x) &&
						Number.isInteger(y) &&
						x >= 0 &&
						x + width <= 32 &&
						y >= 0 &&
						y < 36,
					`${profile.name} paints outside the canvas at ${x},${y}`,
				);
			}
			const color = Number.parseInt(this.fillStyle.slice(1), 16);
			const start = y * 32 + x;
			pixels.fill(color, start, start + width);
		},
	};
	const character = { ...profile, heads: { 3: { getContext: () => context } } };
	registerLayeredHead(profile.name, head);
	registerLayeredSignature(profile.name, animate);
	return Array.from({ length: 40 }, (_, frame) => {
		headFor(character, 3, frame);
		return { pixels: pixels.slice(), lift: profile.lift?.(frame) };
	});
}

export async function checkAggregates(slugs, named) {
	const registry = Symbol.for("nomibot.registry");
	const individual = new Map();
	for (const slug of slugs) {
		const { bots } = await import(`../src/collections/packs/${slug}.js`);
		globalThis[registry] = [];
		await import(`nomibot/${slug}`);
		const pack = globalThis[registry];
		assert.deepEqual(
			pack.map((b) => b.profile.name),
			bots.map((b) => b.profile.name),
			slug,
		);
		for (const bot of pack) individual.set(bot.profile.name, bot);
	}
	globalThis[registry] = [];
	await import("nomibot/all");
	const all = globalThis[registry];
	delete globalThis[registry];
	assert.equal(all.length, allThemedBots.length);
	assert.equal(individual.size, all.length);
	for (const [i, source] of allThemedBots.entries()) {
		const { name } = source.profile;
		const expected = render(source, true);
		for (const [label, bot] of Object.entries({
			all: all[i],
			named: named[name.toLowerCase()],
			pack: individual.get(name),
		})) {
			const { lift, ...profile } = bot.profile;
			assert.deepEqual(
				{ ...profile, lift: typeof lift },
				{ ...source.profile, lift: typeof source.profile.lift },
				name,
			);
			const frames = render(bot);
			for (const [frame, image] of frames.entries()) {
				assert.deepEqual(image, expected[frame], `${label} ${name} frame ${frame}`);
			}
		}
	}
	console.log(
		`Verified 40 frames for ${all.length} themed companions across all three entry points.`,
	);
}
