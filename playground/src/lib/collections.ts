import * as fantasy from "../../../packs/fantasy";
import * as everyday from "../../../packs/everyday";
import * as space from "../../../packs/space";

type PackIds = Record<keyof typeof fantasy | keyof typeof everyday | keyof typeof space, true>;
declare module "../../../index" {
	interface NomiBotPacks extends PackIds {}
}

export const groups = Object.entries({
	Fantasy: Object.values(fantasy),
	Everyday: Object.values(everyday),
	Space: Object.values(space),
});

const collectionById = new Map(
	groups.flatMap(([name, bots]) => bots.map((bot) => [bot.name.toLowerCase(), name] as const)),
);

export function packFor(id: string) {
	return collectionById.get(id);
}
