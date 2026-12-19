import { type DetailedHTMLProps, type HTMLAttributes, useSyncExternalStore } from "react";
import { getCollectionStatus, getRosterVersion, subscribeRoster } from "@/lib/bot-runtime";
import type { CompanionCollection } from "@/lib/collections";
import type { CollectionLoadStatus, CompanionId, Robot } from "@/types/playground";

export {
	animations,
	Bot,
	ensureCharacterLoaded,
	findBot,
	getCharacterById,
	getCharacterIndex,
	getCollectionStatus,
	getExpansionDescription,
	isCharacterLoaded,
	loadCollection,
	loadCollections,
	normalizeMood,
	retryCollection,
	roster,
	visits,
} from "@/lib/bot-runtime";

type ElementProps<T extends HTMLElement> = DetailedHTMLProps<HTMLAttributes<T>, T> & {
	character?: CompanionId;
	paused?: string;
	seasonal?: string;
	mode?: string;
	credit?: string;
	"hide-credit"?: string;
};

declare module "react" {
	namespace JSX {
		interface IntrinsicElements {
			"nomi-bot": ElementProps<Robot>;
			"nomi-footer": ElementProps<HTMLElement>;
		}
	}
}

export function useRosterVersion(): number {
	return useSyncExternalStore(subscribeRoster, getRosterVersion, getRosterVersion);
}

export function useCollectionStatus(collection: CompanionCollection): CollectionLoadStatus {
	return useSyncExternalStore(
		subscribeRoster,
		() => getCollectionStatus(collection),
		() => getCollectionStatus(collection),
	);
}
