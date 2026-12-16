import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode } from "react";
export type NomiBotCharacter = "twig";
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
