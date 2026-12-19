import { PackageIcon, SparklesIcon } from "lucide-react";
import type { BaseLayoutProps } from "fumadocs-ui/layouts/shared";
import { NomiBotMark } from "@/components/brand/nomibot-mark";
import { SITE_CONFIG } from "@/config/site";

export const docsLayoutOptions: BaseLayoutProps = {
	nav: {
		url: "/docs",
		title: (
			<span className="inline-flex items-center gap-2 font-display text-base font-bold tracking-tight">
				<NomiBotMark size={24} />
				<span>{SITE_CONFIG.name}</span>
				<span className="rounded-md border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
					Docs
				</span>
			</span>
		),
	},
	githubUrl: SITE_CONFIG.links.repository,
	themeSwitch: {
		enabled: true,
		mode: "light-dark",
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
