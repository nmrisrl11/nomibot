import { ArrowUpRightIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CompanionTile } from "@/features/roster/companion-tile";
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
	return (
		<section
			aria-labelledby="roster-heading"
			className={cn("mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10", className)}
		>
			<div className="mb-5 flex flex-wrap items-center justify-between gap-3">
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

				<a
					href="#gallery"
					className="inline-flex items-center gap-1 rounded-md text-sm font-medium text-muted-foreground transition-colors duration-150 hover:text-foreground"
				>
					Visitor gallery
					<ArrowUpRightIcon className="size-4" aria-hidden="true" />
				</a>
			</div>

			<TooltipProvider>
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
							onSelect={onSelect}
						/>
					))}
				</div>
			</TooltipProvider>
		</section>
	);
}
