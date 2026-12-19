declare module "*/src/element.js" {
	const element: undefined;
	export default element;
}

declare module "*/src/collections/packs/*.js" {
	export const bots: readonly import("../../../index").NomiBotDefinition[];
}
