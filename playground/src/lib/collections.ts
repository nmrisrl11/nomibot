import type { Character } from "@/types/playground";

export type CompanionCollection = "Core" | "Fantasy" | "Everyday" | "Space";

export const THEME_COLLECTIONS = ["Fantasy", "Everyday", "Space"] as const;
export type ThemeCollection = (typeof THEME_COLLECTIONS)[number];

export const COLLECTIONS: readonly CompanionCollection[] = ["Core", ...THEME_COLLECTIONS];

const THEME_COLLECTION_IDS: Readonly<Record<ThemeCollection, readonly string[]>> = {
	Fantasy: ["crown", "folio", "hex", "prism", "rune", "veil"],
	Everyday: ["crema", "dial", "slot", "snap", "spool", "toast"],
	Space: ["flare", "hatch", "lander", "relay", "scout", "zenith"],
};

const collectionById = new Map<string, CompanionCollection>(
	THEME_COLLECTIONS.flatMap((name) => THEME_COLLECTION_IDS[name].map((id) => [id, name] as const)),
);

export function collectionFor(id: string): CompanionCollection {
	return collectionById.get(id.toLowerCase()) ?? "Core";
}

export function groupByCollection(
	characters: readonly Character[],
	collections: readonly CompanionCollection[] = COLLECTIONS,
): readonly (readonly [CompanionCollection, readonly Character[]])[] {
	const grouped = new Map<CompanionCollection, Character[]>(collections.map((name) => [name, []]));
	for (const character of characters) {
		const bucket = grouped.get(collectionFor(character.id));
		if (bucket) {
			bucket.push(character);
		}
	}
	return collections.map((name) => [name, grouped.get(name) ?? []] as const);
}
