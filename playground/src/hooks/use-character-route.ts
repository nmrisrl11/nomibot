import { useCallback, useEffect, useState } from "react";
import { getCharacterById, roster } from "@/lib/bot";
import {
	getCharacterIdFromSearch,
	getRouteViewFromHash,
	replaceCharacterSearchParam,
} from "@/lib/storage";
import type { Character, NomiBotCharacter, RouteView } from "@/types/playground";

export interface UseCharacterRouteResult {
	view: RouteView;
	character: Character;
	characterIndex: number;
	selectCharacter: (
		next: Character | NomiBotCharacter,
		options?: { scrollToStage?: boolean },
	) => void;
	stepCharacter: (delta: -1 | 1) => void;
}

export function useCharacterRoute(): UseCharacterRouteResult {
	const [view, setView] = useState<RouteView>(() => getRouteViewFromHash());
	const [character, setCharacter] = useState<Character>(() =>
		getCharacterById(getCharacterIdFromSearch()),
	);

	useEffect(() => {
		document.title =
			view === "gallery" ? "Visitor gallery — NomiBot" : `Meet ${character.name} — NomiBot`;
	}, [view, character.name]);

	useEffect(() => {
		function syncFromLocation() {
			const nextView = getRouteViewFromHash();
			setView(nextView);
			setCharacter(getCharacterById(getCharacterIdFromSearch()));

			if (window.location.hash === "#install-guide") {
				window.requestAnimationFrame(() => {
					document.querySelector("#install-guide")?.scrollIntoView();
				});
			} else {
				window.scrollTo(0, 0);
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
		view,
		character,
		characterIndex,
		selectCharacter,
		stepCharacter,
	};
}
