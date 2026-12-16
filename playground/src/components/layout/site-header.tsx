import { ArrowUpRightIcon } from "lucide-react";
import { NomiBotMark } from "@/components/brand/nomibot-mark";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/config/site";
import { trackOutboundClick } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface SiteHeaderProps {
	isDark: boolean;
	onToggleTheme: () => void;
}

const navLinkClass =
	"inline-flex h-9 shrink-0 items-center gap-1 rounded-lg px-2.5 text-sm leading-none font-medium whitespace-nowrap text-muted-foreground transition-colors duration-150 ease-out hover:bg-muted/80 hover:text-foreground";

export function SiteHeader({ isDark, onToggleTheme }: SiteHeaderProps) {
	return (
		<header className="site-header sticky top-0 z-40 border-b border-border/80 bg-background md:bg-background/92 md:backdrop-blur-sm">
			<div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6">
				<a
					href="./"
					title="NomiBot playground home"
					className="inline-flex h-9 shrink-0 items-center gap-2 rounded-lg pr-1 text-foreground transition-opacity duration-150 ease-out hover:opacity-85"
				>
					<NomiBotMark size={28} />
					<span className="font-display text-base leading-none font-bold tracking-tight">
						{SITE_CONFIG.name}
					</span>
				</a>

				<nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
					<a
						href="#footer-studio"
						title="Try companions in light and dark footers"
						className={navLinkClass}
					>
						Studio
					</a>
					<a
						href="#how-it-works"
						title="Learn how NomiBot interactions and privacy work"
						className={navLinkClass}
					>
						Guide
					</a>
					<a
						href={SITE_CONFIG.links.docs}
						title="Read the NomiBot npm and HTML integration guide"
						target="_blank"
						rel="noreferrer noopener"
						onClick={() => trackOutboundClick("docs")}
						className={navLinkClass}
					>
						Docs
						<ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
					</a>
				</nav>

				<div className="flex shrink-0 items-center gap-1.5">
					<a
						href={SITE_CONFIG.links.repository}
						title="View the NomiBot repository on GitHub"
						target="_blank"
						rel="noreferrer noopener"
						onClick={() => trackOutboundClick("github")}
						className={cn(navLinkClass, "hidden md:inline-flex")}
					>
						GitHub
						<ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
					</a>

					<span aria-hidden="true" className="mx-0.5 hidden h-4 w-px bg-border md:inline-block" />

					<ThemeToggle isDark={isDark} onToggle={onToggleTheme} className="shrink-0" />

					<Button asChild size="default" className="h-9 shrink-0 px-3.5 leading-none font-semibold">
						<a href="#install-guide" title="Copy React or HTML installation code for your footer">
							Get NomiBot
						</a>
					</Button>
				</div>
			</div>
		</header>
	);
}
