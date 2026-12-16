import type { NomiBotCharacter, RouteView } from "@/types/playground";

export const THEME_STORAGE_KEY = "nomibot.theme";
export const FAVORITES_STORAGE_KEY = "nomibot.gallery.stars";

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

export function readJsonStorage<T>(key: string, fallback: T): T {
	const raw = readStorage(key);
	if (!raw) return fallback;
	try {
		return JSON.parse(raw) as T;
	} catch {
		return fallback;
	}
}

export function writeJsonStorage<T>(key: string, value: T): void {
	try {
		writeStorage(key, JSON.stringify(value));
	} catch {
		/* Ignore serialization failures. */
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

export function getRouteViewFromHash(hash: string = window.location.hash): RouteView {
	return hash === "#gallery" ? "gallery" : "playground";
}
