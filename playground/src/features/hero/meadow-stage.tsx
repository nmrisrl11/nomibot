import { useEffect, useLayoutEffect, useRef } from "react";
import {
	ChevronLeftIcon,
	ChevronRightIcon,
	PauseIcon,
	PlayIcon,
	RotateCcwIcon,
	RotateCwIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import {
	normalizeMood,
	retryCollection,
	roster,
	useCollectionStatus,
	useRosterVersion,
} from "@/lib/bot";
import { createMeadowAnimator, type MeadowAnimator } from "@/lib/meadow";
import { cn } from "@/lib/utils";
import type { AnimationMode, Character, MoodState, Robot } from "@/types/playground";

export interface MeadowStageProps {
	character: Character;
	characterIndex: number;
	totalCharacters?: number;
	isDark: boolean;
	mode: AnimationMode;
	paused: boolean;
	seasonal: boolean;
	onTogglePause: () => void;
	onStepCharacter: (delta: -1 | 1) => void;
	onMoodChange?: (mood: MoodState) => void;
	className?: string;
}

const hudPillClass =
	"inline-flex items-center rounded-lg border border-(--stage-pill-border) bg-(--stage-pill-bg) p-0.5 text-foreground backdrop-blur-sm";

const hudButtonClass = "size-8 rounded-md text-foreground hover:bg-muted/85";

export function MeadowStage({
	character,
	characterIndex,
	totalCharacters = roster.length,
	isDark,
	mode,
	paused,
	seasonal,
	onTogglePause,
	onStepCharacter,
	onMoodChange,
	className,
}: MeadowStageProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const robotRef = useRef<Robot>(null);
	const animatorRef = useRef<MeadowAnimator | null>(null);
	const reducedMotion = useReducedMotion();
	const rosterVersion = useRosterVersion();
	const collectionStatus = useCollectionStatus(character.collection);
	const initialMeadowRef = useRef({ night: isDark, reducedMotion, paused });

	useEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const animator = createMeadowAnimator(canvas, initialMeadowRef.current);
		animatorRef.current = animator;
		animator.start();
		return () => {
			animator.destroy();
			animatorRef.current = null;
		};
	}, []);

	useEffect(() => {
		animatorRef.current?.setNight(isDark);
	}, [isDark]);

	useEffect(() => {
		animatorRef.current?.setPaused(paused);
	}, [paused]);

	useEffect(() => {
		animatorRef.current?.setReducedMotion(reducedMotion);
	}, [reducedMotion]);

	useLayoutEffect(() => {
		const el = robotRef.current;
		if (!el) return;
		el.setAttribute("character", character.id);

		const syncMood = () => {
			onMoodChange?.(normalizeMood(el.mood));
		};
		syncMood();
		document.addEventListener("nomibot-mood", syncMood);
		return () => document.removeEventListener("nomibot-mood", syncMood);
	}, [character.id, onMoodChange, rosterVersion]);

	const indexStr = String(characterIndex + 1).padStart(2, "0");
	const totalStr = String(totalCharacters).padStart(2, "0");
	const pauseLabel = paused ? "Play" : "Pause";
	const pauseTooltip = reducedMotion
		? "Reduced motion is enabled"
		: paused
			? "Play animation"
			: "Pause animation";

	return (
		<div className={cn("stage-bezel rounded-2xl bg-card/85 p-2", className)}>
			<div className="stage relative isolate h-61 overflow-hidden rounded-xl bg-muted sm:h-74.5 lg:h-87">
				<canvas
					ref={canvasRef}
					aria-hidden="true"
					className="pixel-crisp absolute inset-0 -z-10 h-full w-full"
				/>

				<nomi-bot
					ref={robotRef}
					mode={mode}
					paused={paused || reducedMotion ? "" : undefined}
					seasonal={seasonal ? "" : undefined}
					className="absolute bottom-[13%] left-1/2 z-10 w-60 max-w-[92%] -translate-x-1/2 sm:w-69 lg:w-78"
				/>

				<div className={cn(hudPillClass, "absolute top-3 left-3 z-20 gap-0.5")}>
					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								type="button"
								variant="ghost"
								size="icon-sm"
								aria-label="Previous companion"
								onClick={() => onStepCharacter(-1)}
								className={hudButtonClass}
							>
								<ChevronLeftIcon className="size-4" aria-hidden="true" />
							</Button>
						</TooltipTrigger>
						<TooltipContent side="bottom">Previous companion</TooltipContent>
					</Tooltip>

					<span className="px-1.5 font-mono text-xs font-semibold text-foreground tabular-nums">
						{indexStr} / {totalStr}
					</span>

					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								type="button"
								variant="ghost"
								size="icon-sm"
								aria-label="Next companion"
								onClick={() => onStepCharacter(1)}
								className={hudButtonClass}
							>
								<ChevronRightIcon className="size-4" aria-hidden="true" />
							</Button>
						</TooltipTrigger>
						<TooltipContent side="bottom">Next companion</TooltipContent>
					</Tooltip>
				</div>

				<div className={cn(hudPillClass, "absolute top-3 right-3 z-20 gap-0.5")}>
					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								type="button"
								variant="ghost"
								size="icon-sm"
								aria-label="Reset memory"
								onClick={() => robotRef.current?.resetTrust()}
								className={hudButtonClass}
							>
								<RotateCcwIcon className="size-4" aria-hidden="true" />
							</Button>
						</TooltipTrigger>
						<TooltipContent side="bottom">Reset memory</TooltipContent>
					</Tooltip>

					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								id="pause"
								type="button"
								variant="ghost"
								size="icon-sm"
								disabled={reducedMotion}
								aria-label={pauseLabel}
								onClick={onTogglePause}
								className={hudButtonClass}
							>
								{paused || reducedMotion ? (
									<PlayIcon className="size-4" aria-hidden="true" />
								) : (
									<PauseIcon className="size-4" aria-hidden="true" />
								)}
							</Button>
						</TooltipTrigger>
						<TooltipContent side="bottom">{pauseTooltip}</TooltipContent>
					</Tooltip>
				</div>
				{collectionStatus === "loading" ? (
					<div
						role="status"
						data-slot="stage-load-status"
						className={cn(
							hudPillClass,
							"pointer-events-none absolute right-3 bottom-3 z-20 px-2.5 py-1 font-mono text-[11px] text-muted-foreground",
						)}
					>
						Loading {character.collection}…
					</div>
				) : collectionStatus === "error" ? (
					<div
						role="alert"
						data-slot="stage-load-error"
						className={cn(hudPillClass, "absolute right-3 bottom-3 z-20 gap-1.5 px-2 py-1")}
					>
						<span className="text-[11px] font-medium text-foreground">Artwork failed</span>
						<Button
							type="button"
							variant="secondary"
							size="xs"
							onClick={() => void retryCollection(character.collection)}
						>
							<RotateCwIcon className="size-3" aria-hidden="true" />
							Retry
						</Button>
					</div>
				) : null}
			</div>
		</div>
	);
}
