import { ArrowLeftIcon, LayoutGridIcon, MicroscopeIcon, SearchIcon, XIcon } from "lucide-react";
import { useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import { NomiBotMark } from "@/components/brand/nomibot-mark";
import { SkipLink } from "@/components/layout";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useTheme } from "@/hooks/use-theme";
import { ensureCharacterLoaded, loadAllCollections, loadCollection, roster } from "@/lib/bot";
import {
	ADDITIONS,
	COLLECTIONS,
	type CompanionCollection,
	collectionFor,
	THEME_COLLECTIONS,
} from "@/lib/collections";
import type { Character, NomiBotCharacter } from "@/types/playground";
import { CollectionSheet } from "./collection-sheet";
import { descriptions } from "./descriptions";
import { InspectorWorkbench } from "./inspector-workbench";
import type { Mode } from "./sprite";

type WaveFilter = "latest" | "themed" | "core" | "all";
type LabView = "inspector" | "sheet";
type CollectionFilter = "all" | CompanionCollection;

const MODES: readonly Mode[] = ["auto", "signature", "neutral", "happy"];
const LATEST_IDS = new Set<NomiBotCharacter>(Object.values(ADDITIONS).flat());
const LATEST_COLLECTIONS: readonly CompanionCollection[] = THEME_COLLECTIONS.filter(
	(name) => ADDITIONS[name].length > 0,
);

const WAVE_OPTIONS: readonly { readonly value: WaveFilter; readonly label: string }[] = [
	{ value: "latest", label: "Latest wave" },
	{ value: "themed", label: "All themed" },
	{ value: "core", label: "Core" },
	{ value: "all", label: "All" },
];

function collectionsForWave(wave: WaveFilter): readonly CompanionCollection[] {
	if (wave === "latest") return LATEST_COLLECTIONS;
	if (wave === "themed") return THEME_COLLECTIONS;
	if (wave === "core") return ["Core"];
	return COLLECTIONS;
}

function matchesWave(bot: Character, wave: WaveFilter): boolean {
	if (wave === "all") return true;
	if (wave === "core") return collectionFor(bot.id) === "Core";
	if (wave === "themed") return collectionFor(bot.id) !== "Core";
	return LATEST_IDS.has(bot.id);
}

export function CharacterLabPage() {
	const { isDark, toggleTheme } = useTheme();
	const [wave, setWave] = useState<WaveFilter>("latest");
	const [collection, setCollection] = useState<CollectionFilter>(LATEST_COLLECTIONS[0] ?? "Studio");
	const [query, setQuery] = useState("");
	const deferredQuery = useDeferredValue(query);
	const [view, setView] = useState<LabView>("inspector");
	const [mode, setMode] = useState<Mode>("auto");
	const [selectedId, setSelectedId] = useState<NomiBotCharacter | null>(null);

	useEffect(() => {
		const previousTitle = document.title;
		document.title = "NomiBot — Character lab";
		return () => {
			document.title = previousTitle;
		};
	}, []);

	const waveCompanions = useMemo(() => roster.filter((bot) => matchesWave(bot, wave)), [wave]);

	const availableCollections = useMemo(() => collectionsForWave(wave), [wave]);

	const collectionCounts = useMemo(() => {
		const counts = new Map<CompanionCollection, number>();
		for (const bot of waveCompanions) {
			const group = collectionFor(bot.id);
			counts.set(group, (counts.get(group) ?? 0) + 1);
		}
		return counts;
	}, [waveCompanions]);

	const activeCollection: CollectionFilter =
		collection === "all" || availableCollections.includes(collection)
			? collection
			: (availableCollections[0] ?? "all");

	const filteredCompanions = useMemo(() => {
		const trimmed = deferredQuery.trim().toLowerCase();
		return waveCompanions.filter((bot) => {
			if (activeCollection !== "all" && collectionFor(bot.id) !== activeCollection) {
				return false;
			}
			if (!trimmed) return true;
			const details = (descriptions[bot.name] ?? "").toLowerCase();
			return (
				bot.name.toLowerCase().includes(trimmed) ||
				bot.id.toLowerCase().includes(trimmed) ||
				bot.trait.toLowerCase().includes(trimmed) ||
				bot.personality.toLowerCase().includes(trimmed) ||
				bot.signature.toLowerCase().includes(trimmed) ||
				details.includes(trimmed)
			);
		});
	}, [waveCompanions, activeCollection, deferredQuery]);

	const selected: Character | null = useMemo(() => {
		if (filteredCompanions.length === 0) return null;
		if (selectedId) {
			const match = filteredCompanions.find((bot) => bot.id === selectedId);
			if (match) return match;
		}
		return filteredCompanions[0];
	}, [filteredCompanions, selectedId]);

	// Lazily load the active collection (or active wave collections when browsing "all").
	useEffect(() => {
		if (activeCollection !== "all") {
			void loadCollection(activeCollection);
			return;
		}
		if (wave === "latest") {
			for (const name of LATEST_COLLECTIONS) {
				void loadCollection(name);
			}
			return;
		}
		if (wave !== "core") {
			void loadAllCollections();
		}
	}, [activeCollection, wave]);

	useEffect(() => {
		if (selected) {
			void ensureCharacterLoaded(selected.id);
		}
	}, [selected]);

	const handleSelectWave = useCallback((nextWave: WaveFilter) => {
		setWave(nextWave);
		const groups = collectionsForWave(nextWave);
		setCollection(nextWave === "core" ? "Core" : groups.length === 1 ? groups[0] : "all");
	}, []);

	const handleSelectCharacter = useCallback((next: Character) => {
		setSelectedId(next.id);
	}, []);

	const handleInspectFromSheet = useCallback((next: Character) => {
		setSelectedId(next.id);
		setView("inspector");
	}, []);

	const handleStep = useCallback(
		(delta: -1 | 1) => {
			if (filteredCompanions.length <= 1 || !selected) return;
			const index = filteredCompanions.findIndex((item) => item.id === selected.id);
			const nextIndex =
				(Math.max(0, index) + delta + filteredCompanions.length) % filteredCompanions.length;
			setSelectedId(filteredCompanions[nextIndex].id);
		},
		[filteredCompanions, selected],
	);

	useEffect(() => {
		if (view !== "inspector") return;
		const onKeyDown = (event: KeyboardEvent) => {
			if (event.metaKey || event.ctrlKey || event.altKey) return;
			const target = event.target as HTMLElement | null;
			if (
				target &&
				(target.tagName === "INPUT" ||
					target.tagName === "TEXTAREA" ||
					target.tagName === "SELECT" ||
					target.isContentEditable)
			) {
				return;
			}
			if (event.key === "ArrowLeft") {
				event.preventDefault();
				handleStep(-1);
			} else if (event.key === "ArrowRight") {
				event.preventDefault();
				handleStep(1);
			}
		};
		window.addEventListener("keydown", onKeyDown);
		return () => window.removeEventListener("keydown", onKeyDown);
	}, [view, handleStep]);

	return (
		<TooltipProvider delayDuration={250}>
			<div className="min-h-dvh bg-background text-foreground">
				<SkipLink />

				<header className="sticky top-0 z-20 border-b border-border bg-card/95 backdrop-blur-xs">
					<div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6">
						<div className="flex min-w-0 items-center gap-2.5">
							<NomiBotMark size={26} />
							<div className="flex min-w-0 items-center gap-2">
								<h1 className="truncate text-base font-extrabold tracking-tight sm:text-lg">
									Character Lab
								</h1>
								<Badge variant="secondary" className="hidden font-mono text-[11px] sm:inline-flex">
									Dev Workbench
								</Badge>
							</div>
						</div>

						<div className="flex items-center gap-2">
							<Button variant="ghost" size="sm" asChild>
								<a href="/" title="Return to the NomiBot playground">
									<ArrowLeftIcon className="size-4" aria-hidden="true" />
									Playground
								</a>
							</Button>
							<ThemeToggle isDark={isDark} onToggle={toggleTheme} />
						</div>
					</div>
				</header>

				<main id="main-content" className="mx-auto max-w-6xl space-y-3 px-4 py-3 sm:px-6">
					<section
						aria-label="Workbench filters and controls"
						className="flex flex-col gap-2 rounded-2xl border border-border bg-card p-2.5"
					>
						<div className="flex flex-wrap items-center justify-between gap-2">
							<div
								role="group"
								aria-label="Wave filter"
								className="flex flex-wrap items-center gap-1"
							>
								{WAVE_OPTIONS.map((option) => (
									<Button
										key={option.value}
										type="button"
										size="sm"
										variant={wave === option.value ? "default" : "ghost"}
										aria-pressed={wave === option.value}
										onClick={() => handleSelectWave(option.value)}
									>
										{option.label}
									</Button>
								))}
							</div>

							<div className="flex flex-wrap items-center gap-2">
								<div
									role="group"
									aria-label="Workbench view"
									className="inline-flex items-center gap-1 rounded-xl border border-border bg-background p-0.5"
								>
									<Button
										type="button"
										size="xs"
										variant={view === "inspector" ? "default" : "ghost"}
										aria-pressed={view === "inspector"}
										onClick={() => setView("inspector")}
									>
										<MicroscopeIcon className="size-3.5" aria-hidden="true" />
										Inspector
									</Button>
									<Button
										type="button"
										size="xs"
										variant={view === "sheet" ? "default" : "ghost"}
										aria-pressed={view === "sheet"}
										onClick={() => setView("sheet")}
									>
										<LayoutGridIcon className="size-3.5" aria-hidden="true" />
										Collection Sheet
									</Button>
								</div>

								<div
									role="group"
									aria-label="Playback mode"
									className="inline-flex items-center gap-0.5 rounded-xl border border-border bg-background p-0.5"
								>
									{MODES.map((value) => (
										<Button
											key={value}
											type="button"
											size="xs"
											variant={mode === value ? "secondary" : "ghost"}
											aria-pressed={mode === value}
											onClick={() => setMode(value)}
											className="capitalize"
										>
											{value}
										</Button>
									))}
								</div>
							</div>
						</div>

						<div className="grid gap-2 sm:grid-cols-[13.5rem_minmax(0,1fr)]">
							<div className="min-w-0">
								<Label htmlFor="lab-collection-select" className="sr-only">
									Filter by collection
								</Label>
								<Select
									name="labCollection"
									value={activeCollection}
									onValueChange={(value) => setCollection(value as CollectionFilter)}
								>
									<SelectTrigger id="lab-collection-select" className="w-full">
										<SelectValue placeholder="Collection" />
									</SelectTrigger>
									<SelectContent>
										{availableCollections.length > 1 && (
											<SelectItem value="all">
												{`All in wave (${waveCompanions.length})`}
											</SelectItem>
										)}
										{availableCollections.map((name) => (
											<SelectItem key={name} value={name}>
												{`${name} (${collectionCounts.get(name) ?? 0})`}
											</SelectItem>
										))}
									</SelectContent>
								</Select>
							</div>

							<div className="relative min-w-0">
								<Label htmlFor="lab-search" className="sr-only">
									Search companions
								</Label>
								<SearchIcon
									className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
									aria-hidden="true"
								/>
								<Input
									id="lab-search"
									name="labSearch"
									type="search"
									value={query}
									onChange={(event) => setQuery(event.target.value)}
									placeholder="Search by name, trait, signature, or description…"
									className="pr-9 pl-9"
								/>
								{query && (
									<Button
										type="button"
										variant="ghost"
										size="icon-xs"
										aria-label="Clear search"
										onClick={() => setQuery("")}
										className="absolute top-1/2 right-1.5 -translate-y-1/2"
									>
										<XIcon className="size-3.5" aria-hidden="true" />
									</Button>
								)}
							</div>
						</div>
					</section>

					{filteredCompanions.length === 0 || !selected ? (
						<div className="flex flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-border bg-card px-6 py-12 text-center">
							<p className="text-sm font-semibold">No companions match your current filter.</p>
							<p className="text-xs text-muted-foreground">
								Try clearing your search or switching to All collections.
							</p>
							<Button
								type="button"
								variant="outline"
								size="sm"
								onClick={() => {
									setQuery("");
									setWave("all");
									setCollection("all");
								}}
							>
								Reset filters
							</Button>
						</div>
					) : view === "inspector" ? (
						<InspectorWorkbench
							companions={filteredCompanions}
							selected={selected}
							mode={mode}
							onSelect={handleSelectCharacter}
							onStep={handleStep}
						/>
					) : (
						<CollectionSheet
							companions={filteredCompanions}
							mode={mode}
							onInspect={handleInspectFromSheet}
						/>
					)}
				</main>
			</div>
		</TooltipProvider>
	);
}

export default CharacterLabPage;
