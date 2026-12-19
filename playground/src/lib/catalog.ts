import { COLLECTIONS_META, COMPACT_CATALOG, HOST_VERSION } from "@/lib/catalog.generated";
import type { Character } from "@/types/playground";

export { HOST_VERSION };

export const CATALOG: readonly Character[] = COMPACT_CATALOG.map(
	([id, name, personality, signature, trait, collectionIndex]) => {
		const meta = COLLECTIONS_META[collectionIndex];
		return {
			id,
			name,
			personality,
			signature,
			trait,
			collection: meta.name,
			packageSlug: meta.packageSlug,
			exportName: id === "void" ? "voidBot" : id,
			kind: meta.kind,
		};
	},
);
