import { CATALOG } from "@/lib/catalog";
import { COLLECTIONS_META, PACKAGES } from "@/lib/catalog.generated";
import type {
	BundledCollection,
	CollectionMeta,
	CompanionCollection,
	CompanionId,
	ExpansionCollection,
	PackageMeta,
	PackageSlug,
} from "@/types/playground";

export { COLLECTIONS_META, PACKAGES };
export type {
	BundledCollection,
	CollectionMeta,
	CompanionCollection,
	ExpansionCollection,
	PackageMeta,
	PackageSlug,
};

export type ThemeCollection = BundledCollection;
export type LoadableCollection = Exclude<CompanionCollection, "Core">;

export const COLLECTIONS: readonly CompanionCollection[] = COLLECTIONS_META.map((c) => c.name);

export const BASE_COLLECTIONS: readonly CompanionCollection[] = COLLECTIONS_META.filter(
	(c) => c.packageSlug === "nomibot",
).map((c) => c.name);

export const THEME_COLLECTIONS: readonly BundledCollection[] = COLLECTIONS_META.filter(
	(c): c is CollectionMeta & { name: BundledCollection } => c.kind === "bundled",
).map((c) => c.name);

export const EXPANSION_COLLECTIONS: readonly ExpansionCollection[] = COLLECTIONS_META.filter(
	(c): c is CollectionMeta & { name: ExpansionCollection } => c.kind === "expansion",
).map((c) => c.name);

export const LOADABLE_COLLECTIONS: readonly LoadableCollection[] = COLLECTIONS_META.filter(
	(c): c is CollectionMeta & { name: LoadableCollection } => c.name !== "Core",
).map((c) => c.name);

export const EXPANSION_PACKAGES: readonly PackageMeta[] = PACKAGES.filter(
	(pkg) => pkg.kind === "expansion",
);

const collectionMetaByName = new Map<CompanionCollection, CollectionMeta>(
	COLLECTIONS_META.map((meta) => [meta.name, meta]),
);

const packageMetaBySlug = new Map<PackageSlug, PackageMeta>(PACKAGES.map((pkg) => [pkg.slug, pkg]));

const collectionById = new Map<CompanionId, CompanionCollection>(
	CATALOG.map((character) => [character.id, character.collection]),
);

export function collectionMetaFor(name: CompanionCollection): CollectionMeta {
	return collectionMetaByName.get(name) ?? COLLECTIONS_META[0];
}

export function packageMetaFor(slug: PackageSlug): PackageMeta {
	return packageMetaBySlug.get(slug) ?? PACKAGES[0];
}

export function collectionSlug(name: CompanionCollection): string {
	return collectionMetaFor(name).slug;
}

export function collectionFor(id: CompanionId): CompanionCollection {
	return collectionById.get(id) ?? "Core";
}

export function collectionMetaForId(id: CompanionId): CollectionMeta {
	return collectionMetaFor(collectionFor(id));
}

export function packageForId(id: CompanionId): PackageMeta {
	return packageMetaFor(collectionMetaForId(id).packageSlug);
}
