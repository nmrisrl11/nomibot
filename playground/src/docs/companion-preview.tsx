import { createElement, useEffect, useState } from "react";
import { TerminalWindowDots } from "@/components/brand/pixel-accents";

export type PreviewPack = "cafe" | "frameworks" | "languages";

export interface CompanionPreviewProps {
	readonly character?: string;
	readonly pack?: PreviewPack;
	readonly credit?: string;
	readonly caption?: string;
	readonly surface?: "auto" | "light" | "dark";
	readonly showPause?: boolean;
}

let coreLoadedPromise: Promise<void> | null = null;
let coreReady = false;
const loadedPacks = new Map<PreviewPack, Promise<void>>();
const readyPacks = new Set<PreviewPack>();

function isRuntimeReady(pack?: PreviewPack): boolean {
	if (!coreReady) return false;
	return pack ? readyPacks.has(pack) : true;
}

function loadPackModule(pack: PreviewPack): Promise<unknown> {
	if (pack === "cafe") return import("../../../src/collections/packs/cafe.js");
	if (pack === "frameworks") return import("../../../src/collections/packs/frameworks.js");
	return import("../../../src/collections/packs/languages.js");
}

function loadPreviewRuntime(pack?: PreviewPack): Promise<void> {
	if (isRuntimeReady(pack)) return Promise.resolve();

	if (!coreLoadedPromise) {
		coreLoadedPromise = import("../../../src/element.js")
			.then(() => {
				coreReady = true;
			})
			.catch((error: unknown) => {
				coreLoadedPromise = null;
				throw error;
			});
	}

	const tasks: Promise<void>[] = [coreLoadedPromise];

	if (pack && !readyPacks.has(pack)) {
		let packPromise = loadedPacks.get(pack);
		if (!packPromise) {
			packPromise = loadPackModule(pack)
				.then(() => {
					readyPacks.add(pack);
				})
				.catch((error: unknown) => {
					loadedPacks.delete(pack);
					throw error;
				});
			loadedPacks.set(pack, packPromise);
		}
		tasks.push(packPromise);
	}

	return Promise.all(tasks).then(() => undefined);
}

function formatCharacterLabel(id: string): string {
	const cleaned = id.trim();
	if (!cleaned) return "Twig";
	return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

type AsyncLoadResult = {
	readonly pack: PreviewPack | undefined;
	readonly status: "ready" | "error";
};

export function CompanionPreview({
	character = "twig",
	pack,
	credit = "Created by Nomer",
	caption,
	surface = "auto",
	showPause = false,
}: CompanionPreviewProps) {
	const [asyncResult, setAsyncResult] = useState<AsyncLoadResult | null>(null);

	useEffect(() => {
		if (isRuntimeReady(pack)) return;
		let active = true;
		void loadPreviewRuntime(pack)
			.then(() => {
				if (active) setAsyncResult({ pack, status: "ready" });
			})
			.catch(() => {
				if (active) setAsyncResult({ pack, status: "error" });
			});
		return () => {
			active = false;
		};
	}, [pack]);

	const status: "loading" | "ready" | "error" = isRuntimeReady(pack)
		? "ready"
		: asyncResult !== null && asyncResult.pack === pack
			? asyncResult.status
			: "loading";

	const stageSurfaceClass =
		surface === "dark"
			? "docs-preview-stage--dark bg-[#181a28] text-[#fff3d9]"
			: surface === "light"
				? "docs-preview-stage--light bg-[#fffdf8] text-[#202034]"
				: "docs-preview-stage--auto bg-fd-background text-fd-foreground";

	const footerAttrs: Record<string, string | undefined> = {
		character,
		credit,
		class: "docs-preview-bot block w-full",
		...(showPause ? { "pause-control": "" } : {}),
	};

	const surfaceLabel =
		surface === "dark"
			? "Dark footer"
			: surface === "light"
				? "Light footer"
				: "Interactive footer";

	return (
		<figure
			data-docs-preview=""
			className="not-prose border-fd-border bg-fd-card my-6 overflow-visible rounded-2xl border"
		>
			<div className="border-fd-border/80 bg-fd-card flex items-center justify-between gap-3 rounded-t-[calc(1rem-1px)] border-b px-4 py-2.5">
				<div className="flex min-w-0 items-center gap-2.5">
					<TerminalWindowDots />
					<span className="text-fd-foreground truncate font-mono text-xs font-medium">
						{formatCharacterLabel(character)}
					</span>
					<span className="border-fd-border bg-fd-muted text-fd-muted-foreground hidden rounded-md border px-1.5 py-0.5 font-mono text-[11px] sm:inline-block">
						{surfaceLabel}
					</span>
				</div>
				<span className="text-fd-muted-foreground hidden shrink-0 text-xs sm:inline">
					Rub, drag, or click the credit
				</span>
			</div>

			<div
				className={`docs-preview-stage relative flex min-h-42 w-full items-end justify-center overflow-visible px-4 pt-6 pb-4 sm:px-8 ${
					caption ? "" : "rounded-b-[calc(1rem-1px)]"
				} ${stageSurfaceClass}`}
			>
				{status === "ready" ? (
					createElement("nomi-footer", footerAttrs)
				) : status === "error" ? (
					<p className="text-fd-muted-foreground my-auto font-mono text-xs">
						Live preview unavailable offline.
					</p>
				) : (
					<div
						className="text-fd-muted-foreground my-auto flex items-center gap-2 font-mono text-xs"
						aria-live="polite"
					>
						<span>Loading {formatCharacterLabel(character)}…</span>
					</div>
				)}
			</div>

			{caption ? (
				<figcaption className="border-fd-border/80 bg-fd-muted/40 text-fd-muted-foreground rounded-b-[calc(1rem-1px)] border-t px-4 py-2.5 text-xs leading-relaxed">
					{caption}
				</figcaption>
			) : null}
		</figure>
	);
}
