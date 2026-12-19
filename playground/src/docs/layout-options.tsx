import { PackageIcon, SparklesIcon } from "lucide-react";
import type { DocsLayoutProps } from "fumadocs-ui/layouts/docs";
import { NomiBotMark } from "@/components/brand/nomibot-mark";
import { SITE_CONFIG } from "@/config/site";
import { DocsSidebarFooter } from "@/docs/sidebar-footer";

export const docsLayoutOptions: Omit<DocsLayoutProps, "tree" | "children"> = {
	nav: {
		url: "/docs",
		title: (
			<span className="inline-flex items-center gap-2 font-display text-base font-bold tracking-tight">
				<NomiBotMark size={24} />
				<span>{SITE_CONFIG.name}</span>
				<span className="border-fd-border bg-fd-muted text-fd-muted-foreground rounded-md border px-1.5 py-0.5 font-mono text-[11px] font-medium">
					Docs
				</span>
			</span>
		),
	},
	themeSwitch: {
		enabled: false,
	},
	sidebar: {
		footer: <DocsSidebarFooter />,
	},
	links: [
		{
			text: "Playground",
			url: "/",
			icon: <SparklesIcon className="size-4" aria-hidden="true" />,
			active: "none",
		},
		{
			text: "npm",
			url: SITE_CONFIG.links.npm,
			icon: <PackageIcon className="size-4" aria-hidden="true" />,
			external: true,
		},
	],
};
