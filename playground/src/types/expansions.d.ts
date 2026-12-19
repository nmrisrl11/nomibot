declare module "../../../expansions/*.js" {
	export type ExpansionCharacterSource = import("../../../index").NomiBotDefinition & {
		readonly design?: string;
		readonly motion?: string;
	};

	const exportsMap: Record<string, readonly ExpansionCharacterSource[]>;
	export const {
		camping,
		exploration,
		survival,
		extreme,
		civilizations,
		archaeology,
		wonders,
		instruments,
		performance,
		photography,
		festivals,
		holidays,
		traditions,
		cuisine,
		desserts,
		fruits,
		vegetables,
		systems,
		browsers,
		communication,
		productivity,
		dinosaurs,
		science,
		weather,
		celestial,
		minerals,
		formations,
		volcanoes,
		fossils,
		robotics,
		machinery,
		construction,
		energy,
		databases,
		observability,
		mythology,
		haunted,
		sports,
		professions,
		mammals,
		birds,
		insects,
		reptiles,
	}: typeof exportsMap;
}
