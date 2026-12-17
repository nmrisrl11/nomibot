import { SparklesIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { CompanionPortrait } from "@/features/roster/companion-portrait";
import type { CompanionCollection } from "@/lib/collections";
import type { Character } from "@/types/playground";

export interface CompanionInspectorProps {
	character: Character;
	collection: CompanionCollection;
}

export function CompanionInspector({ character, collection }: CompanionInspectorProps) {
	return (
		<div
			data-slot="companion-inspector"
			className="flex flex-col gap-2.5 rounded-xl border border-border/80 bg-surface-subtle/50 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-3.5"
		>
			<div className="flex min-w-0 items-center gap-3">
				<div className="flex size-10 shrink-0 items-center justify-center rounded-lg border border-border/80 bg-card">
					<CompanionPortrait character={character} eager className="h-9 w-8" />
				</div>
				<div className="min-w-0 flex-1">
					<div className="flex flex-wrap items-center gap-2">
						<span className="font-display text-sm leading-tight font-bold text-foreground">
							{character.name}
						</span>
						<Badge
							variant="outline"
							className="h-5 rounded-md border-border/80 bg-card/85 px-1.5 font-mono text-[11px] font-medium text-muted-foreground"
						>
							{collection}
						</Badge>
					</div>
					<p className="mt-0.5 truncate text-xs text-muted-foreground">
						<span>{character.personality}</span>
						<span aria-hidden="true" className="mx-1.5">
							·
						</span>
						<span>{character.trait}</span>
					</p>
				</div>
			</div>

			<div className="flex shrink-0 items-center gap-1.5 border-t border-border/60 pt-2 text-xs sm:border-t-0 sm:pt-0">
				<SparklesIcon className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
				<span className="text-muted-foreground">Signature:</span>
				<span className="font-mono font-medium text-foreground">{character.signature}</span>
			</div>
		</div>
	);
}
