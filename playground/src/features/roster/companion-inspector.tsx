import { RotateCwIcon, SparklesIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { COLLECTION_ICONS } from "@/features/roster/collection-meta";
import { CompanionPortrait } from "@/features/roster/companion-portrait";
import { retryCollection, useCollectionStatus } from "@/lib/bot";
import { collectionMetaFor, type CompanionCollection, type PackageSlug } from "@/lib/collections";
import type { Character } from "@/types/playground";

export interface CompanionInspectorProps {
	character: Character;
	collection: CompanionCollection;
	onSelectCollection?: (collection: CompanionCollection) => void;
	onSelectPackage?: (pkg: PackageSlug) => void;
}

export function CompanionInspector({
	character,
	collection,
	onSelectCollection,
	onSelectPackage,
}: CompanionInspectorProps) {
	const CollectionIcon = COLLECTION_ICONS[collection];
	const meta = collectionMetaFor(collection);
	const status = useCollectionStatus(collection);
	const subpathLabel = meta.subpath;

	return (
		<div
			data-slot="companion-inspector"
			className="flex flex-col gap-2.5 border-t border-border/80 bg-surface-subtle/55 px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-4"
		>
			<div className="flex min-w-0 items-center gap-3">
				<div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-border/80 bg-card">
					<CompanionPortrait character={character} eager className="h-11 w-10" />
				</div>
				<div className="min-w-0 flex-1">
					<div className="flex flex-wrap items-center gap-1.5">
						<span className="font-display text-sm leading-tight font-bold text-foreground sm:text-base">
							{character.name}
						</span>
						<button
							type="button"
							onClick={() => onSelectCollection?.(collection)}
							aria-label={`View ${collection} collection`}
							className="inline-flex h-5 items-center gap-1 rounded-md border border-border/80 bg-card/90 px-1.5 text-[11px] font-medium text-foreground transition-[background-color,border-color] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring [@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/45 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-card"
						>
							<CollectionIcon className="size-3 text-primary" aria-hidden="true" />
							<span>{collection}</span>
						</button>
						<button
							type="button"
							onClick={() => onSelectPackage?.(meta.packageSlug)}
							aria-label={`Filter by ${meta.npmName} package`}
							className="inline-flex h-5 items-center rounded-md border border-border/70 bg-background/70 px-1.5 font-mono text-[11px] font-normal text-muted-foreground transition-[background-color,border-color,color] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring [@media(hover:hover)_and_(pointer:fine)]:hover:border-primary/45 [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground"
						>
							{subpathLabel}
						</button>
						{meta.kind === "expansion" ? (
							<Badge
								variant="secondary"
								className="h-5 rounded-md px-1.5 font-mono text-[10px] font-medium"
							>
								Expansion · v{meta.packageVersion}
							</Badge>
						) : null}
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

			<div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-border/60 pt-2 text-xs sm:border-t-0 sm:pt-0">
				{status === "loading" ? (
					<span
						role="status"
						data-slot="inspector-load-status"
						className="font-mono text-[11px] text-muted-foreground"
					>
						Loading artwork…
					</span>
				) : status === "error" ? (
					<Button
						type="button"
						variant="outline"
						size="xs"
						data-retry-collection={collection}
						onClick={() => void retryCollection(collection)}
					>
						<RotateCwIcon className="size-3" aria-hidden="true" />
						Retry artwork
					</Button>
				) : null}
				<span className="inline-flex items-center gap-1.5">
					<SparklesIcon className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
					<span className="text-muted-foreground">Signature:</span>
					<span className="font-mono font-medium text-foreground">{character.signature}</span>
				</span>
			</div>
		</div>
	);
}
