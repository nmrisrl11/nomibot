import "../../../src/element.js";
import type { DetailedHTMLProps, HTMLAttributes } from "react";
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
	preview(canvas: HTMLCanvasElement, id: string, frame: number): void;
}

export const Bot = customElements.get("nomi-bot") as NomiBotConstructor;

export const roster: readonly Character[] = Bot.roster.map((entry) => ({
	id: entry.id,
	name: entry.name,
	personality: entry.personality,
	signature: entry.signature,
	trait: entry.trait ?? "Scarf & sprout",
}));

const characterById = new Map<string, Character>(
	roster.map((character) => [character.id, character]),
);
const characterIndexById = new Map<string, number>(
	roster.map((character, index) => [character.id, index]),
);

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
