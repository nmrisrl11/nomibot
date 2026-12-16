import type { HTMLAttributes, ReactElement } from "react";
export type NomiBotProps = Omit<
	HTMLAttributes<HTMLElement>,
	"children" | "dangerouslySetInnerHTML"
> & { seasonal?: boolean };
export declare function NomiBot(props?: NomiBotProps): ReactElement;
export default NomiBot;
