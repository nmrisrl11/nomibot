import { ArrowUpRightIcon, SparklesIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	ensureCharacterLoaded,
	getExpansionDescription,
	isCharacterLoaded,
	useRosterVersion,
} from "@/lib/bot";
import { collectionMetaFor } from "@/lib/collections";
import type { Character, FooterSurface } from "@/types/playground";
import { descriptions } from "./descriptions";
import { FooterSample, type Mode } from "./sprite";

const SURFACES: readonly FooterSurface[] = ["light", "dark"];
const INITIAL_SHEET_CARDS = 40;
const SHEET_CARD_STEP = 40;

function SheetCard({
	character,
	mode,
	onInspect,
}: {
	character: Character;
	mode: Mode;
	onInspect: (character: Character) => void;
}) {
	const cardRef = useRef<HTMLLIElement>(null);
	const [inView, setInView] = useState(() => typeof IntersectionObserver !== "function");

	useEffect(() => {
		const node = cardRef.current;
		if (!node || typeof IntersectionObserver !== "function") return;
		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries.some((entry) => entry.isIntersecting);
				setInView(visible);
				if (visible && !isCharacterLoaded(character.id)) {
					void ensureCharacterLoaded(character.id);
				}
			},
			{ rootMargin: "250px 0px" },
		);
		observer.observe(node);
		return () => observer.disconnect();
	}, [character.id]);

	useRosterVersion();
	const meta = collectionMetaFor(character.collection);
	const details =
		descriptions[character.name] ??
		getExpansionDescription(character.id) ??
		`${character.signature} — ${character.trait.toLowerCase()}.`;
	const resolvedMode: Mode = inView ? mode : mode === "happy" ? "happy" : "neutral";

	return (
		<li
			ref={cardRef}
			data-sheet-live={inView && (mode === "auto" || mode === "signature") ? "true" : "false"}
			className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-3"
		>
			<div className="flex items-start justify-between gap-2 px-1">
				<div className="min-w-0 space-y-0.5">
					<div className="flex flex-wrap items-center gap-1.5">
						<h3 className="text-base leading-tight font-bold">{character.name}</h3>
						<Badge variant="outline" className="text-[11px]">
							{meta.name}
						</Badge>
						{meta.kind === "expansion" ? (
							<Badge variant="secondary" className="font-mono text-[10px]">
								{meta.npmName}
							</Badge>
						) : null}
					</div>
					<p className="text-xs font-medium text-muted-foreground">
						{`${character.personality} · ${character.trait}`}
					</p>
				</div>
				<Button
					type="button"
					variant="ghost"
					size="xs"
					onClick={() => onInspect(character)}
					aria-label={`Inspect ${character.name}`}
				>
					Inspect
					<ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
				</Button>
			</div>

			<div className="grid gap-2 sm:grid-cols-2">
				{SURFACES.map((surface) => (
					<FooterSample key={surface} surface={surface} name={character.name} mode={resolvedMode} />
				))}
			</div>

			<p className="px-1 text-xs leading-relaxed text-muted-foreground">
				<span className="inline-flex items-center gap-1 font-semibold text-foreground">
					<SparklesIcon className="size-3 text-primary" aria-hidden="true" />
					{`${character.signature}.`}
				</span>{" "}
				{details}
			</p>
		</li>
	);
}

interface CollectionSheetProps {
	companions: readonly Character[];
	mode: Mode;
	onInspect: (character: Character) => void;
}

export function CollectionSheet({ companions, mode, onInspect }: CollectionSheetProps) {
	const [visibleCount, setVisibleCount] = useState(INITIAL_SHEET_CARDS);
	const visibleCompanions =
		companions.length <= visibleCount ? companions : companions.slice(0, visibleCount);
	const remaining = companions.length - visibleCompanions.length;

	return (
		<section aria-labelledby="sheet-heading" className="space-y-3">
			<div className="flex flex-wrap items-center justify-between gap-2">
				<h2 id="sheet-heading" className="text-sm font-bold tracking-tight">
					{`Collection Sheet (${companions.length})`}
				</h2>
				<p className="text-xs text-muted-foreground">
					Viewport-lazy footers: only visible cards run live clocks. Click any card to inspect.
				</p>
			</div>
			<ul className="grid grid-cols-1 gap-3 xl:grid-cols-2">
				{visibleCompanions.map((character) => (
					<SheetCard key={character.id} character={character} mode={mode} onInspect={onInspect} />
				))}
			</ul>
			{remaining > 0 ? (
				<div className="flex justify-center pt-2">
					<Button
						type="button"
						variant="outline"
						size="sm"
						onClick={() =>
							setVisibleCount((current) => Math.min(companions.length, current + SHEET_CARD_STEP))
						}
					>
						{`Show more (${remaining} remaining)`}
					</Button>
				</div>
			) : null}
		</section>
	);
}
