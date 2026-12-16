import { useState } from "react";
import { ArrowRightIcon, Code2Icon, FeatherIcon, PackageIcon, SparklesIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { SITE_CONFIG } from "@/config/site";
import { MeadowStage } from "@/features/hero/meadow-stage";
import { MoodBadge } from "@/features/hero/mood-badge";
import { trackSignatureTrigger } from "@/lib/analytics";
import { animations, roster } from "@/lib/bot";
import type { AnimationMode, Character, MoodState } from "@/types/playground";

export interface HeroSectionProps {
	character: Character;
	characterIndex: number;
	isDark: boolean;
	mode: AnimationMode;
	paused: boolean;
	seasonal: boolean;
	onPlayMode: (mode: string) => void;
	onTogglePause: () => void;
	onStepCharacter: (delta: -1 | 1) => void;
}

const proofItems = [
	{ icon: FeatherIcon, label: "<25 kB gzip" },
	{ icon: PackageIcon, label: "Zero deps" },
	{ icon: Code2Icon, label: "React & HTML" },
] as const;

export function HeroSection({
	character,
	characterIndex,
	isDark,
	mode,
	paused,
	seasonal,
	onPlayMode,
	onTogglePause,
	onStepCharacter,
}: HeroSectionProps) {
	const [mood, setMood] = useState<MoodState>("curious");

	return (
		<section
			aria-label="Companion playground"
			className="hero relative overflow-x-clip pt-6 pb-10 sm:pt-10 sm:pb-12 lg:pt-12 lg:pb-14"
		>
			<div
				aria-hidden="true"
				className="pixel-grid-bg pointer-events-none absolute inset-0 -z-20 mask-[radial-gradient(ellipse_78%_72%_at_50%_38%,black_30%,transparent_100%)] opacity-50"
			/>

			<div className="mx-auto grid max-w-5xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.18fr)] lg:gap-10">
				<div className="flex min-w-0 flex-col gap-5">
					<MoodBadge character={character} mood={mood} />

					<div className="space-y-3">
						<h1
							aria-live="polite"
							className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-[3.35rem] lg:leading-[1.06]"
						>
							Meet <span id="chosen">{character.name}</span>
							<span aria-hidden="true" className="text-primary">
								.
							</span>
						</h1>
						<p className="max-w-md text-base leading-relaxed text-muted-foreground">
							{SITE_CONFIG.slogan} Tap to say hello, rub their head, or drag and release for a
							bounce.
						</p>
					</div>

					<div className="flex flex-wrap items-center gap-2.5">
						<Button asChild size="lg" className="font-semibold">
							<a href="#install-guide" title="Jump to install command and React or HTML code">
								Use in your footer
								<ArrowRightIcon data-icon="inline-end" aria-hidden="true" />
							</a>
						</Button>
						<Button asChild variant="outline" size="lg" className="bg-card font-medium">
							<a href="#footer-studio" title="Preview your companion in light and dark footers">
								Try in a footer
							</a>
						</Button>
					</div>

					<div className="rounded-xl border border-border/80 bg-card/80 p-2.5">
						<div className="mb-2 flex items-center justify-between gap-2 px-0.5">
							<span className="font-mono text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
								Try live
							</span>
							<span className="font-mono text-[11px] text-muted-foreground">
								Signature &amp; mode
							</span>
						</div>

						<div className="grid grid-cols-1 gap-2 sm:grid-cols-[minmax(0,1fr)_9.5rem]">
							<Button
								id="signature"
								type="button"
								variant="secondary"
								onClick={() => {
									onPlayMode("signature");
									trackSignatureTrigger(character.id);
								}}
								className="w-full justify-start font-medium"
							>
								<SparklesIcon
									data-icon="inline-start"
									className="text-muted-foreground"
									aria-hidden="true"
								/>
								<span className="truncate">Play: {character.signature}</span>
							</Button>

							<Select name="animation" value={mode} onValueChange={onPlayMode}>
								<SelectTrigger
									id="animation"
									aria-label="Animation mode"
									data-value={mode}
									className="w-full bg-background font-medium"
								>
									<SelectValue placeholder="Animation mode" />
								</SelectTrigger>
								<SelectContent>
									{animations.map((option) => (
										<SelectItem key={option.value} value={option.value}>
											{option.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</div>
					</div>

					<div className="space-y-2.5 border-t border-border/75 pt-4">
						<ul
							aria-label="Library highlights"
							className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted-foreground"
						>
							{proofItems.map(({ icon: Icon, label }) => (
								<li key={label} className="inline-flex items-center gap-1.5 font-mono">
									<Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
									<span>{label}</span>
								</li>
							))}
						</ul>

						<p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground">
							<span>
								Press{" "}
								<kbd className="rounded border border-border bg-muted px-1.5 py-0.5 font-mono text-[11px] font-semibold text-foreground">
									P
								</kbd>{" "}
								to pet
							</span>
							<span aria-hidden="true">·</span>
							<span>Drag &amp; toss</span>
							<span aria-hidden="true">·</span>
							<span>Hover credit</span>
						</p>
					</div>
				</div>

				<div className="order-first lg:order-0">
					<MeadowStage
						character={character}
						characterIndex={characterIndex}
						totalCharacters={roster.length}
						isDark={isDark}
						mode={mode}
						paused={paused}
						seasonal={seasonal}
						onTogglePause={onTogglePause}
						onStepCharacter={onStepCharacter}
						onMoodChange={setMood}
					/>
				</div>
			</div>
		</section>
	);
}
