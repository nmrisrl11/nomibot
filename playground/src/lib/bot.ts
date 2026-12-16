import "../../../src/element.js";
import type { NomiBotCharacter } from "../../../index";
import type { DetailedHTMLProps, HTMLAttributes } from "react";
export type Character = {
	id: NomiBotCharacter;
	name: string;
	personality: string;
	signature: string;
	trait?: string;
};
export interface Robot extends HTMLElement {
	mood: string;
	resetTrust(): void;
	greet(visit: string): void;
}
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
export const Bot = customElements.get("nomi-bot") as CustomElementConstructor & {
	roster: Character[];
	preview(canvas: HTMLCanvasElement, id: string, frame: number): void;
};
export const roster = Bot.roster;
export const repo = "https://github.com/nmrisrl11/nomibot";
export const modes =
	"Auto Idle Walk Wave Hop Look Wink Love Dance Coffee Nap Type Signature Inspect Proud Stretch Yawn Sneeze Catch Debug".split(
		" ",
	);
export const visits = {
	tour: "Full tour",
	credit: "Heart",
	cross: "Walk across",
	sit: "Sit",
	peek: "Peek",
	lean: "Lean & nap",
};
export const findBot = (footer: Element) => footer.shadowRoot!.querySelector<Robot>("nomi-bot")!;
export const read = (key: string) => {
	try {
		return localStorage.getItem(key);
	} catch {
		return null;
	}
};
export function remember(key: string, value: string) {
	try {
		localStorage.setItem(key, value);
	} catch {
		/* Storage can be disabled. */
	}
}
