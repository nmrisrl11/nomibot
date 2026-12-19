import { createElement, useEffect, useState } from "react";
import { Callout } from "fumadocs-ui/components/callout";
import { Card, Cards } from "fumadocs-ui/components/card";
import { Step, Steps } from "fumadocs-ui/components/steps";
import { Tab, Tabs } from "fumadocs-ui/components/tabs";
import defaultMdxComponents from "fumadocs-ui/mdx";

type PreviewPack = "cafe" | "frameworks" | "languages";

interface CompanionPreviewProps {
	readonly character?: string;
	readonly pack?: PreviewPack;
	readonly credit?: string;
	readonly caption?: string;
	readonly surface?: "auto" | "light" | "dark";
	readonly showPause?: boolean;
}

let coreLoadedPromise: Promise<unknown> | null = null;
const loadedPacks = new Map<PreviewPack, Promise<unknown>>();

function loadPreviewRuntime(pack?: PreviewPack): Promise<void> {
	coreLoadedPromise ??= import("../../../src/element.js");
	const tasks: Promise<unknown>[] = [coreLoadedPromise];

	if (pack) {
		let packPromise = loadedPacks.get(pack);
		if (!packPromise) {
			if (pack === "cafe") {
				packPromise = import("../../../src/collections/packs/cafe.js");
			} else if (pack === "frameworks") {
				packPromise = import("../../../src/collections/packs/frameworks.js");
			} else {
				packPromise = import("../../../src/collections/packs/languages.js");
			}
			loadedPacks.set(pack, packPromise);
		}
		tasks.push(packPromise);
	}

	return Promise.all(tasks).then(() => undefined);
}

export function CompanionPreview({
	character = "twig",
	pack,
	credit = "Created by Nomer",
	caption,
	surface = "auto",
	showPause = false,
}: CompanionPreviewProps) {
	const [ready, setReady] = useState(false);

	useEffect(() => {
		let active = true;
		void loadPreviewRuntime(pack).then(() => {
			if (active) setReady(true);
		});
		return () => {
			active = false;
		};
	}, [pack]);

	const surfaceClass =
		surface === "dark"
			? "border-[#2d3047] bg-[#202034] text-[#fff3d9]"
			: surface === "light"
				? "border-[#e5dfd2] bg-[#ffffff] text-[#242338]"
				: "border-border bg-card text-foreground";

	const footerAttrs: Record<string, string | undefined> = {
		character,
		credit,
		class: "docs-preview-bot",
		...(showPause ? { "pause-control": "" } : {}),
	};

	return (
		<figure className="not-prose my-6 overflow-visible">
			<div
				className={`relative flex min-h-24 items-end justify-center overflow-visible rounded-xl border px-5 pt-8 pb-4 ${surfaceClass}`}
			>
				{ready ? (
					createElement("nomi-footer", footerAttrs)
				) : (
					<span className="font-mono text-xs text-muted-foreground">Loading companion…</span>
				)}
			</div>
			{caption ? (
				<figcaption className="mt-2 text-center text-xs text-muted-foreground">
					{caption}
				</figcaption>
			) : null}
		</figure>
	);
}

export const docsMdxComponents: Record<string, unknown> = {
	...defaultMdxComponents,
	Callout,
	Card,
	Cards,
	Steps,
	Step,
	Tabs,
	Tab,
	CompanionPreview,
};
