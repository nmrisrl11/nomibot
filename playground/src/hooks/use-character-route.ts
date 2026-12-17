import { useCallback, useEffect, useState } from "react";
import { ensureCharacterLoaded, getCharacterById, getCharacterIndex, roster } from "@/lib/bot";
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
		let scrollRafId = 0;

		function syncFromLocation() {
			setCharacter(getCharacterById(getCharacterIdFromSearch()));

			const hash = window.location.hash;
			if (hash && hash.length > 1) {
				if (scrollRafId) {
					window.cancelAnimationFrame(scrollRafId);
				}
				scrollRafId = window.requestAnimationFrame(() => {
					scrollRafId = 0;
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
			if (scrollRafId) {
				window.cancelAnimationFrame(scrollRafId);
			}
			window.removeEventListener("hashchange", syncFromLocation);
			window.removeEventListener("popstate", syncFromLocation);
		};
	}, []);

	useEffect(() => {
		void ensureCharacterLoaded(character.id);
	}, [character.id]);

	const selectCharacter = useCallback(
		(next: Character | NomiBotCharacter, options?: { scrollToStage?: boolean }) => {
			const resolved = typeof next === "string" ? getCharacterById(next) : next;
			void ensureCharacterLoaded(resolved.id);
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

	const characterIndex = getCharacterIndex(character.id);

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
