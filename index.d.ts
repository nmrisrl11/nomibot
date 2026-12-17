import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode } from "react";

export type NomiBotCoreCharacter =
	| "twig"
	| "pixel"
	| "byte"
	| "sprite"
	| "glitch"
	| "cache"
	| "patch"
	| "voxel"
	| "echo"
	| "kernel"
	| "syntax"
	| "dash"
	| "orbit"
	| "proxy"
	| "vector"
	| "bug"
	| "flux";

export type NomiBotThemedCharacter =
	| "crown"
	| "folio"
	| "hex"
	| "prism"
	| "rune"
	| "veil"
	| "ember"
	| "brew"
	| "wick"
	| "mimic"
	| "briar"
	| "quill"
	| "spore"
	| "lute"
	| "slime"
	| "dice"
	| "anvil"
	| "golem"
	| "sands"
	| "moth"
	| "crema"
	| "dial"
	| "slot"
	| "snap"
	| "spool"
	| "toast"
	| "bell"
	| "whirl"
	| "lumi"
	| "kettle"
	| "gram"
	| "wash"
	| "keys"
	| "post"
	| "bento"
	| "cord"
	| "twist"
	| "tally"
	| "seam"
	| "globe"
	| "flare"
	| "hatch"
	| "lander"
	| "relay"
	| "scout"
	| "zenith"
	| "cosmo"
	| "halo"
	| "comet"
	| "dock"
	| "nova"
	| "void"
	| "luna"
	| "radar"
	| "gyro"
	| "probe"
	| "glide"
	| "quasar"
	| "crater"
	| "nebula"
	| "acorn"
	| "cloud"
	| "petal"
	| "pebble"
	| "breeze"
	| "frost"
	| "dew"
	| "pine"
	| "fern"
	| "hive"
	| "sunny"
	| "brook"
	| "maple"
	| "clover"
	| "cactus"
	| "bamboo"
	| "willow"
	| "moss"
	| "tulip"
	| "amber"
	| "beacon"
	| "buoy"
	| "helm"
	| "naut"
	| "sub"
	| "jelly"
	| "pearl"
	| "anchor"
	| "coral"
	| "squid"
	| "crab"
	| "bottle"
	| "whale"
	| "shell"
	| "otter"
	| "shark"
	| "manta"
	| "puffer"
	| "kelp"
	| "conch"
	| "boba"
	| "mochi"
	| "ramen"
	| "matcha"
	| "bao"
	| "donut"
	| "honey"
	| "berry"
	| "waffle"
	| "scoop"
	| "nori"
	| "pie"
	| "latte"
	| "scone"
	| "flan"
	| "cocoa"
	| "bagel"
	| "muffin"
	| "taco"
	| "sushi"
	| "cab"
	| "claw"
	| "kart"
	| "pawn"
	| "pin"
	| "token"
	| "juke"
	| "mecha"
	| "cube"
	| "card"
	| "yoyo"
	| "boom"
	| "joy"
	| "brick"
	| "paddle"
	| "medal"
	| "domino"
	| "gacha"
	| "dart"
	| "plush"
	| "brush"
	| "ink"
	| "clay"
	| "crane"
	| "ruler"
	| "film"
	| "lens"
	| "yarn"
	| "chalk"
	| "stamp"
	| "washi"
	| "easel"
	| "swatch"
	| "nib"
	| "kiln"
	| "loom"
	| "press"
	| "spray"
	| "sketch"
	| "carve"
	| "loco"
	| "tram"
	| "vespa"
	| "blimp"
	| "ferry"
	| "taxi"
	| "metro"
	| "prop"
	| "wagon"
	| "bike"
	| "heli"
	| "cable"
	| "tuktuk"
	| "canoe"
	| "sled"
	| "drift"
	| "signal"
	| "trunk"
	| "pass"
	| "jeep"
	| "floppy"
	| "modem"
	| "pager"
	| "crt"
	| "chip"
	| "laser"
	| "drone"
	| "visor"
	| "coil"
	| "servo"
	| "reel"
	| "vault"
	| "node"
	| "volt"
	| "holo"
	| "sentry"
	| "scan"
	| "plug"
	| "cell"
	| "term";

export type NomiBotCharacter = NomiBotCoreCharacter | NomiBotThemedCharacter;

export interface NomiBotProfile {
	readonly name: string;
	readonly trait: string;
	readonly accent: string;
	readonly shade: string;
	readonly eyes: string;
	readonly personality: string;
	readonly actions: string;
	readonly hello: string;
	readonly tap: string;
	readonly signature: string;
	readonly badge: string;
	readonly lift?: (frame: number) => number;
}

export interface NomiBotHead {
	readonly neutral: string;
	readonly shell?: "round" | "square" | 1;
	readonly moving?: number;
	readonly gear: readonly (readonly [number, number, string, boolean?])[];
}

export interface NomiBotSignatureContext {
	readonly f: number;
	readonly pulse: number;
	readonly beat: number;
	put(x: number, y: number, pattern: string, mirror?: boolean): void;
	part(dx: number, dy: number): void;
}

export interface NomiBotDefinition {
	readonly profile: NomiBotProfile;
	readonly head: NomiBotHead;
	animate(ctx: NomiBotSignatureContext): void;
}

export type NomiBotProps = Omit<
	HTMLAttributes<HTMLElement>,
	"children" | "dangerouslySetInnerHTML"
> & {
	character?: NomiBotCharacter | NomiBotDefinition;
	credit?: ReactNode;
	creditClassName?: string;
	creditStyle?: CSSProperties;
	showCredit?: boolean;
	paused?: boolean;
	seasonal?: boolean;
};

export declare function registerBot(bot: NomiBotDefinition): Set<string> | undefined;
export declare function registerBots(
	bots: NomiBotDefinition | readonly NomiBotDefinition[],
): Set<string> | undefined;
export declare function NomiBot(props?: NomiBotProps): ReactElement;
export default NomiBot;
