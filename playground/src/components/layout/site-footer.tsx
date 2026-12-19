import { useId } from "react";
import { ArrowUpIcon, ArrowUpRightIcon } from "lucide-react";
import { NomiBotMark } from "@/components/brand/nomibot-mark";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/config/site";
import { trackOutboundClick, type OutboundDestination } from "@/lib/analytics";
import { cn } from "@/lib/utils";
import type { CompanionId } from "@/types/playground";

export interface SiteFooterProps {
	characterId?: CompanionId;
	hydrateBot?: boolean;
	className?: string;
}

const PLAYGROUND_LINKS = [
	{ href: "#companions", label: "Companions", title: "Browse pixel-art companions" },
	{
		href: "#footer-studio",
		label: "Footer studio",
		title: "Preview and customize light and dark footers",
	},
	{
		href: "#install-guide",
		label: "Drop it into your footer",
		title: "Install nomibot and copy React or HTML code",
	},
	{
		href: "#how-it-works",
		label: "How it works",
		title: "See gestures, local trust memory, and bundle details",
	},
] as const;

const RESOURCE_LINKS: readonly {
	readonly href: string;
	readonly label: string;
	readonly title: string;
	readonly external?: boolean;
	readonly destination?: OutboundDestination;
}[] = [
	{
		href: SITE_CONFIG.links.docs,
		label: "Documentation",
		title: "Read the NomiBot documentation portal",
	},
	{
		href: SITE_CONFIG.links.charactersDoc,
		label: "Companions guide",
		title: "Explore Core companions, bundled themes, and expansions",
	},
	{
		href: SITE_CONFIG.links.changelog,
		label: "Changelog",
		title: "View NomiBot release history and changelog",
		external: true,
		destination: "changelog",
	},
	{
		href: SITE_CONFIG.links.npm,
		label: "npm",
		title: "View the nomibot package on npm",
		external: true,
		destination: "npm",
	},
	{
		href: SITE_CONFIG.links.repository,
		label: "GitHub",
		title: "View the NomiBot source code on GitHub",
		external: true,
		destination: "github",
	},
	{
		href: SITE_CONFIG.links.issues,
		label: "Issues",
		title: "Report a bug or request a feature on GitHub",
		external: true,
		destination: "github",
	},
	{
		href: SITE_CONFIG.links.support,
		label: "Buy me a coffee",
		title: "Support NomiBot on Buy Me a Coffee",
		external: true,
		destination: "support",
	},
];

const footerLinkClass =
	"inline-flex items-center gap-1 rounded-sm text-sm text-muted-foreground transition-colors duration-150 ease-out hover:text-foreground";

function handleScrollToTop() {
	const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
}

export function SiteFooter({
	characterId = "twig",
	hydrateBot = true,
	className,
}: SiteFooterProps) {
	const playgroundHeadingId = useId();
	const resourcesHeadingId = useId();

	return (
		<footer className={cn("mt-0 border-t border-border/80 bg-card/50", className)}>
			<div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
				<div className="grid gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:items-start md:gap-12">
					<div className="min-w-0 space-y-3">
						<a
							href="./"
							title="NomiBot playground home"
							className="inline-flex w-fit items-center gap-2.5 rounded-lg text-foreground transition-opacity duration-150 ease-out hover:opacity-85"
						>
							<NomiBotMark size={26} />
							<span className="font-display text-base font-bold tracking-tight">
								{SITE_CONFIG.name}
							</span>
						</a>
						<p className="max-w-sm text-sm font-medium text-foreground">{SITE_CONFIG.slogan}</p>
						<p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
							Lightweight · Zero runtime dependencies · React &amp; plain HTML
						</p>
						<div className="-ml-3 min-h-11 overflow-visible pt-1 sm:-ml-4.5">
							{hydrateBot ? (
								<nomi-footer
									character={characterId}
									credit="Created by Nomer"
									className="site-footer-bot"
								/>
							) : (
								<div aria-hidden="true" className="h-10" />
							)}
						</div>
					</div>

					<div className="grid grid-cols-2 gap-8 sm:gap-10">
						<nav aria-labelledby={playgroundHeadingId}>
							<p
								id={playgroundHeadingId}
								className="mb-3 font-mono text-[11px] font-medium tracking-wider text-foreground uppercase"
							>
								Playground
							</p>
							<ul className="space-y-2">
								{PLAYGROUND_LINKS.map((link) => (
									<li key={link.href}>
										<a href={link.href} title={link.title} className={footerLinkClass}>
											{link.label}
										</a>
									</li>
								))}
							</ul>
						</nav>

						<nav aria-labelledby={resourcesHeadingId}>
							<p
								id={resourcesHeadingId}
								className="mb-3 font-mono text-[11px] font-medium tracking-wider text-foreground uppercase"
							>
								Resources
							</p>
							<ul className="space-y-2">
								{RESOURCE_LINKS.map((link) => (
									<li key={link.href}>
										{link.external ? (
											<a
												href={link.href}
												title={link.title}
												target="_blank"
												rel="noreferrer noopener"
												onClick={() => {
													if (link.destination) {
														trackOutboundClick(link.destination);
													}
												}}
												className={footerLinkClass}
											>
												{link.label}
												<ArrowUpRightIcon className="size-3 shrink-0" aria-hidden="true" />
											</a>
										) : (
											<a href={link.href} title={link.title} className={footerLinkClass}>
												{link.label}
											</a>
										)}
									</li>
								))}
							</ul>
						</nav>
					</div>
				</div>

				<div className="mt-8 flex flex-col gap-3 border-t border-border/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
					<p className="text-xs text-muted-foreground">{SITE_CONFIG.stats.privacyNote}</p>

					<Button
						type="button"
						variant="outline"
						size="sm"
						onClick={handleScrollToTop}
						className="w-fit shrink-0 gap-1.5 text-xs"
					>
						<ArrowUpIcon className="size-3.5" aria-hidden="true" />
						Back to top
					</Button>
				</div>
			</div>
		</footer>
	);
}
