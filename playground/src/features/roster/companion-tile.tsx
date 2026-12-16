import { memo, useLayoutEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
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
