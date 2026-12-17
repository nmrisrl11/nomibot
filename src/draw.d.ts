import type { RuntimeCharacter } from "./characters.js";

export interface DrawState {
	readonly character: RuntimeCharacter;
	readonly direction: number;
	readonly preview?: number;
	readonly action?: string;
	readonly elapsed?: number;
	readonly month?: number;
	readonly resting?: boolean;
	readonly milestone?: boolean;
	readonly tracking?: { readonly gaze: number; readonly moving: boolean } | null;
}

export declare function drawCharacter(
	ctx: CanvasRenderingContext2D,
	frame: number,
	mode: string,
	reaction: string | null,
	age: number,
	pointer: number | null,
	state: DrawState,
	pose: Record<string, unknown> | null,
): void;
