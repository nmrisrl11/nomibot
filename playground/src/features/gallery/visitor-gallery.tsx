import { useId, useMemo, useState } from "react";
import { ArrowLeftIcon, SparklesIcon, StarIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { GalleryCard } from "@/features/gallery/gallery-card";
import { useFavorites } from "@/hooks/use-favorites";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { roster } from "@/lib/bot";
import { cn } from "@/lib/utils";
import type { AnimationMode } from "@/types/playground";

export type GalleryExpressionKey = "0" | "1" | "2" | "3";

interface GalleryExpressionOption {
	readonly value: GalleryExpressionKey;
	readonly label: string;
	readonly frame: 0 | 1 | 2 | 3;
	readonly botMode: AnimationMode;
}

const GALLERY_EXPRESSIONS: readonly GalleryExpressionOption[] = [
	{ value: "0", label: "Default", frame: 0, botMode: "auto" },
	{ value: "1", label: "Blink", frame: 1, botMode: "wink" },
	{ value: "2", label: "Happy", frame: 2, botMode: "wave" },
	{ value: "3", label: "Signature", frame: 3, botMode: "signature" },
];

export interface VisitorGalleryProps {
	className?: string;
}

export function VisitorGallery({ className }: VisitorGalleryProps) {
	const headingId = useId();
	const { count, isFavorite, toggleFavorite } = useFavorites();
	const reducedMotion = useReducedMotion();
	const [starredOnly, setStarredOnly] = useState(false);
	const [expressionKey, setExpressionKey] = useState<GalleryExpressionKey>("0");

	const visitors = useMemo(() => roster.slice(1), []);
	const activeExpression =
		GALLERY_EXPRESSIONS.find((option) => option.value === expressionKey) ?? GALLERY_EXPRESSIONS[0];

	const visibleVisitors = useMemo(
		() => (starredOnly ? visitors.filter((character) => isFavorite(character.name)) : visitors),
		[isFavorite, starredOnly, visitors],
	);

	function handleExpressionChange(value: string) {
		if (value === "0" || value === "1" || value === "2" || value === "3") {
			setExpressionKey(value);
		}
	}

	return (
		<section aria-labelledby={headingId} className={cn("space-y-6", className)}>
			<div className="space-y-5">
				<Button variant="ghost" size="sm" asChild className="-ml-2.5 text-muted-foreground">
					<a href="#">
						<ArrowLeftIcon className="size-4" aria-hidden="true" />
						Back to playground
					</a>
				</Button>

				<div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
					<div className="min-w-0 space-y-1.5">
						<h1
							id={headingId}
							className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl"
						>
							Visitor gallery
						</h1>
						<p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
							16 original visitor portraits adapted into live pixel companions. Select any companion
							to open it on the main stage.
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-2.5 sm:shrink-0 sm:flex-nowrap">
						<Button
							type="button"
							variant={starredOnly ? "default" : "outline"}
							size="sm"
							aria-pressed={starredOnly}
							onClick={() => setStarredOnly((current) => !current)}
							className="h-9 gap-2 px-3"
						>
							<StarIcon
								className="size-3.5"
								fill={starredOnly ? "currentColor" : "none"}
								aria-hidden="true"
							/>
							<span>Starred</span>
							<span
								className={cn(
									"rounded-md px-1.5 py-0.5 font-mono text-xs tabular-nums",
									starredOnly
										? "bg-primary-foreground/15 text-primary-foreground"
										: "bg-surface-subtle text-muted-foreground",
								)}
							>
								{count}
							</span>
						</Button>

						<Select value={expressionKey} onValueChange={handleExpressionChange}>
							<SelectTrigger aria-label="Expression" className="min-w-36">
								<SparklesIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
								<SelectValue placeholder="Expression" />
							</SelectTrigger>
							<SelectContent align="end">
								{GALLERY_EXPRESSIONS.map((option) => (
									<SelectItem key={option.value} value={option.value}>
										{option.label}
									</SelectItem>
								))}
							</SelectContent>
						</Select>
					</div>
				</div>
			</div>

			{starredOnly && visibleVisitors.length === 0 ? (
				<Card className="py-0">
					<CardContent className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
						<span
							aria-hidden="true"
							className="inline-flex size-11 items-center justify-center rounded-2xl border border-border bg-surface-subtle text-muted-foreground"
						>
							<StarIcon className="size-5" aria-hidden="true" />
						</span>
						<div className="space-y-1">
							<h2 className="font-display text-lg font-semibold text-foreground">
								No starred companions yet
							</h2>
							<p className="max-w-md text-sm text-muted-foreground">
								Star any visitor companion to bookmark it locally on this device.
							</p>
						</div>
						<Button type="button" variant="outline" size="sm" onClick={() => setStarredOnly(false)}>
							Show all 16
						</Button>
					</CardContent>
				</Card>
			) : (
				<div className="gallery grid grid-cols-1 gap-5 md:grid-cols-2">
					{visibleVisitors.map((character) => (
						<GalleryCard
							key={character.id}
							character={character}
							expressionFrame={activeExpression.frame}
							botMode={activeExpression.botMode}
							starred={isFavorite(character.name)}
							reducedMotion={reducedMotion}
							onToggleStar={toggleFavorite}
						/>
					))}
				</div>
			)}
		</section>
	);
}
