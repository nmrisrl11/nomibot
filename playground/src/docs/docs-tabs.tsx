import type { ComponentProps } from "react";
import { Tab as FumadocsTab, Tabs as FumadocsTabs } from "fumadocs-ui/components/tabs";

export function DocsTabs({ className, ...props }: ComponentProps<typeof FumadocsTabs>) {
	return (
		<FumadocsTabs
			data-docs-tabs=""
			className={(state) => {
				const extra = typeof className === "function" ? className(state) : className;
				return extra ? `docs-tabs ${extra}` : "docs-tabs";
			}}
			{...props}
		/>
	);
}

export function DocsTab({ className, ...props }: ComponentProps<typeof FumadocsTab>) {
	return (
		<FumadocsTab
			keepMounted
			data-docs-tab-panel=""
			className={(state) => {
				const extra = typeof className === "function" ? className(state) : className;
				return extra ? `docs-tab-panel ${extra}` : "docs-tab-panel";
			}}
			{...props}
		/>
	);
}
