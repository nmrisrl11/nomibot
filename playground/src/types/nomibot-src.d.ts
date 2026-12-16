declare module "*/src/profiles.js" {
	export interface RawVisitorProfile {
		name: string;
		trait: string;
		accent: string;
		shade: string;
		eyes: string;
		personality: string;
		actions: string;
		hello: string;
		tap: string;
		signature: string;
		badge: string;
	}

	export const visitors: readonly RawVisitorProfile[];
}

declare module "*/src/sprites.js" {
	export const colors: Readonly<Record<string, string>>;
}
