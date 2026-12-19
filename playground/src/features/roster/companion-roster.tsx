import {
	type KeyboardEvent,
	startTransition,
	useCallback,
	useDeferredValue,
	useEffect,
	useMemo,
	useRef,
	useState,
	useSyncExternalStore,
} from "react";
import { RotateCwIcon, SearchXIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type CollectionFilter, type PackageFilter } from "@/features/roster/collection-meta";
import { CollectionRail } from "@/features/roster/collection-rail";
import { CompanionInspector } from "@/features/roster/companion-inspector";
import { CompanionTile } from "@/features/roster/companion-tile";
import { CompanionToolbar } from "@/features/roster/companion-toolbar";
import { trackCharacterSelect } from "@/lib/analytics";
import {
	ensureCharacterLoaded,
	loadCollection,
	retryCollection,
	roster,
	useCollectionStatus,
} from "@/lib/bot";
import {
	COLLECTIONS,
	collectionFor,
	collectionMetaFor,
	PACKAGES,
	packageMetaFor,
	type CompanionCollection,
	type PackageSlug,
} from "@/lib/collections";
import { cn } from "@/lib/utils";
import type { Character, CompanionId } from "@/types/playground";

const SYNC_INITIAL_TILES = 15;
const INITIAL_VISIBLE_TILES = 40;
const TILE_LOAD_STEP = 60;
const DESKTOP_RAIL_QUERY = "(min-width: 768px)";

function subscribeDesktopRail(callback: () => void): () => void {
	if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
		return () => {};
	}
	const media = window.matchMedia(DESKTOP_RAIL_QUERY);
	media.addEventListener("change", callback);
	return () => media.removeEventListener("change", callback);
}

function getDesktopRailSnapshot(): boolean {
	if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
		return true;
	}
	return window.matchMedia(DESKTOP_RAIL_QUERY).matches;
}

const searchHaystackCache = new WeakMap<Character, string>();

function getSearchHaystack(character: Character): string {
	let cached = searchHaystackCache.get(character);
	if (cached === undefined) {
		const pkg = packageMetaFor(character.packageSlug);
		cached =
			`${character.id} ${character.name} ${character.personality} ${character.signature} ${character.trait} ${character.collection} ${pkg.label} ${pkg.npmName}`.toLowerCase();
		searchHaystackCache.set(character, cached);
	}
	return cached;
}

export interface CompanionRosterProps {
	characters?: readonly Character[];
	selectedId: CompanionId;
	onSelect: (character: Character) => void;
	className?: string;
}

function matchesSearch(character: Character, query: string): boolean {
	if (!query) return true;
	return getSearchHaystack(character).includes(query);
}

export function CompanionRoster({
	characters = roster,
	selectedId,
	onSelect,
	className,
}: CompanionRosterProps) {
	const [activePackage, setActivePackage] = useState<PackageFilter>("all");
	const [activeCollection, setActiveCollection] = useState<CollectionFilter>("all");
	const [searchQuery, setSearchQuery] = useState("");
	const [visibleCount, setVisibleCount] = useState(SYNC_INITIAL_TILES);
	const isDesktopRail = useSyncExternalStore(
		subscribeDesktopRail,
		getDesktopRailSnapshot,
		() => true,
	);
	const deferredQuery = useDeferredValue(searchQuery.trim().toLowerCase());
	const gridRef = useRef<HTMLDivElement>(null);
	const trayRef = useRef<HTMLDivElement>(null);
	const loadMoreRef = useRef<HTMLDivElement>(null);

	// Yield mounting the remaining initial tiles past the visible fold onto the next frame
	// to reduce synchronous initial hydration blocking time without altering tray height (0 CLS).
	useEffect(() => {
		const frameId = window.requestAnimationFrame(() => {
			startTransition(() => {
				setVisibleCount((current) =>
					current < INITIAL_VISIBLE_TILES ? INITIAL_VISIBLE_TILES : current,
				);
			});
		});
		return () => window.cancelAnimationFrame(frameId);
	}, []);

	const activeCollectionStatus = useCollectionStatus(
		activeCollection === "all" ? "Core" : activeCollection,
	);

	const { collectionCounts, packageCounts } = useMemo(() => {
		const cCounts = new Map<CollectionFilter, number>([["all", characters.length]]);
		const pCounts = new Map<PackageFilter, number>([["all", characters.length]]);
		for (const name of COLLECTIONS) {
			cCounts.set(name, 0);
		}
		for (const pkg of PACKAGES) {
			pCounts.set(pkg.slug, 0);
		}
		for (const character of characters) {
			cCounts.set(character.collection, (cCounts.get(character.collection) ?? 0) + 1);
			pCounts.set(character.packageSlug, (pCounts.get(character.packageSlug) ?? 0) + 1);
		}
		return { collectionCounts: cCounts, packageCounts: pCounts };
	}, [characters]);

	const activeCharacter = useMemo(
		() => characters.find((character) => character.id === selectedId) ?? characters[0],
		[characters, selectedId],
	);

	const filteredCharacters = useMemo(() => {
		if (activePackage === "all" && activeCollection === "all" && !deferredQuery) {
			return characters;
		}
		return characters.filter((character) => {
			if (activePackage !== "all" && character.packageSlug !== activePackage) {
				return false;
			}
			if (activeCollection !== "all" && character.collection !== activeCollection) {
				return false;
			}
			return matchesSearch(character, deferredQuery);
		});
	}, [activeCollection, activePackage, characters, deferredQuery]);

	const hasMatchesInAll = useMemo(() => {
		if (
			filteredCharacters.length > 0 ||
			(activeCollection === "all" && activePackage === "all") ||
			!deferredQuery
		) {
			return false;
		}
		return characters.some((character) => matchesSearch(character, deferredQuery));
	}, [activeCollection, activePackage, characters, deferredQuery, filteredCharacters.length]);

	const hasMoreTiles = visibleCount < filteredCharacters.length;

	const revealMoreTiles = useCallback(() => {
		startTransition(() => {
			setVisibleCount((current) => Math.min(filteredCharacters.length, current + TILE_LOAD_STEP));
		});
	}, [filteredCharacters.length]);

	useEffect(() => {
		if (!hasMoreTiles || visibleCount < INITIAL_VISIBLE_TILES) return;
		const sentinel = loadMoreRef.current;
		const root = trayRef.current;
		if (!sentinel || !root || typeof IntersectionObserver !== "function") return;
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries.some((entry) => entry.isIntersecting)) {
					revealMoreTiles();
				}
			},
			{ root, rootMargin: "200px 0px" },
		);
		observer.observe(sentinel);
		return () => observer.disconnect();
	}, [hasMoreTiles, revealMoreTiles, visibleCount]);

	const handleSelectPackage = useCallback((nextPackage: PackageFilter) => {
		setActivePackage(nextPackage);
		setActiveCollection("all");
		setVisibleCount(INITIAL_VISIBLE_TILES);
		trayRef.current?.scrollTo({ top: 0 });
	}, []);

	const handleSelectCollection = useCallback((next: CollectionFilter) => {
		setActiveCollection(next);
		if (next !== "all") {
			void loadCollection(next);
		}
		setVisibleCount(INITIAL_VISIBLE_TILES);
		trayRef.current?.scrollTo({ top: 0 });
	}, []);

	const handleJumpToCollection = useCallback((collection: CompanionCollection) => {
		const meta = collectionMetaFor(collection);
		setActivePackage((current) =>
			current === "all" || current === meta.packageSlug ? current : meta.packageSlug,
		);
		setActiveCollection(collection);
		void loadCollection(collection);
		setVisibleCount(INITIAL_VISIBLE_TILES);
		trayRef.current?.scrollTo({ top: 0 });
	}, []);

	const handleJumpToPackage = useCallback((pkg: PackageSlug) => {
		setActivePackage(pkg);
		setActiveCollection("all");
		setVisibleCount(INITIAL_VISIBLE_TILES);
		trayRef.current?.scrollTo({ top: 0 });
	}, []);

	const handleSearchChange = useCallback((value: string) => {
		setSearchQuery(value);
		setVisibleCount(INITIAL_VISIBLE_TILES);
		trayRef.current?.scrollTo({ top: 0 });
	}, []);

	const handleSelect = useCallback(
		(character: Character) => {
			void ensureCharacterLoaded(character.id);
			trackCharacterSelect(character.id);
			onSelect(character);
		},
		[onSelect],
	);

	const handleShuffle = useCallback(() => {
		const pool = filteredCharacters.length > 0 ? filteredCharacters : characters;
		if (pool.length === 0) return;
		const candidates =
			pool.length > 1 ? pool.filter((character) => character.id !== selectedId) : pool;
		const next = candidates[Math.floor(Math.random() * candidates.length)] ?? pool[0];
		if (next) {
			handleSelect(next);
		}
	}, [characters, filteredCharacters, handleSelect, selectedId]);

	const handleStep = useCallback(
		(delta: -1 | 1) => {
			if (filteredCharacters.length === 0) return;
			const currentIndex = filteredCharacters.findIndex((character) => character.id === selectedId);
			let nextIndex: number;
			if (currentIndex === -1) {
				nextIndex = delta > 0 ? 0 : filteredCharacters.length - 1;
			} else {
				nextIndex = (currentIndex + delta + filteredCharacters.length) % filteredCharacters.length;
			}
			const next = filteredCharacters[nextIndex];
			if (next) {
				handleSelect(next);
			}
		},
		[filteredCharacters, handleSelect, selectedId],
	);

	const handleGridKeyDown = useCallback((event: KeyboardEvent<HTMLDivElement>) => {
		const grid = gridRef.current;
		if (!grid) return;
		const tiles = Array.from(grid.querySelectorAll<HTMLButtonElement>("button"));
		if (tiles.length === 0) return;
		const currentIndex = tiles.indexOf(document.activeElement as HTMLButtonElement);
		if (currentIndex === -1) return;

		const columns = Math.max(
			1,
			getComputedStyle(grid)
				.gridTemplateColumns.split(" ")
				.filter((track) => track.length > 0).length,
		);

		let nextIndex = -1;
		switch (event.key) {
			case "ArrowRight":
				nextIndex = (currentIndex + 1) % tiles.length;
				break;
			case "ArrowLeft":
				nextIndex = (currentIndex - 1 + tiles.length) % tiles.length;
				break;
			case "ArrowDown":
				nextIndex = Math.min(currentIndex + columns, tiles.length - 1);
				break;
			case "ArrowUp":
				nextIndex = Math.max(currentIndex - columns, 0);
				break;
			case "Home":
				nextIndex = 0;
				break;
			case "End":
				nextIndex = tiles.length - 1;
				break;
			default:
				return;
		}

		event.preventDefault();
		const target = tiles[nextIndex];
		if (target) {
			target.focus();
			target.scrollIntoView({ block: "nearest" });
		}
	}, []);

	const visibleCharacters =
		filteredCharacters.length <= visibleCount
			? filteredCharacters
			: filteredCharacters.slice(0, visibleCount);

	const scopedTotal =
		activeCollection !== "all"
			? (collectionCounts.get(activeCollection) ?? 0)
			: (packageCounts.get(activePackage) ?? characters.length);

	return (
		<section
			id="companions"
			aria-labelledby="roster-heading"
			className={cn("mx-auto max-w-5xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-10", className)}
		>
			<div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
				<h2
					id="roster-heading"
					className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl"
				>
					Choose a companion
				</h2>
				<p className="text-xs text-muted-foreground">
					Filter by package or collection, or search by name and inspiration to preview live.
				</p>
			</div>

			<div className="overflow-hidden rounded-2xl border border-border bg-card">
				<div className="flex min-w-0 flex-col md:flex-row">
					{isDesktopRail ? (
						<CollectionRail
							packages={PACKAGES}
							activePackage={activePackage}
							activeCollection={activeCollection}
							allCount={packageCounts.get(activePackage) ?? characters.length}
							counts={collectionCounts}
							onSelectCollection={handleSelectCollection}
						/>
					) : null}

					<div className="flex min-w-0 flex-1 flex-col">
						<CompanionToolbar
							packages={PACKAGES}
							activePackage={activePackage}
							activeCollection={activeCollection}
							packageCounts={packageCounts}
							counts={collectionCounts}
							matchCount={filteredCharacters.length}
							collectionTotal={scopedTotal}
							searchQuery={searchQuery}
							onSelectPackage={handleSelectPackage}
							onSelectCollection={handleSelectCollection}
							onSearchChange={handleSearchChange}
							onShuffle={handleShuffle}
							onStep={handleStep}
							canStep={
								filteredCharacters.length > 1 ||
								(filteredCharacters.length === 1 && filteredCharacters[0]?.id !== selectedId)
							}
						/>

						<div
							ref={trayRef}
							className="roster-tray h-82 overflow-y-auto overscroll-contain bg-surface-subtle/35 p-2.5 sm:h-86 sm:p-3"
						>
							{activeCollection !== "all" && activeCollectionStatus === "error" ? (
								<div
									role="alert"
									className="mb-2.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/40 bg-card px-3 py-2 text-xs"
								>
									<span className="text-foreground">
										Couldn&apos;t load {activeCollection} artwork. Check your connection and try
										again.
									</span>
									<Button
										type="button"
										variant="outline"
										size="xs"
										onClick={() => void retryCollection(activeCollection)}
									>
										<RotateCwIcon className="size-3" aria-hidden="true" />
										Retry
									</Button>
								</div>
							) : null}

							<div
								ref={gridRef}
								id="characters"
								role="group"
								aria-label="Characters"
								onKeyDown={handleGridKeyDown}
								className={cn(
									"grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-5",
									filteredCharacters.length === 0 && "hidden",
								)}
							>
								{visibleCharacters.map((character) => (
									<CompanionTile
										key={character.id}
										character={character}
										collection={character.collection}
										selected={character.id === selectedId}
										onSelect={handleSelect}
									/>
								))}
							</div>

							{hasMoreTiles ? (
								<div ref={loadMoreRef} className="mt-3 flex justify-center pb-1">
									<Button
										type="button"
										variant="outline"
										size="sm"
										className="bg-card text-xs"
										onClick={revealMoreTiles}
									>
										Show more ({filteredCharacters.length - visibleCharacters.length} remaining)
									</Button>
								</div>
							) : null}

							{filteredCharacters.length === 0 ? (
								<div
									role="status"
									className="flex h-full flex-col items-center justify-center gap-3 px-4 text-center"
								>
									<span
										aria-hidden="true"
										className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground"
									>
										<SearchXIcon className="size-4" aria-hidden="true" />
									</span>
									<div className="space-y-1">
										<p className="text-sm font-medium text-foreground">
											No companions match &ldquo;{searchQuery.trim()}&rdquo;
											{activeCollection !== "all"
												? ` in ${activeCollection}`
												: activePackage !== "all"
													? ` in ${packageMetaFor(activePackage).label}`
													: ""}
											.
										</p>
										<p className="text-xs text-muted-foreground">
											Try searching by name, inspiration, collection, or signature move.
										</p>
									</div>
									<div className="flex flex-wrap items-center justify-center gap-2">
										{hasMatchesInAll ? (
											<Button
												type="button"
												variant="secondary"
												size="sm"
												onClick={() => {
													setActivePackage("all");
													setActiveCollection("all");
													setVisibleCount(INITIAL_VISIBLE_TILES);
												}}
											>
												Search all collections
											</Button>
										) : null}
										<Button
											type="button"
											variant="outline"
											size="sm"
											className="bg-card"
											onClick={() => {
												setSearchQuery("");
												setActivePackage("all");
												setActiveCollection("all");
												setVisibleCount(INITIAL_VISIBLE_TILES);
											}}
										>
											Clear search
										</Button>
									</div>
								</div>
							) : null}
						</div>
					</div>
				</div>

				{activeCharacter ? (
					<CompanionInspector
						character={activeCharacter}
						collection={collectionFor(activeCharacter.id)}
						onSelectCollection={handleJumpToCollection}
						onSelectPackage={handleJumpToPackage}
					/>
				) : null}
			</div>
		</section>
	);
}
