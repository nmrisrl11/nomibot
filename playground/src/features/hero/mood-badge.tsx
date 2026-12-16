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
				"inline-flex min-h-7 w-fit max-w-full items-center gap-2 rounded-md border border-border/80 bg-muted/55 px-2.5 py-1 text-xs font-medium text-foreground",
				className,
			)}
		>
			<span className="shrink-0">{character.personality}</span>
			<span aria-hidden="true" className="text-muted-foreground">
				·
			</span>
			<output className="shrink-0 text-muted-foreground">Feels {mood}</output>
			<span aria-hidden="true" className="hidden h-3 w-px bg-border sm:inline-block" />
			<span className="hidden min-w-0 truncate font-mono text-muted-foreground sm:inline">
				{character.trait}
			</span>
		</div>
	);
}
