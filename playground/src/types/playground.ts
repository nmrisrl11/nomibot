import type { NomiBotCharacter } from "../../../index";
import type {
	BundledCollection,
	CollectionMeta,
	CompanionCollection,
	CompanionKind,
	ExpansionCollection,
	PackageMeta,
	PackageSlug,
} from "@/lib/catalog.generated";

export type {
	BundledCollection,
	CollectionMeta,
	CompanionCollection,
	CompanionKind,
	ExpansionCollection,
	NomiBotCharacter,
	PackageMeta,
	PackageSlug,
};

/** Playground companion ID across Core, bundled themes, and optional `@nomibot/*` expansions. */
export type CompanionId = string;

export type CollectionLoadStatus = "idle" | "loading" | "loaded" | "error";

export type ThemeMode = "light" | "dark";
export type FooterSurface = "light" | "dark";
export type CodeLanguage = "react" | "html";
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
	readonly id: CompanionId;
	readonly name: string;
	readonly personality: string;
	readonly signature: string;
	readonly trait: string;
	readonly collection: CompanionCollection;
	readonly packageSlug: PackageSlug;
	readonly exportName: string;
	readonly kind: CompanionKind;
}

export interface Robot extends HTMLElement {
	mood: string;
	resetTrust(): void;
	greet(visit: string): void;
}

interface FooterColors {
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

export type SyntaxTokenType = "plain" | "keyword" | "tag" | "string" | "prop";

export interface SyntaxToken {
	type: SyntaxTokenType;
	value: string;
}
