import { memo, useLayoutEffect, useRef } from "react";
import { ArrowUpRightIcon, SparklesIcon, StarIcon } from "lucide-react";
import { PixelCompanionDot } from "@/components/brand/pixel-accents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { AnimationMode, Character, Robot } from "@/types/playground";

export interface GalleryCardProps {
	character: Character;
	expressionFrame: 0 | 1 | 2 | 3;
	botMode: AnimationMode;
	starred: boolean;
	reducedMotion: boolean;
	onToggleStar: (name: string) => void;
}

export const GalleryCard = memo(function GalleryCard({
	character,
	expressionFrame,
	botMode,
	starred,
	reducedMotion,
	onToggleStar,
}: GalleryCardProps) {
	const robotRef = useRef<Robot>(null);
	const spriteOffsetX = -72 * (expressionFrame % 2);
	const spriteOffsetY = -72 * Math.floor(expressionFrame / 2);

	useLayoutEffect(() => {
		robotRef.current?.setAttribute("character", character.id);
	}, [character.id]);

	return (
		<article className="h-full">
			<Card className="h-full gap-0 overflow-hidden py-0 shadow-2xs transition-[border-color,box-shadow] duration-200 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/20 [@media(hover:hover)_and_(pointer:fine)]:hover:shadow-xs">
				<div
					aria-hidden="true"
					className="h-1 w-full shrink-0"
					style={{
						backgroundColor: `color-mix(in oklab, ${character.accent} 78%, var(--border))`,
					}}
				/>

				<CardHeader className="gap-1 px-4 pt-4 pb-3 sm:px-5">
					<div className="flex flex-wrap items-center gap-2">
						<PixelCompanionDot color={character.accent} />
						<h2 className="font-display text-lg leading-snug font-semibold tracking-tight text-foreground">
							<a
								href={`?character=${character.id}`}
								className="rounded-xs underline-offset-4 transition-colors hover:text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
							>
								{character.name}
							</a>
						</h2>
						<Badge variant="secondary" className="font-normal text-muted-foreground">
							{character.trait}
						</Badge>
					</div>

					<CardAction>
						<Button
							type="button"
							variant="ghost"
							size="icon-sm"
							aria-label={`Star ${character.name}`}
							aria-pressed={starred}
							onClick={() => onToggleStar(character.name)}
							className={cn(
								"rounded-lg",
								starred
									? "text-[#b45309] dark:text-[#fbbf24]"
									: "text-muted-foreground hover:text-foreground",
							)}
						>
							<StarIcon
								className="size-4"
								fill={starred ? "currentColor" : "none"}
								aria-hidden="true"
							/>
						</Button>
					</CardAction>
				</CardHeader>

				<CardContent className="flex-1 px-4 pb-4 sm:px-5">
					<div className="grid grid-cols-2 gap-3">
						<div className="flex min-w-0 flex-col items-center justify-between gap-2 rounded-xl border border-border bg-surface-subtle p-2.5 sm:p-3">
							<span className="text-[11px] font-medium tracking-wide text-muted-foreground">
								Original portrait
							</span>
							<div className="relative size-18 shrink-0 overflow-hidden rounded-lg">
								<img
									src={`originals/${character.id}.webp`}
									alt={`${character.name} original pixel portrait`}
									width={144}
									height={144}
									loading="lazy"
									className={cn(
										"pixel-crisp block size-36 max-w-none shrink-0",
										!reducedMotion && "transition-transform duration-150 ease-out",
									)}
									style={{
										transform: `translate(${spriteOffsetX}px, ${spriteOffsetY}px)`,
									}}
								/>
							</div>
						</div>

						<div className="flex min-w-0 flex-col items-center justify-between gap-2 rounded-xl border border-border bg-surface-subtle p-2.5 sm:p-3">
							<span className="text-[11px] font-medium tracking-wide text-muted-foreground">
								Live companion
							</span>
							<div className="flex h-18 w-full items-center justify-center overflow-hidden">
								<nomi-bot ref={robotRef} mode={botMode} paused={reducedMotion ? "" : undefined} />
							</div>
						</div>
					</div>
				</CardContent>

				<CardFooter className="flex-wrap items-center justify-between gap-2 border-t border-border bg-card px-4 py-3 sm:px-5">
					<div className="flex flex-wrap items-center gap-1.5">
						<Badge variant="outline">{character.personality}</Badge>
						<Badge
							variant="secondary"
							className="border text-foreground"
							style={{
								backgroundColor: `color-mix(in oklab, ${character.accent} 14%, var(--secondary))`,
								borderColor: `color-mix(in oklab, ${character.accent} 32%, var(--border))`,
							}}
						>
							<SparklesIcon className="size-3" aria-hidden="true" />
							{character.signature}
						</Badge>
					</div>

					<a
						href={`?character=${character.id}`}
						aria-label={`Open ${character.name} in stage`}
						className="inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
					>
						Open in stage
						<ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
					</a>
				</CardFooter>
			</Card>
		</article>
	);
});
