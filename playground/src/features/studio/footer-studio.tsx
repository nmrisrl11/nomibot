import { useEffect, useId, useRef } from "react";
import { SlidersHorizontalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CustomizePanel } from "@/features/studio/customize-panel";
import { FooterPreviewCard } from "@/features/studio/footer-preview-card";
import { VisitTriggers } from "@/features/studio/visit-triggers";
import { trackPresetApply } from "@/lib/analytics";
import { findBot } from "@/lib/bot";
import type { ResolvedFooter } from "@/lib/export";
import type {
	AnimationMode,
	Character,
	CustomizationState,
	FooterPreset,
	VisitAction,
} from "@/types/playground";

export interface FooterStudioProps {
	character: Character;
	settings: CustomizationState;
	resolvedLight: ResolvedFooter;
	resolvedDark: ResolvedFooter;
	isInvalidUrl: boolean;
	mode: AnimationMode;
	paused: boolean;
	expanded: boolean;
	onPatchSettings: (partial: Partial<CustomizationState>) => void;
	onApplyPreset: (preset: FooterPreset) => void;
	onResetSettings: () => void;
	onPlayMode: (nextMode: string) => void;
	onToggleExpanded: () => void;
}

export function FooterStudio({
	character,
	settings,
	resolvedLight,
	resolvedDark,
	isInvalidUrl,
	mode,
	paused,
	expanded,
	onPatchSettings,
	onApplyPreset,
	onResetSettings,
	onPlayMode,
	onToggleExpanded,
}: FooterStudioProps) {
	const headingId = useId();
	const samplesRef = useRef<HTMLDivElement>(null);
	const visitRafRef = useRef<number | null>(null);

	useEffect(() => {
		return () => {
			if (visitRafRef.current !== null) {
				window.cancelAnimationFrame(visitRafRef.current);
				visitRafRef.current = null;
			}
		};
	}, []);

	useEffect(() => {
		const container = samplesRef.current;
		if (!container) return;
		const normalizedMode = mode.toLowerCase();
		for (const footer of container.querySelectorAll("nomi-footer")) {
			const bot = footer.shadowRoot ? findBot(footer) : null;
			if (bot && (bot.getAttribute("mode") ?? "auto") !== normalizedMode) {
				bot.setAttribute("mode", normalizedMode);
			}
		}
	}, [mode, character]);

	function handleApplyPreset(preset: FooterPreset) {
		onApplyPreset(preset);
		trackPresetApply(character.id, preset.id);
	}

	function handleTriggerVisit(action: VisitAction) {
		onPlayMode("auto");
		if (visitRafRef.current !== null) {
			window.cancelAnimationFrame(visitRafRef.current);
		}
		visitRafRef.current = window.requestAnimationFrame(() => {
			visitRafRef.current = null;
			const container = samplesRef.current;
			if (!container) return;
			for (const footer of container.querySelectorAll("nomi-footer")) {
				const bot = footer.shadowRoot ? findBot(footer) : null;
				bot?.greet(action);
			}
		});
	}

	return (
		<section id="footer-studio" aria-labelledby={headingId} className="scroll-mt-20 space-y-4">
			<div className="flex flex-wrap items-end justify-between gap-4">
				<div className="max-w-xl space-y-1.5">
					<h2
						id={headingId}
						className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
					>
						Try it in a footer
					</h2>
					<p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
						Transparent background, inherited text color. Preview light and dark surfaces and tune
						styling before copying the code.
					</p>
				</div>
				<Button
					id="edit"
					type="button"
					variant={expanded ? "secondary" : "outline"}
					aria-expanded={expanded}
					aria-controls="styles"
					onClick={onToggleExpanded}
				>
					<SlidersHorizontalIcon data-icon="inline-start" aria-hidden="true" />
					Customize
				</Button>
			</div>

			<div ref={samplesRef} className="grid gap-4 md:grid-cols-2">
				<FooterPreviewCard
					surface="light"
					character={character}
					settings={settings}
					resolved={resolvedLight}
					paused={paused}
				/>
				<FooterPreviewCard
					surface="dark"
					character={character}
					settings={settings}
					resolved={resolvedDark}
					paused={paused}
				/>
			</div>

			<VisitTriggers creditVisible={resolvedLight.visible} onTriggerVisit={handleTriggerVisit} />

			<CustomizePanel
				expanded={expanded}
				settings={settings}
				creditVisible={resolvedLight.visible}
				isInvalidUrl={isInvalidUrl}
				onPatch={onPatchSettings}
				onApplyPreset={handleApplyPreset}
				onReset={onResetSettings}
			/>
		</section>
	);
}
