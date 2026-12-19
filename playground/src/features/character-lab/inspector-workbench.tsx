import {
	CheckIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
	CopyIcon,
	FootprintsIcon,
	MoonStarIcon,
	RotateCcwIcon,
	SparklesIcon,
} from "lucide-react";
import { useCallback, useRef } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { findBot, getCharacterById, getExpansionDescription, useRosterVersion } from "@/lib/bot";
import { collectionMetaFor } from "@/lib/collections";
import { defaults } from "@/lib/export";
import { cn } from "@/lib/utils";
import type { Character, FooterSurface } from "@/types/playground";
import { descriptions } from "./descriptions";
import { ExpressionStrip, LoupePanel } from "./loupe-panel";
import { FooterSample, type Mode, SpriteCanvas } from "./sprite";

const SURFACES: readonly FooterSurface[] = ["light", "dark"];
const REFERENCE_IDS = ["twig", "kernel", "echo", "byte", "orbit"] as const;

function importLinesFor(character: Character): {
	readonly pack: string;
	readonly single: string | null;
} {
	const meta = collectionMetaFor(character.collection);
	if (meta.kind === "core") {
		return {
			pack: `import NomiBot from "nomibot";`,
			single: null,
		};
	}
	if (meta.kind === "expansion") {
		return {
			pack: `import "${meta.subpath}";`,
			single: `import NomiBot, { ${character.exportName} } from "${meta.npmName}/react";`,
		};
	}
	return {
		pack: `import "${meta.subpath}";`,
		single: `import { ${character.exportName} } from "nomibot/bots";`,
	};
}

interface InspectorWorkbenchProps {
	companions: readonly Character[];
	selected: Character;
	mode: Mode;
	onSelect: (character: Character) => void;
	onStep: (delta: -1 | 1) => void;
}

export function InspectorWorkbench({
	companions,
	selected,
	mode,
	onSelect,
	onStep,
}: InspectorWorkbenchProps) {
	const footerNodesRef = useRef<Partial<Record<FooterSurface, HTMLElement | null>>>({});
	const packCopy = useCopyToClipboard();
	const singleCopy = useCopyToClipboard();

	useRosterVersion();
	const selectedIndex = companions.findIndex((item) => item.id === selected.id);
	const meta = collectionMetaFor(selected.collection);
	const imports = importLinesFor(selected);
	const details =
		descriptions[selected.name] ??
		getExpansionDescription(selected.id) ??
		`${selected.signature} — ${selected.trait.toLowerCase()}.`;
	const live = mode === "auto" || mode === "signature";

	const runFooterAction = useCallback((action: "tour" | "lean" | "reset") => {
		for (const surface of SURFACES) {
			const footer = footerNodesRef.current[surface];
			if (!footer) continue;
			const bot = findBot(footer);
			if (!bot) continue;
			if (action === "reset") {
				bot.resetTrust();
			} else {
				bot.greet(action);
			}
		}
	}, []);

	const scaleCast: readonly Character[] = [
		selected,
		...REFERENCE_IDS.filter((id) => id !== selected.id).map((id) => getCharacterById(id)),
	];

	return (
		<div className="grid items-start gap-3 lg:grid-cols-[17rem_minmax(0,1fr)]">
			<aside
				aria-label="Companion list"
				className="flex flex-col overflow-hidden rounded-2xl border border-border bg-card"
			>
				<div className="flex items-center justify-between gap-2 border-b border-border px-3 py-2.5">
					<span className="font-mono text-xs font-semibold text-muted-foreground tabular-nums">
						{companions.length > 0
							? `${String(Math.max(0, selectedIndex) + 1).padStart(2, "0")} / ${String(companions.length).padStart(2, "0")}`
							: "00 / 00"}
					</span>
					<div className="inline-flex items-center gap-1">
						<Button
							type="button"
							variant="outline"
							size="icon-xs"
							aria-label="Previous companion"
							disabled={companions.length <= 1}
							onClick={() => onStep(-1)}
						>
							<ChevronLeftIcon className="size-3.5" aria-hidden="true" />
						</Button>
						<Button
							type="button"
							variant="outline"
							size="icon-xs"
							aria-label="Next companion"
							disabled={companions.length <= 1}
							onClick={() => onStep(1)}
						>
							<ChevronRightIcon className="size-3.5" aria-hidden="true" />
						</Button>
					</div>
				</div>

				<ul className="max-h-64 divide-y divide-border/60 overflow-y-auto p-1.5 lg:max-h-208">
					{companions.map((item) => {
						const active = item.id === selected.id;
						return (
							<li key={item.id}>
								<button
									type="button"
									aria-pressed={active}
									onClick={() => onSelect(item)}
									className={cn(
										"flex w-full items-center gap-2.5 rounded-xl border px-2 py-1.5 text-left transition-[color,background-color,border-color] duration-150 ease-out focus-visible:outline-2 focus-visible:outline-ring",
										active
											? "border-primary/40 bg-primary/10 text-foreground"
											: "border-transparent hover:bg-muted/70",
									)}
								>
									<SpriteCanvas id={item.id} name={item.name} size="sm" />
									<span className="min-w-0 flex-1">
										<span className="block truncate text-sm leading-tight font-semibold">
											{item.name}
										</span>
										<span className="block truncate text-xs text-muted-foreground">
											{item.trait}
										</span>
									</span>
								</button>
							</li>
						);
					})}
				</ul>
			</aside>

			<div className="min-w-0 space-y-3">
				<section
					aria-labelledby="inspector-bot-heading"
					className="rounded-2xl border border-border bg-card p-3"
				>
					<div className="flex flex-wrap items-start justify-between gap-2.5">
						<div className="min-w-0 space-y-0.5">
							<div className="flex flex-wrap items-center gap-2">
								<h2
									id="inspector-bot-heading"
									className="text-xl leading-tight font-extrabold tracking-tight"
								>
									{selected.name}
								</h2>
								<Badge variant="secondary" className="font-mono text-[11px]">
									{selected.id}
								</Badge>
								<Badge variant="outline" className="text-xs">
									{meta.name}
								</Badge>
								{meta.kind === "expansion" ? (
									<Badge variant="secondary" className="font-mono text-[11px]">
										{meta.npmName}@{meta.packageVersion}
									</Badge>
								) : null}
								<span className="text-xs font-medium text-muted-foreground">
									{`${selected.personality} · ${selected.trait}`}
								</span>
							</div>
							<p className="text-xs text-muted-foreground sm:text-sm">
								<span className="inline-flex items-center gap-1 font-semibold text-foreground">
									<SparklesIcon className="size-3.5 text-primary" aria-hidden="true" />
									{`${selected.signature}.`}
								</span>{" "}
								{details}
							</p>
						</div>

						<div className="flex flex-col gap-1.5 sm:items-end">
							<div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1">
								<code className="font-mono text-xs text-foreground">{imports.pack}</code>
								<Button
									type="button"
									variant="ghost"
									size="icon-xs"
									aria-label={`Copy ${imports.pack}`}
									onClick={() => void packCopy.copy(imports.pack)}
								>
									{packCopy.copied ? (
										<CheckIcon className="size-3 text-primary" aria-hidden="true" />
									) : (
										<CopyIcon className="size-3" aria-hidden="true" />
									)}
								</Button>
							</div>
							{imports.single && (
								<div className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-2.5 py-1">
									<code className="font-mono text-xs text-muted-foreground">{imports.single}</code>
									<Button
										type="button"
										variant="ghost"
										size="icon-xs"
										aria-label={`Copy ${imports.single}`}
										onClick={() => void singleCopy.copy(imports.single!)}
									>
										{singleCopy.copied ? (
											<CheckIcon className="size-3 text-primary" aria-hidden="true" />
										) : (
											<CopyIcon className="size-3" aria-hidden="true" />
										)}
									</Button>
								</div>
							)}
						</div>
					</div>
				</section>

				<LoupePanel key={selected.id} character={selected} />

				<section
					aria-labelledby="sandbox-heading"
					className="space-y-2 rounded-2xl border border-border bg-card p-3"
				>
					<div className="flex flex-wrap items-center justify-between gap-2">
						<div className="flex flex-wrap items-baseline gap-x-2">
							<h2 id="sandbox-heading" className="text-sm font-bold tracking-tight">
								Live Interactive Footer Sandboxes
							</h2>
							<p className="text-xs text-muted-foreground">
								Tap, drag/toss, press P to pet, or run routines.
							</p>
						</div>
						<div className="flex flex-wrap items-center gap-1.5">
							<Button
								type="button"
								variant="outline"
								size="xs"
								disabled={!live}
								onClick={() => runFooterAction("tour")}
							>
								<FootprintsIcon className="size-3" aria-hidden="true" />
								Full tour
							</Button>
							<Button
								type="button"
								variant="outline"
								size="xs"
								disabled={!live}
								onClick={() => runFooterAction("lean")}
							>
								<MoonStarIcon className="size-3" aria-hidden="true" />
								Lean &amp; nap
							</Button>
							<Button
								type="button"
								variant="ghost"
								size="xs"
								disabled={!live}
								onClick={() => runFooterAction("reset")}
							>
								<RotateCcwIcon className="size-3" aria-hidden="true" />
								Reset trust
							</Button>
						</div>
					</div>
					<div className="grid gap-3 sm:grid-cols-2">
						{SURFACES.map((surface) => (
							<FooterSample
								key={surface}
								surface={surface}
								name={selected.name}
								mode={mode}
								footerRef={(node) => {
									footerNodesRef.current[surface] = node;
								}}
							/>
						))}
					</div>
				</section>

				<ExpressionStrip character={selected} />

				<section
					aria-labelledby="scale-heading"
					className="space-y-3 rounded-2xl border border-border bg-card p-3 sm:p-4"
				>
					<h2 id="scale-heading" className="text-sm font-bold tracking-tight">
						1× Scale Comparison Beside Core Cast
					</h2>
					<div className="grid gap-3 sm:grid-cols-2">
						{SURFACES.map((surface) => (
							<ul
								key={surface}
								style={defaults[surface]}
								className="flex flex-wrap items-end justify-evenly gap-2 rounded-xl border border-border px-2 py-3"
							>
								{scaleCast.map((bot) => (
									<li key={bot.id} className="flex flex-col items-center gap-1 text-center">
										<SpriteCanvas id={bot.id} name={bot.name} size="md" />
										<span
											className={cn(
												"text-xs",
												bot.id === selected.id
													? "font-bold underline underline-offset-2"
													: "font-medium",
											)}
										>
											{bot.name}
										</span>
									</li>
								))}
							</ul>
						))}
					</div>
				</section>
			</div>
		</div>
	);
}
