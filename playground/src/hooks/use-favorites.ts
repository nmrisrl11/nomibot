import { useCallback, useEffect, useState } from "react";
import { roster } from "@/lib/bot";
import { FAVORITES_STORAGE_KEY, readJsonStorage, writeJsonStorage } from "@/lib/storage";

const VALID_VISITOR_NAMES = new Set(roster.slice(1).map((character) => character.name));

function loadFavorites(): string[] {
	const stored = readJsonStorage<unknown>(FAVORITES_STORAGE_KEY, []);
	if (!Array.isArray(stored)) return [];
	return roster
		.slice(1)
		.map((character) => character.name)
		.filter((name) => stored.includes(name));
}

export interface UseFavoritesResult {
	favorites: readonly string[];
	count: number;
	isFavorite: (name: string) => boolean;
	toggleFavorite: (name: string) => void;
	clearFavorites: () => void;
}

export function useFavorites(): UseFavoritesResult {
	const [favorites, setFavorites] = useState<string[]>(loadFavorites);

	useEffect(() => {
		function handleStorageChange(event: StorageEvent) {
			if (event.key !== FAVORITES_STORAGE_KEY) return;
			setFavorites(loadFavorites());
		}

		window.addEventListener("storage", handleStorageChange);
		return () => window.removeEventListener("storage", handleStorageChange);
	}, []);

	const isFavorite = useCallback((name: string) => favorites.includes(name), [favorites]);

	const toggleFavorite = useCallback((name: string) => {
		if (!VALID_VISITOR_NAMES.has(name)) return;
		setFavorites((current) => {
			const next = current.includes(name)
				? current.filter((item) => item !== name)
				: [...current, name];
			writeJsonStorage(FAVORITES_STORAGE_KEY, next);
			return next;
		});
	}, []);

	const clearFavorites = useCallback(() => {
		setFavorites([]);
		writeJsonStorage(FAVORITES_STORAGE_KEY, []);
	}, []);

	return {
		favorites,
		count: favorites.length,
		isFavorite,
		toggleFavorite,
		clearFavorites,
	};
}
