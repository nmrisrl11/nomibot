import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode } from "react";
export interface NomiBotPacks {}
export type NomiBotCharacter =
	| keyof NomiBotPacks
	| "twig"
	| "pixel"
	| "byte"
	| "sprite"
	| "glitch"
	| "cache"
	| "patch"
	| "voxel"
	| "echo"
	| "kernel"
	| "syntax"
	| "dash"
	| "orbit"
	| "proxy"
	| "vector"
	| "bug"
	| "flux";
export type NomiBotProps = Omit<
	HTMLAttributes<HTMLElement>,
	"children" | "dangerouslySetInnerHTML"
> & {
	character?: NomiBotCharacter;
	credit?: ReactNode;
	creditClassName?: string;
	creditStyle?: CSSProperties;
	showCredit?: boolean;
	paused?: boolean;
	seasonal?: boolean;
};
export declare function NomiBot(props?: NomiBotProps): ReactElement;
export default NomiBot;
