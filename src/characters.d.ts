import type { NomiBotDefinition } from "../index.js";

export interface RuntimeCharacter {
	readonly id: string;
	readonly name: string;
	readonly personality: string;
	readonly signature: string;
	readonly trait?: string;
	readonly accent?: string;
	readonly shade?: string;
	readonly eyes?: string;
	readonly palette: Record<string, string>;
	readonly favorites: readonly string[];
	readonly heads?: HTMLCanvasElement[];
	readonly badge?: readonly string[];
	readonly lift?: (frame: number) => number;
}

export declare const characters: Map<string, RuntimeCharacter>;
export declare function registerBots(
	input: NomiBotDefinition | readonly NomiBotDefinition[],
): Set<string>;
export declare function connectRegistry(): void;
