import { useEffect } from "react";
import { useTheme } from "fumadocs-ui/provider/base";
import { THEME_STORAGE_KEY } from "@/lib/storage";

const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";

function syncDocumentMeta(isDark: boolean): void {
	document.documentElement.style.colorScheme = isDark ? "dark" : "light";
	const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
	if (themeMeta) {
		themeMeta.setAttribute("content", isDark ? "#11121c" : "#fbf9f4");
	}
}

export function DocsThemeSync(): null {
	const { resolvedTheme, setTheme } = useTheme();

	useEffect(() => {
		const isDark =
			resolvedTheme === "dark" ||
			(resolvedTheme !== "light" && document.documentElement.classList.contains("dark"));
		syncDocumentMeta(isDark);
	}, [resolvedTheme]);

	useEffect(() => {
		function onStorage(event: StorageEvent) {
			if (event.key !== THEME_STORAGE_KEY) return;
			if (event.newValue === "light" || event.newValue === "dark") {
				setTheme(event.newValue);
			} else {
				const prefersDark = window.matchMedia(DARK_MEDIA_QUERY).matches;
				setTheme(prefersDark ? "dark" : "light");
			}
		}

		window.addEventListener("storage", onStorage);
		return () => window.removeEventListener("storage", onStorage);
	}, [setTheme]);

	return null;
}
