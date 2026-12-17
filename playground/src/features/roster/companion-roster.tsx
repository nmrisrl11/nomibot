import { useCallback } from "react";
import { Badge } from "@/components/ui/badge";
import { CompanionTile } from "@/features/roster/companion-tile";
import { trackCharacterSelect } from "@/lib/analytics";
import { roster } from "@/lib/bot";
import { groups, packFor } from "@/lib/collections";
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

			<div id="characters" role="group" aria-label="Characters" className="space-y-6">
				{["Core", ...groups.map(([name]) => name)].map((collection) => {
					const members = characters.filter(({ id }) => (packFor(id) ?? "Core") === collection);
					if (!members.length) return null;
					return (
						<div key={collection} role="group" aria-label={collection}>
							<h3 className="mb-2 flex items-baseline gap-2 text-lg font-bold">
								{collection}
								<span className="font-mono text-xs font-normal text-muted-foreground">
									{members.length}
									{collection === "Core" ? " included" : " optional"}
								</span>
							</h3>
							<div
								className={cn(
									"grid grid-cols-3 gap-2 sm:grid-cols-6",
									collection === "Core" && "lg:grid-cols-9",
								)}
							>
								{members.map((character) => (
									<CompanionTile
										key={character.id}
										character={character}
										selected={character.id === selectedId}
										onSelect={handleSelect}
									/>
								))}
							</div>
						</div>
					);
				})}
			</div>
		</section>
	);
}
