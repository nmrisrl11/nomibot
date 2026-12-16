import { useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { CompanionTile } from "@/features/roster/companion-tile";
import { trackCharacterSelect } from "@/lib/analytics";
import { roster } from "@/lib/bot";
import { cn } from "@/lib/utils";
import type { Character, NomiBotCharacter } from "@/types/playground";

export interface CompanionRosterProps {
	characters?: readonly Character[];
	selectedId: NomiBotCharacter;
	onSelect: (character: Character) => void;
	className?: string;
}

export function CompanionRoster({
	characters = roster,
	selectedId,
	onSelect,
	className,
}: CompanionRosterProps) {
	const handleSelect = useCallback(
		(character: Character) => {
			trackCharacterSelect(character.id);
			onSelect(character);
		},
		[onSelect],
	);

	return (
		<section
			id="companions"
			aria-labelledby="roster-heading"
			className={cn("mx-auto max-w-5xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-10", className)}
		>
			<div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
				<div className="flex flex-wrap items-center gap-2.5">
					<h2
						id="roster-heading"
						className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl"
					>
						Choose a companion
					</h2>
					<Badge
						variant="secondary"
						className="border border-border/70 font-mono text-xs font-medium text-muted-foreground tabular-nums"
					>
						{characters.length} pixel bots
					</Badge>
				</div>

				<p className="text-xs text-muted-foreground">
					Click any companion to preview in the stage and footer studio.
				</p>
			</div>

			<div
				id="characters"
				role="group"
				aria-label="Characters"
				className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-9"
			>
				{characters.map((character) => (
					<CompanionTile
						key={character.id}
						character={character}
						selected={character.id === selectedId}
						onSelect={handleSelect}
					/>
				))}
			</div>
		</section>
	);
}
