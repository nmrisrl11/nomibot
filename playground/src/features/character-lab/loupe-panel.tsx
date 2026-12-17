import { ChevronLeftIcon, ChevronRightIcon, Grid3X3Icon, PauseIcon, PlayIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { Character, FooterSurface } from "@/types/playground";
import { type ExpressionFrame, SpriteCanvas, SpriteLoupe } from "./sprite";

const SURFACES: readonly FooterSurface[] = ["light", "dark"];

const FRAME_PRESETS: readonly { readonly frame: number; readonly label: string }[] = [
	{ frame: 0, label: "f=0 Rest" },
	{ frame: 12, label: "f=12 Reduced" },
	{ frame: 20, label: "f=20 Mid" },
];

const EXPRESSIONS: readonly {
	readonly frame: ExpressionFrame;
	readonly label: string;
	readonly sublabel: string;
}[] = [
	{ frame: 0, label: "Neutral", sublabel: "0" },
	{ frame: 1, label: "Blink", sublabel: "1" },
	{ frame: 2, label: "Smile", sublabel: "2" },
	{ frame: 3, label: "Signature", sublabel: "f=12" },
	{ frame: 4, label: "Empty Visor", sublabel: "4" },
];

interface LoupePanelProps {
	character: Character;
}

export function LoupePanel({ character }: LoupePanelProps) {
	const [frame, setFrame] = useState(12);
	const [playing, setPlaying] = useState(false);
	const [showGrid, setShowGrid] = useState(false);

	useEffect(() => {
		if (!playing) return;
		let rafId = 0;
		let lastTick = performance.now();
		const stepMs = 1000 / 16;

		const tick = (now: number) => {
			if (now - lastTick >= stepMs) {
				lastTick = now;
				setFrame((current) => (current + 1) % 40);
			}
			rafId = window.requestAnimationFrame(tick);
		};
		rafId = window.requestAnimationFrame(tick);
		return () => window.cancelAnimationFrame(rafId);
	}, [playing]);

	const stepFrame = (delta: -1 | 1) => {
		setPlaying(false);
		setFrame((current) => (current + delta + 40) % 40);
	};

	const jumpFrame = (next: number) => {
		setPlaying(false);
		setFrame(next);
	};

	return (
		<section
			aria-labelledby="loupe-heading"
			className="space-y-2.5 rounded-2xl border border-border bg-card p-3"
		>
			<div className="flex flex-wrap items-center justify-between gap-2">
				<h2 id="loupe-heading" className="text-sm font-bold tracking-tight">
					Dual-Theme Sprite Loupe
				</h2>
				<div className="flex items-center gap-2">
					<Grid3X3Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
					<Label htmlFor="lab-grid-toggle" className="cursor-pointer text-xs font-medium">
						Grid &amp; bounds
					</Label>
					<Switch
						id="lab-grid-toggle"
						name="labGrid"
						size="sm"
						checked={showGrid}
						onCheckedChange={setShowGrid}
					/>
				</div>
			</div>

			<div className="grid gap-3 sm:grid-cols-2">
				{SURFACES.map((surface) => (
					<SpriteLoupe
						key={surface}
						id={character.id}
						name={character.name}
						surface={surface}
						frame={frame}
						showGrid={showGrid}
					/>
				))}
			</div>

			{showGrid && (
				<div className="flex flex-wrap items-center gap-x-4 gap-y-1 rounded-lg border border-border bg-muted/40 px-3 py-1.5 text-xs text-muted-foreground">
					<span className="inline-flex items-center gap-1.5">
						<span className="size-2 rounded-xs bg-teal-600 dark:bg-teal-300" aria-hidden="true" />
						Visor x=10..21 y=14..21
					</span>
					<span className="inline-flex items-center gap-1.5">
						<span className="size-2 rounded-xs bg-amber-600 dark:bg-amber-300" aria-hidden="true" />
						Face x=12..19 y=16..20
					</span>
					<span className="inline-flex items-center gap-1.5">
						<span className="size-2 rounded-xs bg-rose-600 dark:bg-rose-400" aria-hidden="true" />
						Gloves y=26..29
					</span>
				</div>
			)}

			<div className="flex flex-col gap-2 rounded-xl border border-border bg-background/70 px-3 py-2.5">
				<div className="flex flex-wrap items-center gap-2">
					<Button
						type="button"
						variant={playing ? "default" : "outline"}
						size="sm"
						aria-pressed={playing}
						onClick={() => setPlaying((current) => !current)}
						className="w-22"
					>
						{playing ? (
							<PauseIcon className="size-3.5" aria-hidden="true" />
						) : (
							<PlayIcon className="size-3.5" aria-hidden="true" />
						)}
						{playing ? "Pause" : "Play"}
					</Button>
					<div className="inline-flex items-center gap-1">
						<Button
							type="button"
							variant="outline"
							size="icon-sm"
							aria-label="Previous frame"
							onClick={() => stepFrame(-1)}
						>
							<ChevronLeftIcon className="size-4" aria-hidden="true" />
						</Button>
						<Button
							type="button"
							variant="outline"
							size="icon-sm"
							aria-label="Next frame"
							onClick={() => stepFrame(1)}
						>
							<ChevronRightIcon className="size-4" aria-hidden="true" />
						</Button>
					</div>

					<div className="flex min-w-44 flex-1 items-center gap-2.5">
						<Label htmlFor="lab-frame-scrubber" className="sr-only">
							Signature frame scrubber
						</Label>
						<input
							id="lab-frame-scrubber"
							name="labFrame"
							type="range"
							min={0}
							max={39}
							step={1}
							value={frame}
							onChange={(event) => jumpFrame(Number(event.target.value))}
							className="h-2 flex-1 cursor-pointer accent-primary"
						/>
						<span className="w-15 text-right font-mono text-xs font-semibold text-foreground tabular-nums">
							{`f=${String(frame).padStart(2, "0")}/39`}
						</span>
					</div>

					<div
						className="flex flex-wrap items-center gap-1"
						role="group"
						aria-label="Frame presets"
					>
						{FRAME_PRESETS.map((preset) => (
							<Button
								key={preset.frame}
								type="button"
								variant={!playing && frame === preset.frame ? "secondary" : "ghost"}
								size="xs"
								onClick={() => jumpFrame(preset.frame)}
								className="font-mono text-[11px] tabular-nums"
							>
								{preset.label}
							</Button>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

export function ExpressionStrip({ character }: { character: Character }) {
	return (
		<section
			aria-labelledby="expressions-heading"
			className="space-y-2.5 rounded-2xl border border-border bg-card p-3 sm:p-4"
		>
			<h2 id="expressions-heading" className="text-sm font-bold tracking-tight">
				5-Frame Expression Strip
			</h2>
			<div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
				{EXPRESSIONS.map((item) => (
					<div
						key={item.frame}
						className="flex flex-col items-center justify-center gap-1.5 rounded-xl border border-border bg-background/80 px-2 py-2.5 text-center"
					>
						<SpriteCanvas
							id={character.id}
							name={character.name}
							frame={item.frame}
							time={12}
							size="md"
						/>
						<div className="space-y-0.5">
							<p className="text-xs leading-none font-semibold">{item.label}</p>
							<p className="font-mono text-[11px] text-muted-foreground tabular-nums">
								{item.sublabel}
							</p>
						</div>
					</div>
				))}
			</div>
		</section>
	);
}
