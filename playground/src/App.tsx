import {
	lazy,
	type RefObject,
	startTransition,
	Suspense,
	useCallback,
	useEffect,
	useRef,
	useState,
} from "react";
import { SiteFooter, SiteHeader, SkipLink } from "@/components/layout";
import { AppErrorBoundary } from "@/components/states/app-error-boundary";
import { SectionFallback } from "@/components/states/section-fallback";
import { Separator } from "@/components/ui/separator";
import { TooltipProvider } from "@/components/ui/tooltip";
import { HeroSection } from "@/features/hero";
import { CompanionRoster } from "@/features/roster";
import { useCharacterRoute } from "@/hooks/use-character-route";
import { usePlaygroundState } from "@/hooks/use-playground-state";
import { useTheme } from "@/hooks/use-theme";
import { defaults } from "@/lib/export";
import type { Character } from "@/types/playground";

const FooterStudio = lazy(() =>
	import("@/features/studio").then((mod) => ({ default: mod.FooterStudio })),
);
const CodeExporter = lazy(() =>
	import("@/features/exporter").then((mod) => ({ default: mod.CodeExporter })),
);
const PlayGuide = lazy(() =>
	import("@/features/guide").then((mod) => ({ default: mod.PlayGuide })),
);

function hasBelowFoldHash(): boolean {
	return (
		typeof window !== "undefined" &&
		Boolean(window.location.hash && window.location.hash !== "#companions")
	);
}

function useBelowFoldReady(sentinelRef: RefObject<HTMLDivElement | null>): boolean {
	const [ready, setReady] = useState(() => hasBelowFoldHash());

	useEffect(() => {
		if (ready) return;
		let active = true;
		let observer: IntersectionObserver | null = null;

		const unlock = () => {
			if (!active) return;
			active = false;
			cleanup();
			startTransition(() => {
				setReady(true);
			});
		};

		const events = ["scroll", "pointerdown", "keydown", "touchstart", "hashchange"] as const;
		const cleanup = () => {
			observer?.disconnect();
			observer = null;
			for (const eventName of events) {
				window.removeEventListener(eventName, unlock);
			}
		};

		for (const eventName of events) {
			window.addEventListener(eventName, unlock, { passive: true, once: true });
		}

		const node = sentinelRef.current;
		if (node && typeof IntersectionObserver === "function") {
			observer = new IntersectionObserver(
				(entries) => {
					if (entries.some((entry) => entry.isIntersecting)) {
						unlock();
					}
				},
				{ rootMargin: "120px 0px" },
			);
			observer.observe(node);
		} else {
			unlock();
		}

		return () => {
			active = false;
			cleanup();
		};
	}, [ready, sentinelRef]);

	return ready;
}

const CharacterLabPage = import.meta.env.DEV
	? lazy(() => import("@/features/character-lab"))
	: null;

function isCharacterLabRoute(): boolean {
	if (!import.meta.env.DEV || typeof window === "undefined") {
		return false;
	}
	const { pathname } = window.location;
	return pathname === "/character-lab" || pathname === "/character-lab/";
}

function PlaygroundApp() {
	const { isDark, toggleTheme } = useTheme();
	const belowFoldSentinelRef = useRef<HTMLDivElement>(null);
	const belowFoldReady = useBelowFoldReady(belowFoldSentinelRef);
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

	const hasCustomColors =
		settings.light.color.toLowerCase() !== defaults.light.color.toLowerCase() ||
		settings.light.backgroundColor.toLowerCase() !== defaults.light.backgroundColor.toLowerCase() ||
		settings.dark.color.toLowerCase() !== defaults.dark.color.toLowerCase() ||
		settings.dark.backgroundColor.toLowerCase() !== defaults.dark.backgroundColor.toLowerCase();

	const studioFallback = (
		<SectionFallback
			id="footer-studio"
			label="Loading footer studio"
			minHeightClassName="min-h-88"
		/>
	);
	const exporterFallback = (
		<SectionFallback
			id="install-guide"
			label="Loading install guide"
			minHeightClassName="min-h-104"
		/>
	);
	const guideFallback = (
		<SectionFallback
			id="how-it-works"
			label="Loading interaction guide"
			minHeightClassName="min-h-96"
		/>
	);

	return (
		<TooltipProvider delayDuration={250}>
			<div className="flex min-h-dvh flex-col bg-background text-foreground">
				<SkipLink />
				<SiteHeader isDark={isDark} onToggleTheme={toggleTheme} />

				<main id="main-content" className="w-full flex-1">
					<AppErrorBoundary resetKey={character.id}>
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

						<div ref={belowFoldSentinelRef} aria-hidden="true" className="h-px w-full" />

						<div className="mx-auto w-full max-w-5xl space-y-16 px-4 pt-2 pb-12 sm:space-y-20 sm:px-6 sm:pt-4 sm:pb-16">
							<Separator />

							{belowFoldReady ? (
								<Suspense fallback={studioFallback}>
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
								</Suspense>
							) : (
								studioFallback
							)}

							<Separator />

							{belowFoldReady ? (
								<Suspense fallback={exporterFallback}>
									<CodeExporter
										characterId={character.id}
										snippet={snippet}
										language={codeLanguage}
										surface={codeSurface}
										isInvalidUrl={isInvalidUrl}
										creditVisible={resolvedLight.visible}
										hasLink={Boolean(resolvedLight.link)}
										seasonal={settings.seasonal}
										hasCustomColors={hasCustomColors}
										fontSize={settings.size}
										onLanguageChange={setCodeLanguage}
										onSurfaceChange={setCodeSurface}
									/>
								</Suspense>
							) : (
								exporterFallback
							)}

							<Separator />

							{belowFoldReady ? (
								<Suspense fallback={guideFallback}>
									<PlayGuide />
								</Suspense>
							) : (
								guideFallback
							)}
						</div>
					</AppErrorBoundary>
				</main>

				<SiteFooter characterId={character.id} hydrateBot={belowFoldReady} />
			</div>
		</TooltipProvider>
	);
}

export function App() {
	if (import.meta.env.DEV && CharacterLabPage && isCharacterLabRoute()) {
		return (
			<Suspense fallback={<div className="min-h-dvh bg-background" />}>
				<CharacterLabPage />
			</Suspense>
		);
	}

	return <PlaygroundApp />;
}
