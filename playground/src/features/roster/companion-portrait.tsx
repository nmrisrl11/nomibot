import { useEffect, useLayoutEffect, useRef } from "react";
import {
	Bot,
	ensureCharacterLoaded,
	isCharacterLoaded,
	loadCollection,
	useRosterVersion,
} from "@/lib/bot";
import { collectionFor } from "@/lib/collections";
import { cn } from "@/lib/utils";
import type { Character, NomiBotCharacter } from "@/types/playground";

interface PortraitDrawJob {
	id: NomiBotCharacter;
	frame: number;
}

const PORTRAITS_PER_FRAME = 6;
const pendingJobs = new Map<HTMLCanvasElement, PortraitDrawJob>();
const observedJobs = new Map<HTMLCanvasElement, PortraitDrawJob>();
let flushRafId = 0;
let portraitObserver: IntersectionObserver | null = null;

function drawPortrait(canvas: HTMLCanvasElement, job: PortraitDrawJob) {
	if (!isCharacterLoaded(job.id)) return;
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
						if (isCharacterLoaded(job.id)) {
							enqueuePortrait(canvas, job);
						} else {
							void loadCollection(collectionFor(job.id));
						}
					}
				}
			},
			{ rootMargin: "160px 0px" },
		);
	}
	return portraitObserver;
}

export interface CompanionPortraitProps {
	character: Character;
	frame?: number;
	eager?: boolean;
	className?: string;
}

export function CompanionPortrait({
	character,
	frame = 0,
	eager = false,
	className,
}: CompanionPortraitProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const rosterVersion = useRosterVersion();
	const loaded = isCharacterLoaded(character.id);

	useLayoutEffect(() => {
		if (!eager || !loaded) return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		drawPortrait(canvas, { id: character.id, frame });
	}, [character.id, eager, frame, loaded, rosterVersion]);

	useEffect(() => {
		if (!eager || loaded) return;
		void ensureCharacterLoaded(character.id);
	}, [character.id, eager, loaded]);

	useEffect(() => {
		if (eager) return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		const job: PortraitDrawJob = { id: character.id, frame };
		const observer = getPortraitObserver();

		if (observer) {
			observedJobs.set(canvas, job);
			observer.observe(canvas);
		} else if (loaded) {
			enqueuePortrait(canvas, job);
		} else {
			void loadCollection(collectionFor(character.id));
		}

		return () => {
			observer?.unobserve(canvas);
			observedJobs.delete(canvas);
			pendingJobs.delete(canvas);
		};
	}, [character.id, eager, frame, loaded, rosterVersion]);

	return (
		<canvas
			ref={canvasRef}
			width={32}
			height={36}
			aria-hidden="true"
			className={cn(
				"pixel-crisp h-10 w-9 shrink-0",
				!loaded && "rounded-md bg-muted/45",
				className,
			)}
		/>
	);
}
