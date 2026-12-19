import "../../../src/element.js";
import { type DetailedHTMLProps, type HTMLAttributes, useSyncExternalStore } from "react";
import type { NomiBotDefinition } from "../../../index";
import { CATALOG } from "@/lib/catalog";
import {
	collectionFor,
	THEME_COLLECTIONS,
	type CompanionCollection,
	type ThemeCollection,
} from "@/lib/collections";
import type {
	AnimationMode,
	Character,
	MoodState,
	NomiBotCharacter,
	Robot,
	VisitAction,
} from "@/types/playground";

type ElementProps<T extends HTMLElement> = DetailedHTMLProps<HTMLAttributes<T>, T> & {
	character?: NomiBotCharacter;
	paused?: string;
	seasonal?: string;
	mode?: string;
	credit?: string;
	"hide-credit"?: string;
};

declare module "react" {
	namespace JSX {
		interface IntrinsicElements {
			"nomi-bot": ElementProps<Robot>;
			"nomi-footer": ElementProps<HTMLElement>;
		}
	}
}

interface RawRosterEntry {
	id: NomiBotCharacter;
	name: string;
	personality: string;
	signature: string;
	trait?: string;
}

interface NomiBotConstructor extends CustomElementConstructor {
	readonly roster: RawRosterEntry[];
	register(bots: NomiBotDefinition | readonly NomiBotDefinition[]): Set<string>;
	preview(canvas: HTMLCanvasElement, id: string, frame: number): void;
}

export const Bot = customElements.get("nomi-bot") as NomiBotConstructor;

export const roster: readonly Character[] = CATALOG;

const characterById = new Map<string, Character>(
	roster.map((character) => [character.id, character]),
);
const characterIndexById = new Map<string, number>(
	roster.map((character, index) => [character.id, index]),
);

const loadedCollections = new Set<CompanionCollection>(["Core"]);
const pendingCollections = new Map<ThemeCollection, Promise<void>>();
const rosterListeners = new Set<() => void>();
let rosterVersion = 0;

function notifyRosterListeners(): void {
	rosterVersion += 1;
	for (const listener of rosterListeners) {
		listener();
	}
}

function subscribeRoster(listener: () => void): () => void {
	rosterListeners.add(listener);
	return () => {
		rosterListeners.delete(listener);
	};
}

function getRosterVersion(): number {
	return rosterVersion;
}

export function useRosterVersion(): number {
	return useSyncExternalStore(subscribeRoster, getRosterVersion, getRosterVersion);
}

export function isCharacterLoaded(id: string): boolean {
	return loadedCollections.has(collectionFor(id));
}

async function importThemeCollection(
	collection: ThemeCollection,
): Promise<readonly NomiBotDefinition[]> {
	switch (collection) {
		case "AI Agents":
			return (await import("../../../src/collections/packs/ai.js")).bots;
		case "Arcade":
			return (await import("../../../src/collections/packs/arcade.js")).bots;
		case "Cafe":
			return (await import("../../../src/collections/packs/cafe.js")).bots;
		case "Cloud":
			return (await import("../../../src/collections/packs/cloud.js")).bots;
		case "Cyber":
			return (await import("../../../src/collections/packs/cyber.js")).bots;
		case "DevTools":
			return (await import("../../../src/collections/packs/devtools.js")).bots;
		case "Everyday":
			return (await import("../../../src/collections/packs/everyday.js")).bots;
		case "Fantasy":
			return (await import("../../../src/collections/packs/fantasy.js")).bots;
		case "Frameworks":
			return (await import("../../../src/collections/packs/frameworks.js")).bots;
		case "Languages":
			return (await import("../../../src/collections/packs/languages.js")).bots;
		case "Nature":
			return (await import("../../../src/collections/packs/nature.js")).bots;
		case "Ocean":
			return (await import("../../../src/collections/packs/ocean.js")).bots;
		case "Space":
			return (await import("../../../src/collections/packs/space.js")).bots;
		case "Studio":
			return (await import("../../../src/collections/packs/studio.js")).bots;
		case "Transit":
			return (await import("../../../src/collections/packs/transit.js")).bots;
	}
}

export function loadCollection(collection: CompanionCollection): Promise<void> {
	if (collection === "Core" || loadedCollections.has(collection)) {
		return Promise.resolve();
	}
	const existing = pendingCollections.get(collection);
	if (existing) {
		return existing;
	}
	const task = importThemeCollection(collection)
		.then((bots) => {
			Bot.register(bots);
			loadedCollections.add(collection);
			pendingCollections.delete(collection);
			notifyRosterListeners();
		})
		.catch((error: unknown) => {
			pendingCollections.delete(collection);
			throw error;
		});
	pendingCollections.set(collection, task);
	return task;
}

export function ensureCharacterLoaded(id: string): Promise<void> {
	return loadCollection(collectionFor(id));
}

export function loadAllCollections(): Promise<void> {
	return Promise.all(THEME_COLLECTIONS.map((collection) => loadCollection(collection))).then(
		() => undefined,
	);
}

interface AnimationOption {
	readonly value: AnimationMode;
	readonly label: string;
}

const MODES = [
	"Auto",
	"Catch",
	"Coffee",
	"Dance",
	"Debug",
	"Hop",
	"Idle",
	"Inspect",
	"Look",
	"Love",
	"Nap",
	"Proud",
	"Signature",
	"Sneeze",
	"Stretch",
	"Type",
	"Walk",
	"Wave",
	"Wink",
	"Yawn",
] as const;

export const animations: readonly AnimationOption[] = [
	{ value: "auto", label: "Auto" },
	...MODES.slice(1)
		.sort((a, b) => a.localeCompare(b))
		.map((label) => ({
			value: label.toLowerCase() as AnimationMode,
			label,
		})),
];

export const visits: Readonly<Record<VisitAction, string>> = {
	tour: "Full tour",
	credit: "Heart",
	cross: "Walk across",
	sit: "Sit",
	peek: "Peek",
	lean: "Lean & nap",
};

export function getCharacterById(id: string | null | undefined): Character {
	if (!id) return roster[0];
	return characterById.get(id) ?? roster[0];
}

export function getCharacterIndex(id: string): number {
	return characterIndexById.get(id) ?? 0;
}

export function normalizeMood(rawMood: string | null | undefined): MoodState {
	const normalized = (rawMood ?? "").trim().toLowerCase();
	if (
		normalized === "wary" ||
		normalized === "curious" ||
		normalized === "friendly" ||
		normalized === "affectionate"
	) {
		return normalized;
	}
	return "curious";
}

export function findBot(footer: Element): Robot {
	return footer.shadowRoot!.querySelector<Robot>("nomi-bot")!;
}
