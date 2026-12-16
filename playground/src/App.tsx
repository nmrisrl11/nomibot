import { Suspense, lazy, useCallback } from "react";
import { SiteFooter, SiteHeader, SkipLink } from "@/components/layout";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CodeExporter } from "@/features/exporter";
import { PlayGuide } from "@/features/guide";
import { HeroSection } from "@/features/hero";
import { CompanionRoster } from "@/features/roster";
import { FooterStudio } from "@/features/studio";
import { useCharacterRoute } from "@/hooks/use-character-route";
import { usePlaygroundState } from "@/hooks/use-playground-state";
import { useTheme } from "@/hooks/use-theme";
import type { Character } from "@/types/playground";

const VisitorGallery = lazy(() =>
	import("@/features/gallery").then((module) => ({ default: module.VisitorGallery })),
);

export function App() {
	const { isDark, toggleTheme } = useTheme();
	const { view, character, characterIndex, selectCharacter, stepCharacter } = useCharacterRoute();
	const {
		settings,
		mode,
		paused,
		expanded,
		codeLanguage,
		codeSurface,
		resolvedLight,
		resolvedDark,
		isInvalidUrl,
		snippet,
		patchSettings,
		applyPreset,
		resetSettings,
		playMode,
		togglePaused,
		toggleExpanded,
		setCodeLanguage,
		setCodeSurface,
	} = usePlaygroundState({ characterId: character.id, isDark });

	const handleSelectCharacter = useCallback(
		(next: Character) => {
			selectCharacter(next, { scrollToStage: true });
			playMode("auto");
		},
		[selectCharacter, playMode],
	);

	const handleStepCharacter = useCallback(
		(delta: -1 | 1) => {
			stepCharacter(delta);
			playMode("auto");
		},
		[stepCharacter, playMode],
	);

	return (
		<TooltipProvider delayDuration={250}>
			<div className="flex min-h-dvh flex-col bg-background text-foreground">
				<SkipLink />
				<SiteHeader view={view} isDark={isDark} onToggleTheme={toggleTheme} />

				<main id="main-content" className="w-full flex-1">
					{view === "gallery" ? (
						<div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
							<Suspense fallback={<div className="min-h-96" aria-busy="true" />}>
								<VisitorGallery />
							</Suspense>
						</div>
					) : (
						<>
							<HeroSection
								character={character}
								characterIndex={characterIndex}
								isDark={isDark}
								mode={mode}
								paused={paused}
								seasonal={settings.seasonal}
								onPlayMode={playMode}
								onTogglePause={togglePaused}
								onStepCharacter={handleStepCharacter}
							/>

							<CompanionRoster
								selectedId={character.id}
								onSelect={handleSelectCharacter}
								className="pt-2 pb-10 sm:pt-4 sm:pb-12"
							/>

							<div className="mx-auto w-full max-w-5xl space-y-16 px-4 pt-2 pb-8 sm:space-y-20 sm:px-6 sm:pt-4 sm:pb-12">
								<Separator />

								<FooterStudio
									character={character}
									settings={settings}
									resolvedLight={resolvedLight}
									resolvedDark={resolvedDark}
									isInvalidUrl={isInvalidUrl}
									mode={mode}
									paused={paused}
									expanded={expanded}
									onPatchSettings={patchSettings}
									onApplyPreset={applyPreset}
									onResetSettings={resetSettings}
									onPlayMode={playMode}
									onToggleExpanded={toggleExpanded}
								/>

								<Separator />

								<CodeExporter
									snippet={snippet}
									language={codeLanguage}
									surface={codeSurface}
									isInvalidUrl={isInvalidUrl}
									onLanguageChange={setCodeLanguage}
									onSurfaceChange={setCodeSurface}
								/>

								<Separator />

								<PlayGuide character={character} />
							</div>
						</>
					)}
				</main>

				<SiteFooter />
			</div>
		</TooltipProvider>
	);
}

export default App;
