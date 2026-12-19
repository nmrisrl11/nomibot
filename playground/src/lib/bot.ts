import "../../../src/element.js";
import { type DetailedHTMLProps, type HTMLAttributes, useSyncExternalStore } from "react";
import type { NomiBotDefinition } from "../../../index";
import { CATALOG } from "@/lib/catalog";
import {
	collectionFor,
	LOADABLE_COLLECTIONS,
	type CompanionCollection,
	type LoadableCollection,
} from "@/lib/collections";
import type {
	AnimationMode,
	Character,
	CollectionLoadStatus,
	CompanionId,
	MoodState,
	Robot,
	VisitAction,
} from "@/types/playground";

type ElementProps<T extends HTMLElement> = DetailedHTMLProps<HTMLAttributes<T>, T> & {
	character?: CompanionId;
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

interface ExpansionCharacterDefinition extends NomiBotDefinition {
	readonly design?: string;
	readonly motion?: string;
}

interface RawRosterEntry {
	id: CompanionId;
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

const characterById = new Map<CompanionId, Character>(
	roster.map((character) => [character.id, character]),
);
const characterIndexById = new Map<CompanionId, number>(
	roster.map((character, index) => [character.id, index]),
);

const loadedCollections = new Set<CompanionCollection>(["Core"]);
const pendingCollections = new Map<LoadableCollection, Promise<void>>();
const failedCollections = new Map<LoadableCollection, string>();
const expansionNotesById = new Map<CompanionId, string>();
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

export function getCollectionStatus(collection: CompanionCollection): CollectionLoadStatus {
	if (collection === "Core" || loadedCollections.has(collection)) return "loaded";
	if (pendingCollections.has(collection)) return "loading";
	if (failedCollections.has(collection)) return "error";
	return "idle";
}

export function getCollectionError(collection: CompanionCollection): string | null {
	if (collection === "Core") return null;
	return failedCollections.get(collection) ?? null;
}

export function useCollectionStatus(collection: CompanionCollection): CollectionLoadStatus {
	useRosterVersion();
	return getCollectionStatus(collection);
}

export function isCharacterLoaded(id: CompanionId): boolean {
	return loadedCollections.has(collectionFor(id));
}

export function getExpansionDescription(id: CompanionId): string | undefined {
	return expansionNotesById.get(id);
}

async function importCollectionDefinitions(
	collection: LoadableCollection,
): Promise<readonly ExpansionCharacterDefinition[]> {
	switch (collection) {
		// Bundled themes (nomibot)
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
		// @nomibot/adventure
		case "Camping":
			return (await import("../../../expansions/adventure/camping.js")).camping;
		case "Exploration":
			return (await import("../../../expansions/adventure/exploration.js")).exploration;
		case "Survival":
			return (await import("../../../expansions/adventure/survival.js")).survival;
		case "Extreme":
			return (await import("../../../expansions/adventure/extreme.js")).extreme;
		// @nomibot/ancient
		case "Civilizations":
			return (await import("../../../expansions/ancient/civilizations.js")).civilizations;
		case "Archaeology":
			return (await import("../../../expansions/ancient/archaeology.js")).archaeology;
		case "Wonders":
			return (await import("../../../expansions/ancient/wonders.js")).wonders;
		// @nomibot/arts
		case "Instruments":
			return (await import("../../../expansions/arts/instruments.js")).instruments;
		case "Performance":
			return (await import("../../../expansions/arts/performance.js")).performance;
		case "Photography":
			return (await import("../../../expansions/arts/photography.js")).photography;
		// @nomibot/celebration
		case "Festivals":
			return (await import("../../../expansions/celebration/festivals.js")).festivals;
		case "Holidays":
			return (await import("../../../expansions/celebration/holidays.js")).holidays;
		case "Traditions":
			return (await import("../../../expansions/celebration/traditions.js")).traditions;
		// @nomibot/culinary
		case "Cuisine":
			return (await import("../../../expansions/culinary/cuisine.js")).cuisine;
		case "Desserts":
			return (await import("../../../expansions/culinary/desserts.js")).desserts;
		case "Fruits":
			return (await import("../../../expansions/culinary/fruits.js")).fruits;
		case "Vegetables":
			return (await import("../../../expansions/culinary/vegetables.js")).vegetables;
		// @nomibot/digital
		case "Systems":
			return (await import("../../../expansions/digital/systems.js")).systems;
		case "Browsers":
			return (await import("../../../expansions/digital/browsers.js")).browsers;
		case "Communication":
			return (await import("../../../expansions/digital/communication.js")).communication;
		case "Productivity":
			return (await import("../../../expansions/digital/productivity.js")).productivity;
		// @nomibot/discovery
		case "Dinosaurs":
			return (await import("../../../expansions/discovery/dinosaurs.js")).dinosaurs;
		case "Science":
			return (await import("../../../expansions/discovery/science.js")).science;
		case "Weather":
			return (await import("../../../expansions/discovery/weather.js")).weather;
		case "Celestial":
			return (await import("../../../expansions/discovery/celestial.js")).celestial;
		// @nomibot/earth
		case "Minerals":
			return (await import("../../../expansions/earth/minerals.js")).minerals;
		case "Formations":
			return (await import("../../../expansions/earth/formations.js")).formations;
		case "Volcanoes":
			return (await import("../../../expansions/earth/volcanoes.js")).volcanoes;
		case "Fossils":
			return (await import("../../../expansions/earth/fossils.js")).fossils;
		// @nomibot/engineering
		case "Robotics":
			return (await import("../../../expansions/engineering/robotics.js")).robotics;
		case "Machinery":
			return (await import("../../../expansions/engineering/machinery.js")).machinery;
		case "Construction":
			return (await import("../../../expansions/engineering/construction.js")).construction;
		case "Energy":
			return (await import("../../../expansions/engineering/energy.js")).energy;
		// @nomibot/infrastructure
		case "Databases":
			return (await import("../../../expansions/infrastructure/databases.js")).databases;
		case "Observability":
			return (await import("../../../expansions/infrastructure/observability.js")).observability;
		// @nomibot/legends
		case "Mythology":
			return (await import("../../../expansions/legends/mythology.js")).mythology;
		case "Haunted":
			return (await import("../../../expansions/legends/haunted.js")).haunted;
		// @nomibot/skills
		case "Sports":
			return (await import("../../../expansions/skills/sports.js")).sports;
		case "Professions":
			return (await import("../../../expansions/skills/professions.js")).professions;
		// @nomibot/wildlife
		case "Mammals":
			return (await import("../../../expansions/wildlife/mammals.js")).mammals;
		case "Birds":
			return (await import("../../../expansions/wildlife/birds.js")).birds;
		case "Insects":
			return (await import("../../../expansions/wildlife/insects.js")).insects;
		case "Reptiles":
			return (await import("../../../expansions/wildlife/reptiles.js")).reptiles;
	}
}

function recordDevDescriptions(defs: readonly ExpansionCharacterDefinition[]): void {
	if (!import.meta.env.DEV) return;
	for (const def of defs) {
		const id = def.profile.name.toLowerCase();
		const parts = [def.design, def.motion].filter(
			(value): value is string => typeof value === "string" && value.length > 0,
		);
		if (parts.length > 0) {
			expansionNotesById.set(id, `${parts.join(". ")}.`);
		}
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
	failedCollections.delete(collection);
	const task = importCollectionDefinitions(collection)
		.then((bots) => {
			if (!loadedCollections.has(collection)) {
				Bot.register(bots);
				recordDevDescriptions(bots);
				loadedCollections.add(collection);
			}
			pendingCollections.delete(collection);
			notifyRosterListeners();
		})
		.catch((error: unknown) => {
			pendingCollections.delete(collection);
			const message = error instanceof Error ? error.message : "Could not load companion artwork.";
			failedCollections.set(collection, message);
			notifyRosterListeners();
		});
	pendingCollections.set(collection, task);
	notifyRosterListeners();
	return task;
}

export function retryCollection(collection: CompanionCollection): Promise<void> {
	if (collection !== "Core") {
		failedCollections.delete(collection);
	}
	return loadCollection(collection);
}

export function ensureCharacterLoaded(id: CompanionId): Promise<void> {
	return loadCollection(collectionFor(id));
}

export function loadCollections(collections: readonly CompanionCollection[]): Promise<void> {
	return Promise.all(collections.map((collection) => loadCollection(collection))).then(
		() => undefined,
	);
}

export function loadAllCollections(): Promise<void> {
	return loadCollections(LOADABLE_COLLECTIONS);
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
	return characterById.get(id.trim().toLowerCase()) ?? roster[0];
}

export function getCharacterIndex(id: CompanionId): number {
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
