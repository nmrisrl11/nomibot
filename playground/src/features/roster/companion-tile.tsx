import { memo } from "react";
import { CompanionPortrait } from "@/features/roster/companion-portrait";
import type { CompanionCollection } from "@/lib/collections";
import type { Character } from "@/types/playground";

export interface CompanionTileProps {
	character: Character;
	collection: CompanionCollection;
	selected: boolean;
	onSelect: (character: Character) => void;
}

const BASE_TILE_CLASS =
	"roster-tile inline-flex h-20 w-full shrink-0 flex-col items-center justify-center gap-1 rounded-xl border bg-clip-padding px-1.5 py-2 text-xs leading-4 tracking-normal whitespace-nowrap text-foreground transition-[background-color,border-color,color] duration-150 ease-out outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50";

const SELECTED_TILE_CLASS = `${BASE_TILE_CLASS} border-primary bg-[color-mix(in_oklab,var(--primary)_11%,var(--card))] font-semibold ring-1 ring-primary/25 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-[color-mix(in_oklab,var(--primary)_14%,var(--card))]`;

const IDLE_TILE_CLASS = `${BASE_TILE_CLASS} border-border/80 bg-card/85 font-medium active:bg-muted/80 [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/25 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-card`;

export const CompanionTile = memo(function CompanionTile({
	character,
	collection,
	selected,
	onSelect,
}: CompanionTileProps) {
	return (
		<button
			type="button"
			aria-pressed={selected}
			data-character={character.id}
			data-collection={collection}
			onClick={() => onSelect(character)}
			className={selected ? SELECTED_TILE_CLASS : IDLE_TILE_CLASS}
		>
			<CompanionPortrait character={character} />
			{character.name}
		</button>
	);
});
