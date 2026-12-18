import { useId } from "react";
import {
	ArrowUpRightIcon,
	BookOpenIcon,
	CoffeeIcon,
	FeatherIcon,
	GrabIcon,
	HandIcon,
	HeartHandshakeIcon,
	ShieldCheckIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SITE_CONFIG } from "@/config/site";
import { GestureCard } from "@/features/guide/gesture-card";
import { trackOutboundClick } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export interface PlayGuideProps {
	className?: string;
}

const CAPABILITIES = [
	{
		id: "tap",
		icon: HandIcon,
		hint: "Auto",
		title: "Tap or hover the credit",
		description:
			"Triggers a wave, heart, or shy peek based on each companion’s mood and personality.",
	},
	{
		id: "pet",
		icon: HeartHandshakeIcon,
		hint: "Key P",
		title: "Pet & earn trust",
		description: (
			<>
				Rub a companion’s head or focus the bot and press{" "}
				<kbd className="inline-flex items-center rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-xs font-semibold text-foreground">
					P
				</kbd>{" "}
				to build local trust over time.
			</>
		),
	},
	{
		id: "drag",
		icon: GrabIcon,
		hint: "Physics",
		title: "Drag, toss & perch",
		description:
			"Pick up and release for a physics bounce, soft tumble, or a seat right on the credit text.",
	},
	{
		id: "routines",
		icon: CoffeeIcon,
		hint: "Daily",
		title: "Living daily routines",
		description:
			"Morning coffee, afternoon hops, late-night debugging, and quiet naps leaning on the last letter.",
	},
	{
		id: "privacy",
		icon: ShieldCheckIcon,
		hint: "Local",
		title: "Private by default",
		description: (
			<>
				Per-character trust stays in{" "}
				<code className="rounded bg-surface-subtle px-1 py-0.5 font-mono text-xs text-foreground">
					localStorage
				</code>{" "}
				on this device only. Zero trackers or network calls.
			</>
		),
	},
	{
		id: "weight",
		icon: FeatherIcon,
		hint: "Zero deps",
		title: "Featherweight & respectful",
		description: (
			<>
				Built with zero runtime dependencies, pauses offscreen and respects{" "}
				<code className="rounded bg-surface-subtle px-1 py-0.5 font-mono text-xs text-foreground">
					prefers-reduced-motion
				</code>
				.
			</>
		),
	},
] as const;

export function PlayGuide({ className }: PlayGuideProps) {
	const headingId = useId();

	return (
		<section
			id="how-it-works"
			aria-labelledby={headingId}
			className={cn("scroll-mt-20 space-y-6", className)}
		>
			<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
				<div className="max-w-xl space-y-1.5">
					<h2
						id={headingId}
						className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
					>
						How NomiBot works
					</h2>
					<p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
						Built to live quietly in your footer — playful when visitors interact, polite when they
						scroll past.
					</p>
				</div>

				<Button variant="outline" size="sm" asChild className="w-fit shrink-0 bg-card">
					<a
						href={SITE_CONFIG.links.docs}
						target="_blank"
						rel="noreferrer noopener"
						title="Read the NomiBot npm and HTML integration guide on GitHub"
						onClick={() => trackOutboundClick("docs")}
					>
						<BookOpenIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
						Integration guide
						<ArrowUpRightIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
					</a>
				</Button>
			</div>

			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{CAPABILITIES.map((item) => (
					<GestureCard
						key={item.id}
						icon={item.icon}
						hint={item.hint}
						title={item.title}
						description={item.description}
					/>
				))}
			</div>
		</section>
	);
}
