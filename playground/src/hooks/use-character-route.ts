import { useCallback, useEffect, useState } from "react";
import { getCharacterById, roster } from "@/lib/bot";
import { getCharacterIdFromSearch, replaceCharacterSearchParam } from "@/lib/storage";
import type { Character, NomiBotCharacter } from "@/types/playground";

export interface UseCharacterRouteResult {
	character: Character;
	characterIndex: number;
	selectCharacter: (
		next: Character | NomiBotCharacter,
		options?: { scrollToStage?: boolean },
	) => void;
	stepCharacter: (delta: -1 | 1) => void;
}

export function useCharacterRoute(): UseCharacterRouteResult {
	const [character, setCharacter] = useState<Character>(() =>
		getCharacterById(getCharacterIdFromSearch()),
	);

	useEffect(() => {
		function syncFromLocation() {
			setCharacter(getCharacterById(getCharacterIdFromSearch()));

			const hash = window.location.hash;
			if (hash && hash.length > 1) {
				window.requestAnimationFrame(() => {
					const target = document.getElementById(hash.slice(1));
					if (target) {
						target.scrollIntoView();
					}
				});
			}
		}

		window.addEventListener("hashchange", syncFromLocation);
		window.addEventListener("popstate", syncFromLocation);
		return () => {
			window.removeEventListener("hashchange", syncFromLocation);
			window.removeEventListener("popstate", syncFromLocation);
		};
	}, []);

	const selectCharacter = useCallback(
		(next: Character | NomiBotCharacter, options?: { scrollToStage?: boolean }) => {
			const resolved = typeof next === "string" ? getCharacterById(next) : next;
			setCharacter(resolved);
			replaceCharacterSearchParam(resolved.id);

			if (options?.scrollToStage) {
				const stage = document.querySelector(".hero");
				if (stage && stage.getBoundingClientRect().top < 0) {
					stage.scrollIntoView();
				}
			}
		},
		[],
	);

	const characterIndex = Math.max(
		0,
		roster.findIndex((item) => item.id === character.id),
	);

	const stepCharacter = useCallback(
		(delta: -1 | 1) => {
			const nextIndex = (characterIndex + delta + roster.length) % roster.length;
			selectCharacter(roster[nextIndex]);
		},
		[characterIndex, selectCharacter],
	);

	return {
		character,
		characterIndex,
		selectCharacter,
		stepCharacter,
	};
}
