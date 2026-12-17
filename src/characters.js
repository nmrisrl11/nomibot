import { registerLayeredHead } from "./heads.js";
import { createMemory } from "./memory.js";
import { visitors } from "./profiles.js";
import { registerLayeredSignature } from "./signatures.js";
import { colors } from "./sprites.js";

const REGISTRY_KEY = Symbol.for("nomibot.registry");

export const characters = new Map();

function register(id, profile) {
	const character = {
		id,
		...profile,
		get memory() {
			return (this.saved ??= createMemory(id));
		},
	};
	characters.set(id, character);
}

function registerVisitor(visitor) {
	const { name, accent, shade, eyes, actions, badge } = visitor;
	const id = name.toLowerCase();
	register(id, {
		...visitor,
		heads: [],
		badge: badge.split("/"),
		favorites: actions.split(" "),
		palette: { ...colors, o: accent, r: shade, c: eyes },
	});
	return id;
}

register("twig", {
	name: "Twig",
	personality: "Friendly",
	signature: "Scarf flutter",
	palette: colors,
	favorites: [],
});

for (const visitor of visitors) registerVisitor(visitor);

export function registerBots(input) {
	const list = Array.isArray(input) ? input : [input];
	const added = new Set();
	for (const entry of list) {
		if (!entry?.profile?.name) continue;
		const id = entry.profile.name.toLowerCase();
		if (characters.has(id)) continue;
		registerVisitor(entry.profile);
		if (entry.head) registerLayeredHead(entry.profile.name, entry.head);
		if (entry.animate) registerLayeredSignature(entry.profile.name, entry.animate);
		added.add(id);
	}
	if (added.size > 0 && typeof document !== "undefined") {
		document.dispatchEvent(new CustomEvent("nomibot-register", { detail: added }));
	}
	return added;
}

export function connectRegistry() {
	const queued = globalThis[REGISTRY_KEY];
	globalThis[REGISTRY_KEY] = registerBots;
	if (Array.isArray(queued) && queued.length > 0) registerBots(queued);
}
