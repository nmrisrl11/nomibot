import { ChevronLeftIcon, ChevronRightIcon, SearchIcon, ShuffleIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectGroup,
	SelectItem,
	SelectLabel,
	SelectSeparator,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
	COLLECTION_ICONS,
	type CollectionFilter,
	collectionLabel,
	PACKAGE_ICONS,
	type PackageFilter,
	packageLabel,
} from "@/features/roster/collection-meta";
import type { PackageMeta } from "@/lib/collections";

export interface CompanionToolbarProps {
	packages: readonly PackageMeta[];
	activePackage: PackageFilter;
	activeCollection: CollectionFilter;
	packageCounts: ReadonlyMap<PackageFilter, number>;
	counts: ReadonlyMap<CollectionFilter, number>;
	matchCount: number;
	collectionTotal: number;
	searchQuery: string;
	onSelectPackage: (pkg: PackageFilter) => void;
	onSelectCollection: (collection: CollectionFilter) => void;
	onSearchChange: (value: string) => void;
	onShuffle: () => void;
	onStep: (delta: -1 | 1) => void;
	canStep: boolean;
}

export function CompanionToolbar({
	packages,
	activePackage,
	activeCollection,
	packageCounts,
	counts,
	matchCount,
	collectionTotal,
	searchQuery,
	onSelectPackage,
	onSelectCollection,
	onSearchChange,
	onShuffle,
	onStep,
	canStep,
}: CompanionToolbarProps) {
	const ActivePackageIcon = PACKAGE_ICONS[activePackage];
	const ActiveCollectionIcon = COLLECTION_ICONS[activeCollection];
	const countReadout =
		searchQuery.trim().length > 0 ? `${matchCount} / ${collectionTotal}` : `${matchCount}`;

	const visiblePackages =
		activePackage === "all" ? packages : packages.filter((pkg) => pkg.slug === activePackage);

	return (
		<div className="flex flex-wrap items-center gap-2 border-b border-border/80 bg-card/60 px-2.5 py-2 sm:px-3">
			<div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5 sm:flex-nowrap">
				<div className="shrink-0">
					<Select
						name="rosterPackage"
						value={activePackage}
						onValueChange={(value) => onSelectPackage(value as PackageFilter)}
					>
						<SelectTrigger
							id="roster-package-select"
							size="sm"
							aria-label="Filter by package"
							className="h-9 w-34 bg-background px-2.5 text-xs font-medium sm:w-40"
						>
							<span className="flex min-w-0 items-center gap-1.5">
								<ActivePackageIcon className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
								<SelectValue>{packageLabel(activePackage)}</SelectValue>
							</span>
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">
								<span className="flex w-full items-center justify-between gap-3">
									<span>All packages</span>
									<span
										aria-hidden="true"
										className="font-mono text-[11px] text-muted-foreground tabular-nums"
									>
										{packageCounts.get("all") ?? 0}
									</span>
								</span>
							</SelectItem>
							<SelectSeparator />
							{packages.map((pkg) => {
								const Icon = PACKAGE_ICONS[pkg.slug];
								const count = packageCounts.get(pkg.slug) ?? 0;
								return (
									<SelectItem key={pkg.slug} value={pkg.slug}>
										<span className="flex w-full items-center justify-between gap-3">
											<span className="flex items-center gap-2">
												<Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
												<span>{pkg.label}</span>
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
								<ActiveCollectionIcon
									className="size-3.5 shrink-0 text-primary"
									aria-hidden="true"
								/>
								<SelectValue>{collectionLabel(activeCollection)}</SelectValue>
							</span>
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="all">
								<span className="flex w-full items-center justify-between gap-3">
									<span>All</span>
									<span
										aria-hidden="true"
										className="font-mono text-[11px] text-muted-foreground tabular-nums"
									>
										{packageCounts.get(activePackage) ?? 0}
									</span>
								</span>
							</SelectItem>
							{visiblePackages.map((pkg) => (
								<SelectGroup key={pkg.slug}>
									<SelectSeparator />
									<SelectLabel>{pkg.kind === "base" ? "Base · nomibot" : pkg.label}</SelectLabel>
									{pkg.collections.map((collection) => {
										const Icon = COLLECTION_ICONS[collection];
										const count = counts.get(collection) ?? 0;
										return (
											<SelectItem key={collection} value={collection}>
												<span className="flex w-full items-center justify-between gap-3">
													<span className="flex items-center gap-2">
														<Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
														<span>{collectionLabel(collection)}</span>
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
								</SelectGroup>
							))}
						</SelectContent>
					</Select>
				</div>

				<div className="relative min-w-36 flex-1">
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
						placeholder="Search name, inspiration, or move…"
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
