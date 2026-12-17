import { MoonIcon, SunIcon } from "lucide-react";
import { useId, useLayoutEffect, useRef } from "react";
import { characters } from "../../../../src/characters.js";
import { drawCharacter } from "../../../../src/draw.js";
import { findBot, isCharacterLoaded, useRosterVersion } from "@/lib/bot";
import { defaults } from "@/lib/export";
import { cn } from "@/lib/utils";
import type { FooterSurface, NomiBotCharacter } from "@/types/playground";

export type Mode = "auto" | "signature" | "neutral" | "happy";
export type ExpressionFrame = 0 | 1 | 2 | 3 | 4;

function renderCharacterFrame(
	canvas: HTMLCanvasElement,
	id: string,
	frameIndex: ExpressionFrame,
	time = 12,
): boolean {
	const ctx = canvas.getContext("2d");
	if (!ctx) return false;
	ctx.clearRect(0, 0, canvas.width, canvas.height);
	const character = characters.get(id);
	if (!character) return false;
	const mode = frameIndex === 3 ? "signature" : frameIndex === 2 ? "wave" : "idle";
	const clock = frameIndex === 1 ? 58 : time;
	ctx.save();
	ctx.translate(-16, 0);
	drawCharacter(
		ctx,
		clock,
		mode,
		null,
		0,
		null,
		{ character, direction: 1, preview: frameIndex },
		null,
	);
	ctx.restore();
	return true;
}

export function SpriteCanvas({
	id,
	name,
	frame = 0,
	time = 12,
	happy = false,
	size = "md",
	className,
}: {
	id: string;
	name: string;
	frame?: ExpressionFrame;
	time?: number;
	happy?: boolean;
	size?: "sm" | "md";
	className?: string;
}) {
	const rosterVersion = useRosterVersion();
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const resolvedFrame: ExpressionFrame = happy ? 2 : frame;
	const loaded = isCharacterLoaded(id);

	useLayoutEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		renderCharacterFrame(canvas, id, resolvedFrame, time);
	}, [id, resolvedFrame, time, rosterVersion]);

	const labelSuffix =
		resolvedFrame === 1
			? ", blink"
			: resolvedFrame === 2
				? ", happy"
				: resolvedFrame === 3
					? `, signature frame ${time}`
					: resolvedFrame === 4
						? ", empty visor"
						: ", neutral";

	return (
		<canvas
			ref={canvasRef}
			width={32}
			height={36}
			role="img"
			aria-label={name + labelSuffix}
			data-loaded={loaded ? "true" : "false"}
			className={cn(
				"block shrink-0 [image-rendering:pixelated]",
				size === "sm" ? "h-9 w-8" : "h-18 w-16",
				!loaded && "rounded bg-muted/60",
				className,
			)}
		/>
	);
}

export function SpriteLoupe({
	id,
	name,
	surface,
	frame,
	showGrid,
}: {
	id: string;
	name: string;
	surface: FooterSurface;
	frame: number;
	showGrid: boolean;
}) {
	const rosterVersion = useRosterVersion();
	const canvasRef = useRef<HTMLCanvasElement>(null);
	const patternId = useId();
	const isDarkSurface = surface === "dark";
	const Icon = isDarkSurface ? MoonIcon : SunIcon;
	const loaded = isCharacterLoaded(id);

	useLayoutEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		renderCharacterFrame(canvas, id, 3, frame);
	}, [id, frame, rosterVersion]);

	return (
		<figure
			style={defaults[surface]}
			className="relative flex flex-col items-center justify-center rounded-xl border border-border px-3 pt-7 pb-2.5"
		>
			<figcaption className="absolute top-2 left-3 flex items-center gap-1.5 text-xs font-semibold">
				<Icon className="size-3.5" aria-hidden="true" />
				{isDarkSurface ? "Dark surface (#202034)" : "Light surface (#ffffff)"}
			</figcaption>
			<span className="absolute top-2 right-3 font-mono text-[11px] font-medium tabular-nums opacity-85">
				{`6× · f=${String(frame).padStart(2, "0")}`}
			</span>
			<div className="relative h-54 w-48 shrink-0">
				<canvas
					ref={canvasRef}
					width={32}
					height={36}
					role="img"
					aria-label={`${name} on ${surface} surface at signature frame ${frame}`}
					data-loaded={loaded ? "true" : "false"}
					className={cn(
						"block size-full [image-rendering:pixelated]",
						!loaded && "rounded-lg bg-muted/40",
					)}
				/>
				{showGrid && (
					<svg
						viewBox="0 0 32 36"
						aria-hidden="true"
						className="pointer-events-none absolute inset-0 size-full"
					>
						<defs>
							<pattern id={patternId} width="1" height="1" patternUnits="userSpaceOnUse">
								<path
									d="M 1 0 L 0 0 0 1"
									fill="none"
									stroke={isDarkSurface ? "rgba(255, 243, 217, 0.16)" : "rgba(32, 32, 52, 0.14)"}
									strokeWidth="0.06"
								/>
							</pattern>
						</defs>
						<rect width="32" height="36" fill={`url(#${patternId})`} />
						<rect
							x="0"
							y="26"
							width="32"
							height="4"
							fill={isDarkSurface ? "rgba(255, 98, 121, 0.18)" : "rgba(225, 29, 72, 0.12)"}
						/>
						<line
							x1="0"
							y1="26"
							x2="32"
							y2="26"
							stroke={isDarkSurface ? "#ff6279" : "#e11d48"}
							strokeWidth="0.14"
							strokeDasharray="0.6 0.4"
						/>
						<rect
							x="10"
							y="14"
							width="12"
							height="8"
							fill="none"
							stroke={isDarkSurface ? "#68f6e2" : "#0f766e"}
							strokeWidth="0.16"
							strokeDasharray="0.5 0.35"
						/>
						<rect
							x="12"
							y="16"
							width="8"
							height="5"
							fill="none"
							stroke={isDarkSurface ? "#ffcf57" : "#b45309"}
							strokeWidth="0.14"
						/>
					</svg>
				)}
			</div>
		</figure>
	);
}

export function FooterSample({
	surface,
	name,
	mode,
	footerRef,
}: {
	surface: FooterSurface;
	name: string;
	mode: Mode;
	footerRef?: (node: HTMLElement | null) => void;
}) {
	const rosterVersion = useRosterVersion();
	const internalRef = useRef<HTMLElement | null>(null);
	const id = name.toLowerCase() as NomiBotCharacter;
	const Icon = surface === "light" ? SunIcon : MoonIcon;
	const live = mode === "auto" || mode === "signature";

	useLayoutEffect(() => {
		if (!live || !internalRef.current) return;
		findBot(internalRef.current).setAttribute("mode", mode);
	}, [id, mode, live, rosterVersion]);

	const assignRef = (node: HTMLElement | null) => {
		internalRef.current = node;
		footerRef?.(node);
	};

	return (
		<figure
			className="relative flex min-h-35 min-w-0 items-end overflow-hidden rounded-xl border border-border"
			style={defaults[surface]}
		>
			<figcaption className="absolute top-2 left-3 flex items-center gap-1.5 text-xs font-semibold">
				<Icon className="size-3.5" aria-hidden="true" />
				{surface === "light" ? "Light footer" : "Dark footer"}
			</figcaption>
			{live ? (
				<nomi-footer
					character={id}
					ref={assignRef}
					credit={defaults.label}
					style={{
						color: defaults[surface].color,
						fontFamily: defaults.font,
						fontSize: defaults.size + "px",
					}}
					className="block w-full"
				/>
			) : (
				<div
					className="flex w-full items-center justify-center gap-1.5 px-4.5 pb-1.5"
					style={{ fontFamily: defaults.font, fontSize: defaults.size + "px", lineHeight: 1.4 }}
				>
					<span className="min-w-0 text-center wrap-anywhere">{defaults.label}</span>
					<div className="flex flex-[0_0_min(128px,46%)] justify-center">
						<SpriteCanvas id={id} name={name} happy={mode === "happy"} />
					</div>
				</div>
			)}
		</figure>
	);
}
