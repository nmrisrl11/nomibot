import { ArrowUpRightIcon, BookOpenIcon, Code2Icon, PackageIcon } from "lucide-react";
import { NomiBotMark } from "@/components/brand/nomibot-mark";
import { PixelSparkle } from "@/components/brand/pixel-accents";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { repo } from "@/lib/bot";
import { cn } from "@/lib/utils";

export interface SiteFooterProps {
	className?: string;
}

const footerLinkClass =
	"inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground";

export function SiteFooter({ className }: SiteFooterProps) {
	return (
		<footer className={cn("mt-14 bg-background", className)}>
			<Separator />
			<div className="mx-auto flex max-w-5xl flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6">
				<div className="flex flex-wrap items-center gap-x-3 gap-y-2">
					<span className="inline-flex items-center gap-2">
						<NomiBotMark size={22} />
						<PixelSparkle size={10} className="text-brand-terracotta" />
					</span>
					<a
						href="https://nmrisrl.dev"
						target="_blank"
						rel="noreferrer"
						className="text-sm font-medium text-foreground transition-colors duration-150 hover:text-primary"
					>
						Created by Nomer
					</a>
					<Badge
						variant="outline"
						className="border-border/80 bg-muted/50 font-mono text-[11px] font-normal text-muted-foreground"
					>
						Zero deps · &lt;25 kB gzip
					</Badge>
				</div>

				<nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
					<a
						href="https://www.npmjs.com/package/nomibot"
						target="_blank"
						rel="noreferrer"
						className={footerLinkClass}
					>
						<PackageIcon className="size-3.5" aria-hidden="true" />
						View on npm
						<ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
					</a>
					<a
						href={`${repo}/blob/main/docs/npm.md`}
						target="_blank"
						rel="noreferrer"
						className={footerLinkClass}
					>
						<BookOpenIcon className="size-3.5" aria-hidden="true" />
						Docs
					</a>
					<a href={repo} target="_blank" rel="noreferrer" className={footerLinkClass}>
						<Code2Icon className="size-3.5" aria-hidden="true" />
						GitHub
						<ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
					</a>
				</nav>
			</div>
		</footer>
	);
}
