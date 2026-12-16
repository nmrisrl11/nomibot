import { startTransition, useCallback, useEffect, useState } from "react";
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

function hasBelowFoldHash(): boolean {
	return (
		typeof window !== "undefined" &&
		Boolean(window.location.hash && window.location.hash !== "#companions")
	);
}

function useProgressiveMount(): number {
	const [stage, setStage] = useState(() => (hasBelowFoldHash() ? 3 : 0));

	useEffect(() => {
		if (stage >= 3) return;
		const id = window.setTimeout(() => {
			startTransition(() => {
				setStage((current) => current + 1);
			});
		}, 0);
		return () => window.clearTimeout(id);
	}, [stage]);

	return stage;
}

export function App() {
	const { isDark, toggleTheme } = useTheme();
	const mountStage = useProgressiveMount();
	const { character, characterIndex, selectCharacter, stepCharacter } = useCharacterRoute();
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
				<SiteHeader isDark={isDark} onToggleTheme={toggleTheme} />

				<main id="main-content" className="w-full flex-1">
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

					{mountStage >= 1 && (
						<div className="mx-auto w-full max-w-5xl space-y-16 px-4 pt-2 pb-12 sm:space-y-20 sm:px-6 sm:pt-4 sm:pb-16">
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

							{mountStage >= 2 && (
								<>
									<Separator />

									<CodeExporter
										snippet={snippet}
										language={codeLanguage}
										surface={codeSurface}
										isInvalidUrl={isInvalidUrl}
										onLanguageChange={setCodeLanguage}
										onSurfaceChange={setCodeSurface}
									/>
								</>
							)}

							{mountStage >= 3 && (
								<>
									<Separator />

									<PlayGuide />
								</>
							)}
						</div>
					)}
				</main>

				{mountStage >= 3 && <SiteFooter characterId={character.id} />}
			</div>
		</TooltipProvider>
	);
}

export default App;
