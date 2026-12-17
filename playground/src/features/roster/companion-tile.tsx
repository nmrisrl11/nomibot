import { memo } from "react";
import { Button } from "@/components/ui/button";
import { CompanionPortrait } from "@/features/roster/companion-portrait";
import type { CompanionCollection } from "@/lib/collections";
import { cn } from "@/lib/utils";
import type { Character } from "@/types/playground";

export interface CompanionTileProps {
	character: Character;
	collection: CompanionCollection;
	selected: boolean;
	onSelect: (character: Character) => void;
}

export const CompanionTile = memo(function CompanionTile({
	character,
	collection,
	selected,
	onSelect,
}: CompanionTileProps) {
	return (
		<Button
			type="button"
			variant="ghost"
			aria-pressed={selected}
			data-character={character.id}
			data-collection={collection}
			onClick={() => onSelect(character)}
			className={cn(
				"roster-tile h-20 w-full flex-col gap-1 rounded-xl border px-1.5 py-2 text-xs leading-4 font-medium tracking-normal text-foreground transition-[background-color,border-color,color] duration-150 ease-out",
				selected
					? "border-primary bg-[color-mix(in_oklab,var(--primary)_11%,var(--card))] font-semibold ring-1 ring-primary/25 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[color-mix(in_oklab,var(--primary)_14%,var(--card))]"
					: "border-border/80 bg-card/85 [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/25 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-card",
			)}
		>
			<CompanionPortrait character={character} />
			{character.name}
		</Button>
	);
});
