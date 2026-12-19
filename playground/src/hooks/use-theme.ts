import { useCallback, useEffect, useRef, useState } from "react";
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
	isDark: boolean;
	toggleTheme: () => void;
}

export function useTheme(): UseThemeResult {
	const [theme, setThemeState] = useState<ThemeMode>(resolveInitialTheme);
	const themeRef = useRef<ThemeMode>(theme);

	useEffect(() => {
		themeRef.current = theme;
		applyThemeToDocument(theme);
	}, [theme]);

	useEffect(() => {
		const media =
			typeof window.matchMedia === "function" ? window.matchMedia(DARK_MEDIA_QUERY) : null;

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

		media?.addEventListener("change", handleMediaChange);
		window.addEventListener("storage", handleStorageChange);
		return () => {
			media?.removeEventListener("change", handleMediaChange);
			window.removeEventListener("storage", handleStorageChange);
		};
	}, []);

	const toggleTheme = useCallback(() => {
		const next: ThemeMode = themeRef.current === "dark" ? "light" : "dark";
		themeRef.current = next;
		setThemeState(next);
		if (next === getSystemTheme()) {
			removeStorage(THEME_STORAGE_KEY);
		} else {
			writeStorage(THEME_STORAGE_KEY, next);
		}
	}, []);

	return {
		isDark: theme === "dark",
		toggleTheme,
	};
}
