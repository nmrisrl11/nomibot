import { ArrowUpRightIcon } from "lucide-react";
import { NomiBotMark } from "@/components/brand/nomibot-mark";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { TooltipProvider } from "@/components/ui/tooltip";
import { repo } from "@/lib/bot";
import { cn } from "@/lib/utils";
import type { RouteView } from "@/types/playground";

export interface SiteHeaderProps {
	view: RouteView;
	isDark: boolean;
	onToggleTheme: () => void;
}

const navLinkClass =
	"items-center gap-1 rounded-lg px-2.5 py-1.5 text-sm font-medium text-muted-foreground transition-colors duration-150 hover:bg-muted/80 hover:text-foreground";

export function SiteHeader({ view, isDark, onToggleTheme }: SiteHeaderProps) {
	const isGallery = view === "gallery";

	return (
		<header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-md">
			<TooltipProvider>
				<div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-6">
					<a
						href="./"
						className="inline-flex shrink-0 items-center gap-2.5 rounded-lg py-1 pr-1 text-foreground transition-opacity duration-150 hover:opacity-90"
					>
						<NomiBotMark size={30} />
						<span className="font-display text-base font-bold tracking-tight">NomiBot</span>
					</a>

					<nav aria-label="Primary" className="flex items-center gap-1 sm:gap-1.5">
						<a
							href={`${repo}/blob/main/docs/npm.md`}
							target="_blank"
							rel="noreferrer"
							className={cn(navLinkClass, "hidden sm:inline-flex")}
						>
							Docs
							<ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
						</a>

						{isGallery ? (
							<a href="#" className={cn(navLinkClass, "inline-flex")}>
								Playground
							</a>
						) : (
							<a href="#gallery" className={cn(navLinkClass, "inline-flex")}>
								Gallery
							</a>
						)}

						<a
							href={repo}
							target="_blank"
							rel="noreferrer"
							className={cn(navLinkClass, "hidden md:inline-flex")}
						>
							GitHub
							<ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
						</a>

						<ThemeToggle isDark={isDark} onToggle={onToggleTheme} />

						{!isGallery && (
							<Button asChild size="sm" className="ml-0.5 font-semibold">
								<a href="#install-guide">Install</a>
							</Button>
						)}
					</nav>
				</div>
			</TooltipProvider>
		</header>
	);
}
