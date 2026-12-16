import { memo, useLayoutEffect, useRef, type CSSProperties } from "react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { Bot } from "@/lib/bot";
import { cn } from "@/lib/utils";
import type { Character } from "@/types/playground";

let cachedTwigPortrait: HTMLCanvasElement | null = null;

function getTwigPortrait(): HTMLCanvasElement | null {
	if (cachedTwigPortrait) return cachedTwigPortrait;
	if (typeof document === "undefined") return null;

	const bot = document.createElement("nomi-bot");
	bot.setAttribute("paused", "");
	bot.setAttribute("mode", "idle");
	bot.hidden = true;
	document.body.append(bot);

	const source = bot.shadowRoot?.querySelector("canvas");
	if (source) {
		const buffer = document.createElement("canvas");
		buffer.width = 32;
		buffer.height = 36;
		const ctx = buffer.getContext("2d");
		ctx?.drawImage(source, -16, 0);
		cachedTwigPortrait = buffer;
	}
	bot.remove();
	return cachedTwigPortrait;
}

export interface CompanionPortraitProps {
	character: Character;
	frame?: number;
	className?: string;
}

export function CompanionPortrait({ character, frame = 0, className }: CompanionPortraitProps) {
	const canvasRef = useRef<HTMLCanvasElement>(null);

	useLayoutEffect(() => {
		const canvas = canvasRef.current;
		if (!canvas) return;
		const ctx = canvas.getContext("2d");
		if (!ctx) return;
		ctx.clearRect(0, 0, 32, 36);

		if (character.id === "twig") {
			const snapshot = getTwigPortrait();
			if (snapshot) {
				ctx.drawImage(snapshot, 0, 0);
			}
		} else {
			Bot.preview(canvas, character.id, frame);
		}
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
	const tileStyle = {
		"--tile-accent": character.accent,
	} as CSSProperties;

	return (
		<Tooltip>
			<TooltipTrigger asChild>
				<Button
					type="button"
					variant="ghost"
					aria-pressed={selected}
					style={tileStyle}
					onClick={() => onSelect(character)}
					className={cn(
						"relative h-auto min-h-20.5 w-full flex-col gap-1.5 rounded-xl border px-2 py-2.5 text-xs font-medium tracking-normal text-foreground transition-[transform,background-color,border-color,color] duration-150 ease-out",
						selected
							? "border-[color-mix(in_oklab,var(--tile-accent)_72%,var(--border))] bg-[color-mix(in_oklab,var(--tile-accent)_14%,transparent)] font-semibold hover:bg-[color-mix(in_oklab,var(--tile-accent)_18%,transparent)]"
							: "border-border/80 bg-card/75 hover:border-[color-mix(in_oklab,var(--tile-accent)_50%,var(--border))] hover:bg-card pointer-fine:hover:-translate-y-0.5",
					)}
				>
					<span
						aria-hidden="true"
						className={cn(
							"absolute top-2 right-2 size-1.5 rounded-[2px] transition-opacity duration-150",
							selected ? "opacity-100" : "opacity-0",
						)}
						style={{ backgroundColor: character.accent }}
					/>
					<CompanionPortrait character={character} />
					{character.name}
				</Button>
			</TooltipTrigger>
			<TooltipContent side="top">
				{character.personality} · {character.signature}
			</TooltipContent>
		</Tooltip>
	);
});
