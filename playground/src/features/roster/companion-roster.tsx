import {
	type KeyboardEvent,
	useCallback,
	useDeferredValue,
	useMemo,
	useRef,
	useState,
} from "react";
import { SearchXIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { CompanionInspector } from "@/features/roster/companion-inspector";
import { CompanionTile } from "@/features/roster/companion-tile";
import { CompanionToolbar } from "@/features/roster/companion-toolbar";
import { trackCharacterSelect } from "@/lib/analytics";
import { roster } from "@/lib/bot";
import { COLLECTIONS, collectionFor, type CompanionCollection } from "@/lib/collections";
import { cn } from "@/lib/utils";
import type { Character, NomiBotCharacter } from "@/types/playground";

type CollectionFilter = "all" | CompanionCollection;

const FILTER_TABS: readonly CollectionFilter[] = ["all", ...COLLECTIONS];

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
	const deferredQuery = useDeferredValue(searchQuery.trim().toLowerCase());
	const gridRef = useRef<HTMLDivElement>(null);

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

	const handleSelect = useCallback(
		(character: Character) => {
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

	const rosterTray = (
		<div className="roster-tray h-74 overflow-y-auto overscroll-contain rounded-xl border border-border/80 bg-surface-subtle/50 p-2.5 sm:h-76">
			<div
				ref={gridRef}
				id="characters"
				role="group"
				aria-label="Characters"
				onKeyDown={handleGridKeyDown}
				className={cn(
					"grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7",
					filteredCharacters.length === 0 && "hidden",
				)}
			>
				{filteredCharacters.map((character) => (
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
								onClick={() => setActiveCollection("all")}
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
								setActiveCollection("all");
							}}
						>
							Clear search
						</Button>
					</div>
				</div>
			) : null}
		</div>
	);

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

			<Tabs
				value={activeCollection}
				onValueChange={(value) => setActiveCollection(value as CollectionFilter)}
				className="min-w-0 gap-2 rounded-2xl border border-border bg-card p-2"
			>
				<CompanionToolbar
					collections={FILTER_TABS}
					searchQuery={searchQuery}
					onSearchChange={setSearchQuery}
					onShuffle={handleShuffle}
					onStep={handleStep}
					canStep={
						filteredCharacters.length > 1 ||
						(filteredCharacters.length === 1 && filteredCharacters[0]?.id !== selectedId)
					}
				/>

				{FILTER_TABS.map((collection) => (
					<TabsContent
						key={collection}
						value={collection}
						forceMount
						hidden={activeCollection !== collection}
						tabIndex={-1}
						className="min-w-0 data-[state=inactive]:hidden"
					>
						{activeCollection === collection ? rosterTray : null}
					</TabsContent>
				))}

				{activeCharacter ? (
					<CompanionInspector
						character={activeCharacter}
						collection={collectionFor(activeCharacter.id)}
					/>
				) : null}
			</Tabs>
		</section>
	);
}
