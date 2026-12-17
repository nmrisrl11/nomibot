import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode } from "react";
export type NomiBotCharacter =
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
	| "flux"
	| "crown"
	| "folio"
	| "hex"
	| "prism"
	| "rune"
	| "veil"
	| "crema"
	| "dial"
	| "slot"
	| "snap"
	| "spool"
	| "toast"
	| "flare"
	| "hatch"
	| "lander"
	| "relay"
	| "scout"
	| "zenith";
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
