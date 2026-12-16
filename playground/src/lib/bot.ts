import "../../../src/element.js";
import { visitors } from "../../../src/profiles.js";
import { colors as twigColors } from "../../../src/sprites.js";
import type { DetailedHTMLProps, HTMLAttributes } from "react";
import type {
	AnimationMode,
	Character,
	MoodState,
	NomiBotCharacter,
	Robot,
	VisitAction,
} from "@/types/playground";
import { readStorage, writeStorage } from "@/lib/storage";

export type { Character, Robot };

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
	accent?: string;
}

export interface NomiBotConstructor extends CustomElementConstructor {
	readonly roster: RawRosterEntry[];
	preview(canvas: HTMLCanvasElement, id: string, frame: number): void;
}

export const Bot = customElements.get("nomi-bot") as NomiBotConstructor;

const visitorById = new Map(visitors.map((visitor) => [visitor.name.toLowerCase(), visitor]));

export const roster: readonly Character[] = Bot.roster.map((entry) => {
	const visitor = visitorById.get(entry.id);
	if (visitor) {
		return {
			id: entry.id,
			name: entry.name,
			personality: entry.personality,
			signature: entry.signature,
			trait: visitor.trait,
			accent: visitor.accent,
			shade: visitor.shade,
			eyes: visitor.eyes,
			favorites: visitor.actions.split(" "),
			hello: visitor.hello,
			tap: visitor.tap,
		};
	}

	return {
		id: entry.id,
		name: entry.name,
		personality: entry.personality,
		signature: entry.signature,
		trait: entry.trait ?? "Scarf & sprout",
		accent: entry.accent ?? twigColors.o ?? "#ff7335",
		shade: twigColors.r ?? "#cc4230",
		eyes: twigColors.c ?? "#68f6e2",
		favorites: ["wave", "hop", "dance"],
		hello: "mixed",
		tap: "mixed",
	};
});

export const repo = "https://github.com/nmrisrl11/nomibot";

export interface AnimationOption {
	readonly value: AnimationMode;
	readonly label: string;
}

export const modes = [
	"Auto",
	"Idle",
	"Walk",
	"Wave",
	"Hop",
	"Look",
	"Wink",
	"Love",
	"Dance",
	"Coffee",
	"Nap",
	"Type",
	"Signature",
	"Inspect",
	"Proud",
	"Stretch",
	"Yawn",
	"Sneeze",
	"Catch",
	"Debug",
] as const;

export const animations: readonly AnimationOption[] = modes.map((label) => ({
	value: label.toLowerCase() as AnimationMode,
	label,
}));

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
	return roster.find((character) => character.id === id) ?? roster[0];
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

export function loadBot() {
	return {
		Bot,
		roster,
		animations,
		visits,
	};
}

/** Legacy storage aliases kept for backwards compatibility during Phase 3 migration. */
export const read = readStorage;
export const remember = writeStorage;
