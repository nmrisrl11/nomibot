import {
	type KeyboardEvent,
	startTransition,
	useCallback,
	useDeferredValue,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";
import { SearchXIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { type CollectionFilter } from "@/features/roster/collection-meta";
import { CollectionRail } from "@/features/roster/collection-rail";
import { CompanionInspector } from "@/features/roster/companion-inspector";
import { CompanionTile } from "@/features/roster/companion-tile";
import { CompanionToolbar } from "@/features/roster/companion-toolbar";
import { trackCharacterSelect } from "@/lib/analytics";
import { ensureCharacterLoaded, loadCollection, roster } from "@/lib/bot";
import { COLLECTIONS, collectionFor, type CompanionCollection } from "@/lib/collections";
import { cn } from "@/lib/utils";
import type { Character, NomiBotCharacter } from "@/types/playground";

const FILTER_COLLECTIONS: readonly CollectionFilter[] = ["all", ...COLLECTIONS];
const INITIAL_VISIBLE_TILES = 20;
const TILE_REVEAL_STEP = 16;
const INITIAL_REVEAL_DELAY_MS = 220;
const BATCH_REVEAL_DELAY_MS = 24;

export interface CompanionRosterProps {
	characters?: readonly Character[];
	selectedId: NomiBotCharacter;
	onSelect: (character: Character) => void;
	className?: string;
}

function matchesSearch(
	character: Character,
	collection: CompanionCollection,
	query: string,
): boolean {
	if (!query) return true;
	const haystack =
		`${character.name} ${character.personality} ${character.signature} ${character.trait} ${collection}`.toLowerCase();
	return haystack.includes(query);
}

export function CompanionRoster({
	characters = roster,
	selectedId,
	onSelect,
	className,
}: CompanionRosterProps) {
	const [activeCollection, setActiveCollection] = useState<CollectionFilter>("all");
	const [searchQuery, setSearchQuery] = useState("");
	const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE_TILES);
	const deferredQuery = useDeferredValue(searchQuery.trim().toLowerCase());
	const gridRef = useRef<HTMLDivElement>(null);
	const trayRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (visibleCount >= characters.length) return;
		let timeoutId = 0;
		let idleId = 0;
		const delay =
			visibleCount === INITIAL_VISIBLE_TILES ? INITIAL_REVEAL_DELAY_MS : BATCH_REVEAL_DELAY_MS;

		const revealNextBatch = () => {
			startTransition(() => {
				setVisibleCount((current) => Math.min(characters.length, current + TILE_REVEAL_STEP));
			});
		};

		timeoutId = window.setTimeout(() => {
			timeoutId = 0;
			if (typeof window.requestIdleCallback === "function") {
				idleId = window.requestIdleCallback(
					() => {
						idleId = 0;
						revealNextBatch();
					},
					{ timeout: 150 },
				);
			} else {
				revealNextBatch();
			}
		}, delay);

		return () => {
			if (timeoutId) {
				window.clearTimeout(timeoutId);
			}
			if (idleId && typeof window.cancelIdleCallback === "function") {
				window.cancelIdleCallback(idleId);
			}
		};
	}, [visibleCount, characters.length]);

	const collectionCounts = useMemo(() => {
		const counts = new Map<CollectionFilter, number>([["all", characters.length]]);
		for (const name of COLLECTIONS) {
			counts.set(name, 0);
		}
		for (const character of characters) {
			const collection = collectionFor(character.id);
			counts.set(collection, (counts.get(collection) ?? 0) + 1);
		}
		return counts;
	}, [characters]);

	const activeCharacter = useMemo(
		() => characters.find((character) => character.id === selectedId) ?? characters[0],
		[characters, selectedId],
	);

	const filteredCharacters = useMemo(
		() =>
			characters.filter((character) => {
				const collection = collectionFor(character.id);
				if (activeCollection !== "all" && collection !== activeCollection) {
					return false;
				}
				return matchesSearch(character, collection, deferredQuery);
			}),
		[activeCollection, characters, deferredQuery],
	);

	const hasMatchesInAll = useMemo(() => {
		if (filteredCharacters.length > 0 || activeCollection === "all" || !deferredQuery) {
			return false;
		}
		return characters.some((character) =>
			matchesSearch(character, collectionFor(character.id), deferredQuery),
		);
	}, [activeCollection, characters, deferredQuery, filteredCharacters.length]);

	const handleSelectCollection = useCallback((next: CollectionFilter) => {
		setActiveCollection(next);
		if (next !== "all") {
			void loadCollection(next);
		}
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

	const collectionTotal = collectionCounts.get(activeCollection) ?? characters.length;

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
					Pick any companion to preview live in the meadow and footer studio.
				</p>
			</div>

			<div className="overflow-hidden rounded-2xl border border-border bg-card">
				<div className="flex min-w-0 flex-col md:flex-row">
					<CollectionRail
						collections={FILTER_COLLECTIONS}
						activeCollection={activeCollection}
						counts={collectionCounts}
						onSelectCollection={handleSelectCollection}
					/>

					<div className="flex min-w-0 flex-1 flex-col">
						<CompanionToolbar
							collections={FILTER_COLLECTIONS}
							activeCollection={activeCollection}
							counts={collectionCounts}
							matchCount={filteredCharacters.length}
							collectionTotal={collectionTotal}
							searchQuery={searchQuery}
							onSelectCollection={handleSelectCollection}
							onSearchChange={setSearchQuery}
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
										collection={collectionFor(character.id)}
										selected={character.id === selectedId}
										onSelect={handleSelect}
									/>
								))}
							</div>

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
											{activeCollection !== "all" ? ` in ${activeCollection}` : ""}.
										</p>
										<p className="text-xs text-muted-foreground">
											Try searching by name, mood trait, or signature move.
										</p>
									</div>
									<div className="flex flex-wrap items-center justify-center gap-2">
										{hasMatchesInAll ? (
											<Button
												type="button"
												variant="secondary"
												size="sm"
												onClick={() => handleSelectCollection("all")}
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
												handleSelectCollection("all");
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
						onSelectCollection={handleSelectCollection}
					/>
				) : null}
			</div>
		</section>
	);
}
