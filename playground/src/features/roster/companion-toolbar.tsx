import { ChevronLeftIcon, ChevronRightIcon, SearchIcon, ShuffleIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
	COLLECTION_ICONS,
	type CollectionFilter,
	collectionLabel,
} from "@/features/roster/collection-meta";

export interface CompanionToolbarProps {
	collections: readonly CollectionFilter[];
	activeCollection: CollectionFilter;
	counts: ReadonlyMap<CollectionFilter, number>;
	matchCount: number;
	collectionTotal: number;
	searchQuery: string;
	onSelectCollection: (collection: CollectionFilter) => void;
	onSearchChange: (value: string) => void;
	onShuffle: () => void;
	onStep: (delta: -1 | 1) => void;
	canStep: boolean;
}

export function CompanionToolbar({
	collections,
	activeCollection,
	counts,
	matchCount,
	collectionTotal,
	searchQuery,
	onSelectCollection,
	onSearchChange,
	onShuffle,
	onStep,
	canStep,
}: CompanionToolbarProps) {
	const ActiveIcon = COLLECTION_ICONS[activeCollection];
	const countReadout =
		searchQuery.trim().length > 0 ? `${matchCount} / ${collectionTotal}` : `${matchCount}`;

	return (
		<div className="flex flex-wrap items-center gap-2 border-b border-border/80 bg-card/60 px-2.5 py-2 sm:flex-nowrap sm:px-3">
			<div className="flex min-w-0 flex-1 items-center gap-1.5">
				<div className="shrink-0 md:hidden">
					<Select
						name="rosterCollection"
						value={activeCollection}
						onValueChange={(value) => onSelectCollection(value as CollectionFilter)}
					>
						<SelectTrigger
							id="roster-collection-select"
							size="sm"
							aria-label="Filter by collection"
							className="h-9 w-28 bg-background px-2.5 text-xs font-medium sm:w-34"
						>
							<span className="flex min-w-0 items-center gap-1.5">
								<ActiveIcon className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
								<SelectValue>{collectionLabel(activeCollection)}</SelectValue>
							</span>
						</SelectTrigger>
						<SelectContent>
							{collections.map((filter) => {
								const Icon = COLLECTION_ICONS[filter];
								const count = counts.get(filter) ?? 0;
								return (
									<SelectItem key={filter} value={filter}>
										<span className="flex w-full items-center justify-between gap-3">
											<span className="flex items-center gap-2">
												<Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
												<span>{collectionLabel(filter)}</span>
											</span>
											<span
												aria-hidden="true"
												className="font-mono text-[11px] text-muted-foreground tabular-nums"
											>
												{count}
											</span>
										</span>
									</SelectItem>
								);
							})}
						</SelectContent>
					</Select>
				</div>

				<div className="relative min-w-0 flex-1">
					<label htmlFor="companion-search" className="sr-only">
						Search companions
					</label>
					<SearchIcon
						aria-hidden="true"
						className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
					/>
					<Input
						id="companion-search"
						name="companionSearch"
						type="text"
						role="searchbox"
						inputMode="search"
						enterKeyHint="search"
						autoComplete="off"
						spellCheck={false}
						value={searchQuery}
						onChange={(event) => onSearchChange(event.target.value)}
						placeholder="Search by name, trait, or signature…"
						className="h-9 bg-background pr-8 pl-8 text-sm"
					/>
					{searchQuery ? (
						<Button
							type="button"
							variant="ghost"
							size="icon-xs"
							aria-label="Clear search"
							onClick={() => onSearchChange("")}
							className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
						>
							<XIcon aria-hidden="true" />
						</Button>
					) : null}
				</div>
			</div>

			<div className="flex w-full shrink-0 items-center justify-between gap-2 sm:w-auto sm:justify-end">
				<span
					aria-live="polite"
					data-slot="roster-match-count"
					className="min-w-12 font-mono text-xs text-muted-foreground tabular-nums sm:text-right"
				>
					{countReadout}
				</span>

				<div className="inline-flex shrink-0 items-center rounded-lg border border-border bg-background p-0.5">
					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								id="roster-shuffle"
								type="button"
								variant="ghost"
								size="icon"
								aria-label="Surprise me with a random companion"
								onClick={onShuffle}
								className="size-7.5 rounded-md"
							>
								<ShuffleIcon className="size-3.5" aria-hidden="true" />
							</Button>
						</TooltipTrigger>
						<TooltipContent side="bottom">Surprise me</TooltipContent>
					</Tooltip>

					<span aria-hidden="true" className="mx-0.5 h-4 w-px bg-border/80" />

					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								id="roster-prev"
								type="button"
								variant="ghost"
								size="icon"
								disabled={!canStep}
								aria-label="Previous companion in list"
								onClick={() => onStep(-1)}
								className="size-7.5 rounded-md"
							>
								<ChevronLeftIcon className="size-3.5" aria-hidden="true" />
							</Button>
						</TooltipTrigger>
						<TooltipContent side="bottom">Previous</TooltipContent>
					</Tooltip>

					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								id="roster-next"
								type="button"
								variant="ghost"
								size="icon"
								disabled={!canStep}
								aria-label="Next companion in list"
								onClick={() => onStep(1)}
								className="size-7.5 rounded-md"
							>
								<ChevronRightIcon className="size-3.5" aria-hidden="true" />
							</Button>
						</TooltipTrigger>
						<TooltipContent side="bottom">Next</TooltipContent>
					</Tooltip>
				</div>
			</div>
		</div>
	);
}
