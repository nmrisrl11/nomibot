import { PixelCompanionDot } from "@/components/brand/pixel-accents";
import { cn } from "@/lib/utils";
import type { Character, MoodState } from "@/types/playground";

export interface MoodBadgeProps {
	character: Character;
	mood: MoodState;
	className?: string;
}

export function MoodBadge({ character, mood, className }: MoodBadgeProps) {
	return (
		<div
			className={cn(
				"inline-flex w-fit max-w-full flex-wrap items-center gap-2 rounded-full border border-border bg-card/90 px-3 py-1.5 text-xs font-medium text-foreground shadow-2xs",
				className,
			)}
		>
			<span className="inline-flex items-center gap-1.5">
				<span className="pixel-heart shrink-0" aria-hidden="true" />
				<span>{character.personality}</span>
				<span aria-hidden="true" className="text-muted-foreground">
					·
				</span>
				<output className="text-muted-foreground">Feels {mood}</output>
			</span>
			<span aria-hidden="true" className="h-3 w-px bg-border" />
			<span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
				<PixelCompanionDot color={character.accent} />
				{character.trait}
			</span>
		</div>
	);
}
