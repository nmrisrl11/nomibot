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
}

export interface UsePlaygroundStateResult {
	settings: CustomizationState;
	deferredSettings: CustomizationState;
	mode: AnimationMode;
	paused: boolean;
	expanded: boolean;
	codeLanguage: CodeLanguage;
	codeSurface: FooterSurface;
	resolvedLight: ResolvedFooter;
	resolvedDark: ResolvedFooter;
	isInvalidUrl: boolean;
	snippet: string;
	setSettings: (next: CustomizationState) => void;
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

	const resolvedLight = useMemo(() => resolveFooter(settings, "light"), [settings]);
	const resolvedDark = useMemo(() => resolveFooter(settings, "dark"), [settings]);

	const snippet = useMemo(
		() => generateSnippet(characterId, deferredSettings, codeSurface, codeLanguage),
		[characterId, deferredSettings, codeSurface, codeLanguage],
	);

	return {
		settings,
		deferredSettings,
		mode,
		paused,
		expanded,
		codeLanguage,
		codeSurface,
		resolvedLight,
		resolvedDark,
		isInvalidUrl: resolvedLight.invalid,
		snippet,
		setSettings,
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
