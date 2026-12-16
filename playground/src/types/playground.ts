import type { NomiBotCharacter } from "../../../index";

export type { NomiBotCharacter };

export type ThemeMode = "light" | "dark";
export type FooterSurface = "light" | "dark";
export type CodeLanguage = "react" | "html";
export type RouteView = "playground" | "gallery";
export type MoodState = "wary" | "curious" | "friendly" | "affectionate";
export type VisitAction = "tour" | "credit" | "cross" | "sit" | "peek" | "lean";

export type AnimationMode =
	| "auto"
	| "idle"
	| "walk"
	| "wave"
	| "hop"
	| "look"
	| "wink"
	| "love"
	| "dance"
	| "coffee"
	| "nap"
	| "type"
	| "signature"
	| "inspect"
	| "proud"
	| "stretch"
	| "yawn"
	| "sneeze"
	| "catch"
	| "debug";

export interface Character {
	id: NomiBotCharacter;
	name: string;
	personality: string;
	signature: string;
	trait: string;
	accent: string;
	shade: string;
	eyes: string;
	favorites: readonly string[];
	hello: string;
	tap: string;
}

export interface Robot extends HTMLElement {
	mood: string;
	resetTrust(): void;
	greet(visit: string): void;
}

export interface FooterColors {
	color: string;
	backgroundColor: string;
}

export interface CustomizationState {
	label: string;
	show: boolean;
	linked: boolean;
	url: string;
	seasonal: boolean;
	font: string;
	size: string;
	light: FooterColors;
	dark: FooterColors;
}

export interface FooterPreset {
	id: string;
	name: string;
	light: FooterColors;
	dark: FooterColors;
}

export type SyntaxTokenType = "plain" | "keyword" | "tag" | "string" | "prop" | "comment";

export interface SyntaxToken {
	type: SyntaxTokenType;
	value: string;
}
