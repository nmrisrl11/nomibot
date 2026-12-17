import { useCallback, useEffect, useState } from "react";
import type { ThemeMode } from "@/types/playground";
import { THEME_STORAGE_KEY, readStorage, removeStorage, writeStorage } from "@/lib/storage";

const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";

function getSystemTheme(): ThemeMode {
	if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
		return "light";
	}
	return window.matchMedia(DARK_MEDIA_QUERY).matches ? "dark" : "light";
}

function resolveInitialTheme(): ThemeMode {
	const stored = readStorage(THEME_STORAGE_KEY);
	if (stored === "light" || stored === "dark") {
		return stored;
	}
	if (typeof document !== "undefined" && document.documentElement.classList.contains("dark")) {
		return "dark";
	}
	return getSystemTheme();
}

function applyThemeToDocument(theme: ThemeMode): void {
	const isDark = theme === "dark";
	document.documentElement.classList.toggle("dark", isDark);
	document.documentElement.style.colorScheme = theme;
	const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
	if (themeMeta) {
		themeMeta.setAttribute("content", isDark ? "#11121c" : "#fbf9f4");
	}
}

export interface UseThemeResult {
	theme: ThemeMode;
	isDark: boolean;
	setTheme: (next: ThemeMode) => void;
	toggleTheme: () => void;
}

export function useTheme(): UseThemeResult {
	const [theme, setThemeState] = useState<ThemeMode>(resolveInitialTheme);

	useEffect(() => {
		applyThemeToDocument(theme);
	}, [theme]);

	useEffect(() => {
		const media = window.matchMedia(DARK_MEDIA_QUERY);

		function handleMediaChange(event: MediaQueryListEvent) {
			const stored = readStorage(THEME_STORAGE_KEY);
			if (stored === "light" || stored === "dark") return;
			const next: ThemeMode = event.matches ? "dark" : "light";
			setThemeState(next);
		}

		function handleStorageChange(event: StorageEvent) {
			if (event.key !== THEME_STORAGE_KEY) return;
			if (event.newValue === "light" || event.newValue === "dark") {
				setThemeState(event.newValue);
			} else {
				setThemeState(getSystemTheme());
			}
		}

		media.addEventListener("change", handleMediaChange);
		window.addEventListener("storage", handleStorageChange);
		return () => {
			media.removeEventListener("change", handleMediaChange);
			window.removeEventListener("storage", handleStorageChange);
		};
	}, []);

	const setTheme = useCallback((next: ThemeMode) => {
		setThemeState(next);
		applyThemeToDocument(next);
		if (next === getSystemTheme()) {
			removeStorage(THEME_STORAGE_KEY);
		} else {
			writeStorage(THEME_STORAGE_KEY, next);
		}
	}, []);

	const toggleTheme = useCallback(() => {
		setTheme(theme === "dark" ? "light" : "dark");
	}, [theme, setTheme]);

	return {
		theme,
		isDark: theme === "dark",
		setTheme,
		toggleTheme,
	};
}
