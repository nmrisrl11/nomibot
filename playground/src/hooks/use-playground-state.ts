import { useCallback, useDeferredValue, useEffect, useMemo, useState } from "react";
import { SITE_CONFIG } from "@/config/site";
import type { ResolvedFooter } from "@/lib/export";
import type {
	AnimationMode,
	CodeLanguage,
	CompanionId,
	CustomizationState,
	FooterPreset,
	FooterSurface,
} from "@/types/playground";

type ExportModule = typeof import("@/lib/export");

const INITIAL_SETTINGS: CustomizationState = {
	label: "Created by Nomer",
	show: true,
	linked: false,
	url: SITE_CONFIG.links.repository,
	seasonal: false,
	font: "system-ui",
	size: "14",
	light: { color: "#242338", backgroundColor: "#ffffff" },
	dark: { color: "#fff3d9", backgroundColor: "#202034" },
};

let cachedExportModule: ExportModule | null = null;

export interface UsePlaygroundStateOptions {
	characterId: CompanionId;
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
	const [settings, setSettings] = useState<CustomizationState>(INITIAL_SETTINGS);
	const [mode, setMode] = useState<AnimationMode>("auto");
	const [paused, setPaused] = useState(false);
	const [expanded, setExpanded] = useState(false);
	const [codeLanguage, setCodeLanguage] = useState<CodeLanguage>("react");
	const [selectedSurface, setSelectedSurface] = useState<FooterSurface | undefined>(undefined);
	const [exportModule, setExportModule] = useState<ExportModule | null>(() => cachedExportModule);

	useEffect(() => {
		if (!belowFoldReady || exportModule) return;
		let active = true;
		void import("@/lib/export")
			.then((mod) => {
				cachedExportModule = mod;
				if (active) {
					setExportModule(mod);
				}
			})
			.catch(() => {});
		return () => {
			active = false;
		};
	}, [belowFoldReady, exportModule]);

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
		setSettings(INITIAL_SETTINGS);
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
		() => (belowFoldReady && exportModule ? exportModule.resolveFooter(settings, "light") : null),
		[belowFoldReady, exportModule, settings],
	);
	const resolvedDark = useMemo(
		() => (belowFoldReady && exportModule ? exportModule.resolveFooter(settings, "dark") : null),
		[belowFoldReady, exportModule, settings],
	);

	const snippet = useMemo(
		() =>
			belowFoldReady && exportModule
				? exportModule.generateSnippet(characterId, deferredSettings, codeSurface, codeLanguage)
				: "",
		[belowFoldReady, characterId, codeLanguage, codeSurface, deferredSettings, exportModule],
	);

	const hasCustomColors =
		belowFoldReady &&
		(settings.light.color.toLowerCase() !== INITIAL_SETTINGS.light.color.toLowerCase() ||
			settings.light.backgroundColor.toLowerCase() !==
				INITIAL_SETTINGS.light.backgroundColor.toLowerCase() ||
			settings.dark.color.toLowerCase() !== INITIAL_SETTINGS.dark.color.toLowerCase() ||
			settings.dark.backgroundColor.toLowerCase() !==
				INITIAL_SETTINGS.dark.backgroundColor.toLowerCase());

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
