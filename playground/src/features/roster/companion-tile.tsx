import { memo, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Bot } from "@/lib/bot";
import { cn } from "@/lib/utils";
import type { Character, NomiBotCharacter } from "@/types/playground";

interface PortraitDrawJob {
	id: NomiBotCharacter;
	frame: number;
}

const PORTRAITS_PER_FRAME = 4;
const pendingJobs = new Map<HTMLCanvasElement, PortraitDrawJob>();
const observedJobs = new Map<HTMLCanvasElement, PortraitDrawJob>();
let flushRafId = 0;
let portraitObserver: IntersectionObserver | null = null;

function drawPortrait(canvas: HTMLCanvasElement, job: PortraitDrawJob) {
	const ctx = canvas.getContext("2d");
	if (!ctx) return;
	ctx.clearRect(0, 0, 32, 36);
	Bot.preview(canvas, job.id, job.frame);
}

function flushPortraitQueue() {
	flushRafId = 0;
	let drawn = 0;
	for (const [canvas, job] of pendingJobs) {
		pendingJobs.delete(canvas);
		drawPortrait(canvas, job);
		if (++drawn >= PORTRAITS_PER_FRAME) break;
	}
	if (pendingJobs.size > 0) {
		flushRafId = window.requestAnimationFrame(flushPortraitQueue);
	}
}

function enqueuePortrait(canvas: HTMLCanvasElement, job: PortraitDrawJob) {
	pendingJobs.set(canvas, job);
	if (!flushRafId) {
		flushRafId = window.requestAnimationFrame(flushPortraitQueue);
	}
}

function getPortraitObserver(): IntersectionObserver | null {
	if (typeof IntersectionObserver === "undefined") return null;
	if (!portraitObserver) {
		portraitObserver = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					const canvas = entry.target as HTMLCanvasElement;
					const job = observedJobs.get(canvas);
					portraitObserver?.unobserve(canvas);
					observedJobs.delete(canvas);
					if (job) {
						enqueuePortrait(canvas, job);
					}
				}
			},
			{ rootMargin: "200px 0px" },
		);
	}
	return portraitObserver;
}

export interface CompanionPortraitProps {
	character: Character;
	frame?: number;
	className?: string;
}

export function CompanionPortrait({ character, frame = 0, className }: CompanionPortraitProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const job: PortraitDrawJob = { id: character.id, frame };
		const observer = getPortraitObserver();

		if (observer) {
			observedJobs.set(canvas, job);
			observer.observe(canvas);
		} else {
			enqueuePortrait(canvas, job);
		}

		return () => {
			observer?.unobserve(canvas);
			observedJobs.delete(canvas);
			pendingJobs.delete(canvas);
		};
	}, [character.id, frame]);

	return (
		<canvas
			ref={canvasRef}
			width={32}
			height={36}
			aria-hidden="true"
			className={cn("pixel-crisp h-10 w-9 shrink-0", className)}
		/>
	);
}

export interface CompanionTileProps {
	character: Character;
	selected: boolean;
	onSelect: (character: Character) => void;
}

export const CompanionTile = memo(function CompanionTile({
	character,
	selected,
	onSelect,
}: CompanionTileProps) {
	return (
		<Button
			type="button"
			variant="ghost"
			aria-pressed={selected}
			onClick={() => onSelect(character)}
			className={cn(
				"relative h-auto min-h-20.5 w-full flex-col gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-medium tracking-normal text-foreground transition-[background-color,border-color,color] duration-150 ease-out",
				selected
					? "border-primary bg-[color-mix(in_oklab,var(--primary)_10%,var(--card))] font-semibold ring-1 ring-primary/25 hover:bg-[color-mix(in_oklab,var(--primary)_12%,var(--card))]"
					: "border-border/80 bg-card/75 hover:border-foreground/25 hover:bg-card",
			)}
		>
			<CompanionPortrait character={character} />
			{character.name}
		</Button>
	);
});
