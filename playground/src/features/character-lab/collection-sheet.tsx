import { ArrowUpRightIcon, SparklesIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ensureCharacterLoaded, isCharacterLoaded } from "@/lib/bot";
import { collectionFor } from "@/lib/collections";
import type { Character, FooterSurface } from "@/types/playground";
import { descriptions } from "./descriptions";
import { FooterSample, type Mode } from "./sprite";

const SURFACES: readonly FooterSurface[] = ["light", "dark"];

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

	const collection = collectionFor(character.id);
	const details =
		descriptions[character.name] ?? `${character.signature} — ${character.trait.toLowerCase()}.`;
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
							{collection}
						</Badge>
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
				{companions.map((character) => (
					<SheetCard key={character.id} character={character} mode={mode} onInspect={onInspect} />
				))}
			</ul>
		</section>
	);
}
