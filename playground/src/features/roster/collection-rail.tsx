import { type KeyboardEvent, useCallback, useRef } from "react";
import {
	COLLECTION_ICONS,
	type CollectionFilter,
	collectionLabel,
	type PackageFilter,
} from "@/features/roster/collection-meta";
import { loadCollection } from "@/lib/bot";
import type { PackageMeta } from "@/lib/collections";
import { cn } from "@/lib/utils";

export interface CollectionRailProps {
	packages: readonly PackageMeta[];
	activePackage: PackageFilter;
	activeCollection: CollectionFilter;
	allCount: number;
	counts: ReadonlyMap<CollectionFilter, number>;
	onSelectCollection: (collection: CollectionFilter) => void;
}

export function CollectionRail({
	packages,
	activePackage,
	activeCollection,
	allCount,
	counts,
	onSelectCollection,
}: CollectionRailProps) {
	const listRef = useRef<HTMLDivElement>(null);

	const handlePrefetch = useCallback((filter: CollectionFilter) => {
		if (filter !== "all") {
			void loadCollection(filter);
		}
	}, []);

	const handleKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
		const container = listRef.current;
		if (!container) return;
		const buttons = Array.from(container.querySelectorAll<HTMLButtonElement>("button"));
		if (buttons.length === 0) return;
		const currentIndex = buttons.indexOf(document.activeElement as HTMLButtonElement);
		if (currentIndex === -1) return;

		let nextIndex = -1;
		switch (event.key) {
			case "ArrowDown":
				nextIndex = (currentIndex + 1) % buttons.length;
				break;
			case "ArrowUp":
				nextIndex = (currentIndex - 1 + buttons.length) % buttons.length;
				break;
			case "Home":
				nextIndex = 0;
				break;
			case "End":
				nextIndex = buttons.length - 1;
				break;
			default:
				return;
		}

		event.preventDefault();
		const target = buttons[nextIndex];
		if (target) {
			target.focus();
			target.scrollIntoView({ block: "nearest" });
		}
	}, []);

	const visiblePackages =
		activePackage === "all" ? packages : packages.filter((pkg) => pkg.slug === activePackage);

	const AllIcon = COLLECTION_ICONS.all;
	const allActive = activeCollection === "all";

	return (
		<aside className="hidden h-95.5 w-48 shrink-0 flex-col border-r border-border/80 bg-surface-subtle/35 p-2 sm:h-99.5 md:flex lg:w-52">
			<nav aria-label="Collections" className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
				<div ref={listRef} onKeyDown={handleKeyDown} className="space-y-0.5">
					<button
						type="button"
						aria-pressed={allActive}
						data-collection-filter="all"
						onClick={() => onSelectCollection("all")}
						className={cn(
							"flex h-7.5 w-full items-center gap-2 rounded-lg border px-2 text-left text-xs transition-[background-color,border-color,color] duration-150 ease-out focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
							allActive
								? "border-primary/40 bg-[color-mix(in_oklab,var(--primary)_10%,var(--card))] font-semibold text-foreground"
								: "border-transparent font-medium text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-card/85 [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground",
						)}
					>
						<AllIcon
							aria-hidden="true"
							className={cn(
								"size-3.5 shrink-0",
								allActive ? "text-primary" : "text-muted-foreground",
							)}
						/>
						<span className="min-w-0 flex-1 truncate">{collectionLabel("all")}</span>
						<span
							className={cn(
								"shrink-0 font-mono text-[11px] tabular-nums",
								allActive ? "text-foreground" : "text-muted-foreground",
							)}
						>
							{allCount}
						</span>
					</button>

					{visiblePackages.map((pkg) => (
						<div key={pkg.slug} className="pt-2">
							<p className="px-2 pb-1 font-mono text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
								{pkg.kind === "base" ? "Base · nomibot" : pkg.label}
							</p>
							<div className="space-y-0.5">
								{pkg.collections.map((collection) => {
									const Icon = COLLECTION_ICONS[collection];
									const active = activeCollection === collection;
									const count = counts.get(collection) ?? 0;

									return (
										<button
											key={collection}
											type="button"
											aria-pressed={active}
											data-collection-filter={collection}
											data-package-slug={pkg.slug}
											onClick={() => onSelectCollection(collection)}
											onPointerEnter={() => handlePrefetch(collection)}
											onFocus={() => handlePrefetch(collection)}
											className={cn(
												"flex h-7.5 w-full items-center gap-2 rounded-lg border px-2 text-left text-xs transition-[background-color,border-color,color] duration-150 ease-out focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
												active
													? "border-primary/40 bg-[color-mix(in_oklab,var(--primary)_10%,var(--card))] font-semibold text-foreground"
													: "border-transparent font-medium text-muted-foreground [@media(hover:hover)_and_(pointer:fine)]:hover:bg-card/85 [@media(hover:hover)_and_(pointer:fine)]:hover:text-foreground",
											)}
										>
											<Icon
												aria-hidden="true"
												className={cn(
													"size-3.5 shrink-0",
													active ? "text-primary" : "text-muted-foreground",
												)}
											/>
											<span className="min-w-0 flex-1 truncate">{collectionLabel(collection)}</span>
											<span
												className={cn(
													"shrink-0 font-mono text-[11px] tabular-nums",
													active ? "text-foreground" : "text-muted-foreground",
												)}
											>
												{count}
											</span>
										</button>
									);
								})}
							</div>
						</div>
					))}
				</div>
			</nav>
		</aside>
	);
}
