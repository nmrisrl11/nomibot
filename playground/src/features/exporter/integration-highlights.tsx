import { Code2Icon, FileCode2Icon, LayersIcon, ShieldCheckIcon } from "lucide-react";
import { cn } from "@/lib/utils";

const INTEGRATION_HIGHLIGHTS = [
	{
		icon: Code2Icon,
		title: "React 18+, Next.js & HTML",
		detail: "Import <NomiBot /> or drop in <nomi-footer> anywhere.",
	},
	{
		icon: LayersIcon,
		title: "Zero CSS imports",
		detail: "Self-contained Shadow DOM canvas inherits your footer colors.",
	},
	{
		icon: FileCode2Icon,
		title: "TypeScript included",
		detail: "Strict character IDs and component prop types out of the box.",
	},
	{
		icon: ShieldCheckIcon,
		title: "Local-only memory",
		detail: "Lightweight, zero runtime deps, trust stays in localStorage.",
	},
] as const;

export interface IntegrationHighlightsProps {
	className?: string;
}

export function IntegrationHighlights({ className }: IntegrationHighlightsProps) {
	return (
		<ul
			aria-label="What's included"
			className={cn("grid gap-3 sm:grid-cols-2 lg:grid-cols-4", className)}
		>
			{INTEGRATION_HIGHLIGHTS.map(({ icon: Icon, title, detail }) => (
				<li
					key={title}
					className="flex flex-col gap-2.5 rounded-xl border border-border bg-card/80 p-4"
				>
					<span
						aria-hidden="true"
						className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-muted/60 text-muted-foreground"
					>
						<Icon className="size-3.5" aria-hidden="true" />
					</span>
					<div className="min-w-0 space-y-1">
						<p className="text-sm leading-snug font-semibold text-foreground">{title}</p>
						<p className="text-xs leading-relaxed text-muted-foreground">{detail}</p>
					</div>
				</li>
			))}
		</ul>
	);
}
