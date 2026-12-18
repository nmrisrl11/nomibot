import { useCallback, useDeferredValue, useMemo, useState } from "react";
import { defaults, generateSnippet, resolveFooter, type ResolvedFooter } from "@/lib/export";
import type {
	AnimationMode,
	CodeLanguage,
	CustomizationState,
	FooterPreset,
	FooterSurface,
	NomiBotCharacter,
} from "@/types/playground";

export interface UsePlaygroundStateOptions {
	characterId: NomiBotCharacter;
	isDark: boolean;
	belowFoldReady?: boolean;
}

export interface UsePlaygroundStateResult {
	settings: CustomizationState;
	mode: AnimationMode;
	paused: boolean;
	expanded: boolean;
	codeLanguage: CodeLanguage;
	codeSurface: FooterSurface;
	resolvedLight: ResolvedFooter | null;
	resolvedDark: ResolvedFooter | null;
	isInvalidUrl: boolean;
	hasCustomColors: boolean;
	snippet: string;
	patchSettings: (partial: Partial<CustomizationState>) => void;
	applyPreset: (preset: FooterPreset) => void;
	resetSettings: () => void;
	playMode: (nextMode: string) => void;
	togglePaused: () => void;
	toggleExpanded: () => void;
	setCodeLanguage: (language: CodeLanguage) => void;
	setCodeSurface: (surface: FooterSurface) => void;
}

export function usePlaygroundState({
	characterId,
	isDark,
	belowFoldReady = true,
}: UsePlaygroundStateOptions): UsePlaygroundStateResult {
	const [settings, setSettings] = useState<CustomizationState>(defaults);
	const [mode, setMode] = useState<AnimationMode>("auto");
	const [paused, setPaused] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const [codeLanguage, setCodeLanguage] = useState<CodeLanguage>("react");
	const [selectedSurface, setSelectedSurface] = useState<FooterSurface | undefined>(undefined);

	const deferredSettings = useDeferredValue(settings);
	const codeSurface: FooterSurface = selectedSurface ?? (isDark ? "dark" : "light");

	const patchSettings = useCallback((partial: Partial<CustomizationState>) => {
		setSettings((prev) => ({ ...prev, ...partial }));
	}, []);

	const applyPreset = useCallback((preset: FooterPreset) => {
		setSettings((prev) => ({
			...prev,
			light: { ...preset.light },
			dark: { ...preset.dark },
		}));
	}, []);

	const resetSettings = useCallback(() => {
		setSettings(defaults);
	}, []);

	const playMode = useCallback((nextMode: string) => {
		setMode(nextMode.toLowerCase() as AnimationMode);
		setPaused(false);
	}, []);

	const togglePaused = useCallback(() => {
		setPaused((prev) => !prev);
	}, []);

	const toggleExpanded = useCallback(() => {
		setExpanded((prev) => !prev);
	}, []);

	const setCodeSurface = useCallback((surface: FooterSurface) => {
		setSelectedSurface(surface);
	}, []);

	const resolvedLight = useMemo(
		() => (belowFoldReady ? resolveFooter(settings, "light") : null),
		[belowFoldReady, settings],
	);
	const resolvedDark = useMemo(
		() => (belowFoldReady ? resolveFooter(settings, "dark") : null),
		[belowFoldReady, settings],
	);

	const snippet = useMemo(
		() =>
			belowFoldReady
				? generateSnippet(characterId, deferredSettings, codeSurface, codeLanguage)
				: "",
		[belowFoldReady, characterId, deferredSettings, codeSurface, codeLanguage],
	);

	const hasCustomColors =
		belowFoldReady &&
		(settings.light.color.toLowerCase() !== defaults.light.color.toLowerCase() ||
			settings.light.backgroundColor.toLowerCase() !==
				defaults.light.backgroundColor.toLowerCase() ||
			settings.dark.color.toLowerCase() !== defaults.dark.color.toLowerCase() ||
			settings.dark.backgroundColor.toLowerCase() !== defaults.dark.backgroundColor.toLowerCase());

	return {
		settings,
		mode,
		paused,
		expanded,
		codeLanguage,
		codeSurface,
		resolvedLight,
		resolvedDark,
		isInvalidUrl: resolvedLight?.invalid ?? false,
		hasCustomColors,
		snippet,
		patchSettings,
		applyPreset,
		resetSettings,
		playMode,
		togglePaused,
		toggleExpanded,
		setCodeLanguage,
		setCodeSurface,
	};
}
