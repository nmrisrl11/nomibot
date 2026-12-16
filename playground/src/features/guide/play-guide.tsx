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
	SparklesIcon,
} from "lucide-react";
import { PixelCompanionDot } from "@/components/brand/pixel-accents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { GestureCard } from "@/features/guide/gesture-card";
import { repo } from "@/lib/bot";
import { cn } from "@/lib/utils";
import type { Character } from "@/types/playground";

export interface PlayGuideProps {
	character: Character;
	className?: string;
}

const INTEGRATION_GUIDE_URL = `${repo}/blob/main/docs/npm.md`;

export function PlayGuide({ character, className }: PlayGuideProps) {
	const headingId = useId();

	const gestures = [
		{
			id: "tap",
			icon: HandIcon,
			hint: "Auto",
			title: "Tap or hover the credit",
			description: `Triggers a wave, heart, or shy peek depending on mood and ${character.name}’s personality.`,
		},
		{
			id: "pet",
			icon: HeartHandshakeIcon,
			hint: "Key P",
			title: "Pet & earn trust",
			description: (
				<>
					Rub {character.name}’s head or focus the bot and press{" "}
					<kbd className="inline-flex items-center rounded border border-border bg-surface-subtle px-1.5 py-0.5 font-mono text-xs font-semibold text-foreground">
						P
					</kbd>{" "}
					to grow local trust.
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
			hint: "< 25 kB",
			title: "Featherweight & respectful",
			description: (
				<>
					Under 25 kB gzipped, zero runtime deps, auto-pauses offscreen and respects{" "}
					<code className="rounded bg-surface-subtle px-1 py-0.5 font-mono text-xs text-foreground">
						prefers-reduced-motion
					</code>
					.
				</>
			),
		},
	] as const;

	return (
		<section aria-labelledby={headingId} className={cn("space-y-6", className)}>
			<div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
				<div className="space-y-2.5">
					<h2
						id={headingId}
						className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.75rem]"
					>
						Playing with {character.name}
					</h2>
					<div className="flex flex-wrap items-center gap-2">
						<span
							className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium text-foreground"
							style={{
								backgroundColor: `color-mix(in oklab, ${character.accent} 12%, var(--card))`,
								borderColor: `color-mix(in oklab, ${character.accent} 34%, var(--border))`,
							}}
						>
							<PixelCompanionDot color={character.accent} />
							<span>{character.personality}</span>
							<span aria-hidden="true" className="text-muted-foreground">
								·
							</span>
							<span>{character.trait}</span>
						</span>
						<span className="text-sm text-muted-foreground">
							Signature move:{" "}
							<strong className="font-medium text-foreground">{character.signature}</strong>
						</span>
					</div>
				</div>

				<Button variant="outline" size="sm" asChild className="w-fit shrink-0">
					<a href={INTEGRATION_GUIDE_URL} target="_blank" rel="noreferrer">
						<BookOpenIcon className="size-3.5" aria-hidden="true" />
						Integration guide
						<ArrowUpRightIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
					</a>
				</Button>
			</div>

			<div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{gestures.map((gesture) => (
					<GestureCard
						key={gesture.id}
						icon={gesture.icon}
						hint={gesture.hint}
						title={gesture.title}
						description={gesture.description}
						accent={character.accent}
					/>
				))}
			</div>

			<div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-surface-subtle px-4 py-3 text-sm sm:px-5">
				<span className="inline-flex items-center gap-2 font-medium text-foreground">
					<SparklesIcon className="size-4 text-primary" aria-hidden="true" />
					{character.name}’s favorites
				</span>
				<Separator orientation="vertical" className="hidden h-4 sm:block" />
				<div className="flex flex-wrap items-center gap-1.5">
					<Badge
						variant="secondary"
						className="border text-foreground"
						style={{
							backgroundColor: `color-mix(in oklab, ${character.accent} 16%, var(--card))`,
							borderColor: `color-mix(in oklab, ${character.accent} 36%, var(--border))`,
						}}
					>
						{character.signature}
					</Badge>
					{character.favorites.map((action) => (
						<Badge key={action} variant="outline" className="bg-card font-mono text-xs">
							{action}
						</Badge>
					))}
				</div>
			</div>
		</section>
	);
}
