import { memo, useEffect, useLayoutEffect, useRef } from "react";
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
	onDrawn: () => void;
}

const PORTRAITS_PER_FRAME = 6;
const pendingJobs = new Map<HTMLCanvasElement, PortraitDrawJob>();
const observerCallbacks = new WeakMap<Element, () => void>();
let flushRafId = 0;
let sharedObserver: IntersectionObserver | null = null;

function drawPortrait(canvas: HTMLCanvasElement, job: PortraitDrawJob): boolean {
	if (!isCharacterLoaded(job.id)) return false;
	const ctx = canvas.getContext("2d");
	if (!ctx) return false;
	ctx.clearRect(0, 0, 32, 36);
	Bot.preview(canvas, job.id, job.frame);
	job.onDrawn();
	return true;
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

function getSharedPortraitObserver(): IntersectionObserver | null {
	if (typeof IntersectionObserver === "undefined") return null;
	if (!sharedObserver) {
		sharedObserver = new IntersectionObserver(
			(entries) => {
				for (const entry of entries) {
					if (!entry.isIntersecting) continue;
					const callback = observerCallbacks.get(entry.target);
					sharedObserver?.unobserve(entry.target);
					observerCallbacks.delete(entry.target);
					callback?.();
				}
			},
			{ rootMargin: "48px 0px" },
		);
	}
	return sharedObserver;
}

export interface CompanionPortraitProps {
	character: Character;
	frame?: number;
	eager?: boolean;
	className?: string;
}

export const CompanionPortrait = memo(function CompanionPortrait({
	character,
	frame = 0,
	eager = false,
	className,
}: CompanionPortraitProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const drawnKeyRef = useRef<string | null>(null);
	useRosterVersion();
	const loaded = isCharacterLoaded(character.id);
	const drawKey = `${character.id}:${frame}`;

	useLayoutEffect(() => {
		if (!eager || !loaded) return;
		if (drawnKeyRef.current === drawKey) return;
		const canvas = canvasRef.current;
		if (!canvas) return;
		drawPortrait(canvas, {
			id: character.id,
			frame,
			onDrawn: () => {
				drawnKeyRef.current = drawKey;
			},
		});
	}, [character.id, drawKey, eager, frame, loaded]);

	useEffect(() => {
		if (!eager || loaded) return;
		void ensureCharacterLoaded(character.id);
	}, [character.id, eager, loaded]);

	useEffect(() => {
		if (eager) return;
		if (loaded && drawnKeyRef.current === drawKey) return;
		const canvas = canvasRef.current;
		if (!canvas) return;

		const job: PortraitDrawJob = {
			id: character.id,
			frame,
			onDrawn: () => {
				drawnKeyRef.current = drawKey;
			},
		};
		const observer = getSharedPortraitObserver();

		if (observer) {
			observerCallbacks.set(canvas, () => {
				if (isCharacterLoaded(job.id)) {
					enqueuePortrait(canvas, job);
				} else {
					void loadCollection(collectionFor(job.id));
				}
			});
			observer.observe(canvas);
		} else if (loaded) {
			enqueuePortrait(canvas, job);
		} else {
			void loadCollection(collectionFor(job.id));
		}

		return () => {
			observer?.unobserve(canvas);
			observerCallbacks.delete(canvas);
			pendingJobs.delete(canvas);
		};
	}, [character.id, drawKey, eager, frame, loaded]);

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
});
