import { ArrowLeftIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { NomiBotMark } from "@/components/brand/nomibot-mark";
import { SkipLink } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/hooks/use-theme";
import { getCharacterById, roster } from "@/lib/bot";
import { groupByCollection, THEME_COLLECTIONS } from "@/lib/collections";
import { defaults } from "@/lib/export";
import type { FooterSurface } from "@/types/playground";
import { descriptions } from "./descriptions";
import { FooterSample, SpriteCanvas, type Mode } from "./sprite";

const surfaces: readonly FooterSurface[] = ["light", "dark"];
const modes: readonly Mode[] = ["auto", "signature", "neutral", "happy"];
const references = ["twig", "kernel", "echo", "byte", "orbit"].map((id) => getCharacterById(id));
const groups = groupByCollection(roster, THEME_COLLECTIONS);
const total = groups.reduce((count, [, bots]) => count + bots.length, 0);

function ComparisonRow({
	name,
	trait,
	details,
	mode,
	signature,
}: {
	name: string;
	trait: string;
	details: string;
	mode: Mode;
	signature: string;
}) {
	return (
		<li className="grid gap-3 rounded-2xl border bg-card p-2 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,2fr)]">
			<div className="space-y-1 px-2 py-1.5 lg:self-center">
				<h3 className="text-xl leading-tight font-bold">{name}</h3>
				<p className="text-sm font-semibold">{trait}</p>
				<p className="text-sm text-muted-foreground">
					<strong>{signature}.</strong> {details}
				</p>
			</div>
			<div className="grid gap-2 sm:grid-cols-2">
				{surfaces.map((surface) => (
					<FooterSample key={surface} surface={surface} name={name} mode={mode} />
				))}
			</div>
		</li>
	);
}

export function CharacterLabPage() {
	useTheme();
	const [mode, setMode] = useState<Mode>("auto");

	useEffect(() => {
		const previousTitle = document.title;
		document.title = "NomiBot — Character lab";
		return () => {
			document.title = previousTitle;
		};
	}, []);

	return (
		<div className="min-h-dvh bg-background text-foreground">
			<SkipLink />
			<header className="border-b border-border bg-card">
				<div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
					<div className="flex items-center gap-2 text-sm font-bold">
						<NomiBotMark size={28} />
						NomiBot
					</div>
					<Button variant="ghost" asChild>
						<a href="/" title="Return to the NomiBot playground">
							<ArrowLeftIcon aria-hidden="true" />
							Playground
						</a>
					</Button>
				</div>
			</header>

			<main id="main-content" className="mx-auto max-w-5xl space-y-9 px-4 py-8 sm:px-6 sm:py-12">
				<div className="space-y-2">
					<h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">Character lab</h1>
					<p className="max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
						Try {total} bots at footer size. In Auto, tap, pet or drag a bot, or select the credit
						to say hello. Choose Signature to loop each move.
					</p>
				</div>

				<section aria-labelledby="references-heading" className="space-y-3">
					<h2 id="references-heading" className="text-xl font-bold">
						Current cast at the same scale
					</h2>
					<div className="grid gap-2 sm:grid-cols-2">
						{surfaces.map((surface) => (
							<ul
								key={surface}
								style={defaults[surface]}
								className="flex flex-wrap justify-evenly rounded-xl border pb-3"
							>
								{references.map(({ id, name }) => (
									<li key={id} className="text-center text-xs font-semibold">
										<SpriteCanvas id={id} name={name} />
										{name}
									</li>
								))}
							</ul>
						))}
					</div>
				</section>
				<div className="space-y-4">
					<div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-2 bg-background py-2">
						<nav aria-label="Bot groups" className="flex gap-3 text-sm font-semibold">
							{groups.map(([name]) => (
								<a
									key={name}
									href={`#${name.toLowerCase()}`}
									title={`Jump to ${name} Bots`}
									className="text-primary underline underline-offset-4"
								>
									{name}
								</a>
							))}
						</nav>
						<div
							className="flex gap-1 rounded-xl border bg-card p-1"
							role="group"
							aria-label="Preview mode"
						>
							{modes.map((value) => (
								<Button
									key={value}
									type="button"
									variant={value === mode ? "default" : "ghost"}
									aria-pressed={value === mode}
									onClick={() => setMode(value)}
									size="sm"
									className="px-2 capitalize"
								>
									{value}
								</Button>
							))}
						</div>
					</div>
					{groups.map(([theme, bots]) => (
						<section
							id={theme.toLowerCase()}
							key={theme}
							className="scroll-mt-28 space-y-3 sm:scroll-mt-20"
						>
							<h2 className="text-2xl font-bold">{theme} Bots</h2>
							<ul className="space-y-2">
								{bots.map((concept) => (
									<ComparisonRow
										key={concept.name}
										name={concept.name}
										trait={`${concept.trait} · ${concept.personality}`}
										signature={concept.signature}
										details={descriptions[concept.name]}
										mode={mode}
									/>
								))}
							</ul>
						</section>
					))}
				</div>
			</main>
		</div>
	);
}

export default CharacterLabPage;
