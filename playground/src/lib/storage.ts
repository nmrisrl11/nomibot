import type { NomiBotCharacter } from "@/types/playground";

export const THEME_STORAGE_KEY = "nomibot.theme";

export function readStorage(key: string): string | null {
	try {
		return window.localStorage.getItem(key);
	} catch {
		return null;
	}
}

export function writeStorage(key: string, value: string): void {
	try {
		window.localStorage.setItem(key, value);
	} catch {
		/* Storage can be disabled in private or sandboxed contexts. */
	}
}

export function removeStorage(key: string): void {
	try {
		window.localStorage.removeItem(key);
	} catch {
		/* Storage can be disabled in private or sandboxed contexts. */
	}
}

export function getCharacterIdFromSearch(search: string = window.location.search): string | null {
	return new URLSearchParams(search).get("character");
}

export function replaceCharacterSearchParam(id: NomiBotCharacter): void {
	try {
		const url = new URL(window.location.href);
		url.searchParams.set("character", id);
		window.history.replaceState(null, "", url.pathname + url.search + url.hash);
	} catch {
		window.history.replaceState(null, "", `?character=${id}`);
	}
}
