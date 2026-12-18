import { character } from "../shared/character.js";

export const weather = [
	character({
		name: "Funnel",
		trait: "Tornado",
		personality: "Headstrong",
		signature: "Twister touchdown",
		colors: "a19ac6 534a71 ffe486",
		face: 4,
		actions: "shake hop walk",
		tap: "excited",
		badge: "vvvv/.vv.",
		design: "Broad violet funnel tapering to a bent tip",
		motion: "The funnel snakes down to a spinning dust ring",
		moving: 0,
		gear: [
			[
				7,
				2,
				"kkkkkkkkkkkkkkkkkk/.khbbsssssssssssk/..kkkkkbbbbkkkkk/....kvvvvvvvvk/.....ksssssk/......kbbbk/.......ksk/......ksk/......kk",
			],
		],
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.5)), Math.floor(f / 14));
			put(9 + (f % 5), 12, beat ? "t.t..t/.ltt" : "..t.tt/t..tl");
		},
	}),
	character({
		name: "Brume",
		trait: "Valley fog",
		personality: "Reserved",
		signature: "Mist curtain",
		colors: "b7d6ce 698586 fff5ab",
		face: 8,
		actions: "shy nap look",
		tap: "shy",
		badge: "bwwb/wwww",
		design: "Two dark peaks behind banks of pale mist",
		motion: "Three mist banks slide past the peaks at different speeds",
		gear: [
			[
				5,
				4,
				".....k........k/....kwk......kwk/...kwwsk....kwwsk/..kssask...kssask/.kssaaask.kssaassk/ksssaaaassssaaaasssk/kkkkkkkkkkkkkkkkkkkkk",
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) put((f * (i + 1)) % 14, 7 + i * 3, "..wwwwww..wwwww/hhhhhhhhhh");
		},
	}),
	character({
		name: "Bolt",
		trait: "Forked lightning",
		personality: "Audacious",
		signature: "Fork flash",
		colors: "8969cd 41346d ffff92",
		face: 12,
		actions: "debug hop shake",
		tap: "excited",
		badge: "yvvv/vyyv",
		design: "A jagged gold bolt in a violet storm bank",
		motion: "A second fork leaps sideways in two flashes",
		gear: [
			[
				6,
				2,
				".....kkkkk/...kkbssssk/...ksssvvvkkk/.kkvvyyyyssssk/kvvvvyyyvvvvvvk/kkkkkyyyyykkkkk/.....yy/....yy/...y",
			],
		],
		animate({ f, put }) {
			const t = f % 20;
			if (t >= 7 && t <= 14) {
				put(15, 6, t < 10 ? "yh/.yy/..yh/.yyyy/....yh/.....y" : "hh/.hy/..hh/.hhhh/....hy/.....h");
				put(20, 9, "yy/.yy/..yh/...y");
			} else put(20, 4 + Math.floor(t / 6), "v.v/.v");
		},
	}),
	character({
		name: "Hailer",
		trait: "Hailstorm",
		personality: "Unflinching",
		signature: "Ice pellet bounce",
		colors: "75bcdf 486591 ffffff",
		face: 0,
		actions: "catch proud shake",
		tap: "wink",
		badge: "whwh/.cc.",
		design: "Faceted ice pellets on a dented blue roof",
		motion: "Hail ricochets off alternating eaves",
		gear: [
			[
				5,
				6,
				"...kk...kkk...kk/...kwk.kwhk..kck/....kkkkkkkkkkk/...khaaaaaaaaadkk/.kkddddddddddddddkk/kkkkkkkkkkkkkkkkkkkkkk",
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 7) % 18;
				put(
					5 + i * 7 + Math.floor(t / 5),
					t < 9 ? t : 8 - Math.round(4 * Math.sin((t - 9) * 0.35)),
					"wh/bc",
				);
			}
		},
	}),
	character({
		name: "Brolly",
		trait: "Wind-driven rain",
		personality: "Playful",
		signature: "Umbrella inversion",
		colors: "ffb84d bf5d49 b2ffff",
		face: 9,
		actions: "wave hop dance",
		tap: "love",
		badge: "yyoc/.c.c",
		design: "A striped amber umbrella with a hooked handle",
		motion: "A gust flips the canopy inside out before it snaps back",
		moving: 0,
		gear: [
			[
				5,
				2,
				"..........k/.......kkky/...kkkkyaay/..kaaawwaay/.kaaawwwaay/kaaawwwwaay/kkk..kkkk.k",
				true,
			],
			[15, 7, "kt/kt/kt..k/ktkkk/.ttt"],
		],
		animate({ f, beat, put, part }) {
			if (f < 10 || f > 26) part(0, beat);
			else
				put(
					5,
					2 + beat,
					"kk/kak/.kawkk..kkk/..kaawwwaay/...kkawwaay/.....kkkaay/........kkk",
					true,
				);
			for (let i = 0; i < 5; i++) {
				const t = (f + 3 * i) % 12;
				put(6 + 5 * i - Math.floor(t / 2), t, ".u/m");
			}
		},
	}),
	character({
		name: "Cirque",
		trait: "Tropical cyclone",
		personality: "Resolute",
		signature: "Spiral eyewall",
		colors: "59c2bc 32669a ffeaa0",
		face: 6,
		actions: "shake stretch nod",
		tap: "dance",
		badge: "cc.c/.ccc",
		design: "Curved white bands around a deep teal eye",
		motion: "Two arms curl around a still center",
		gear: [
			[
				7,
				1,
				".......wwwwwwww/....wwwm/..wwmmmwwww/..wmmww...ww/.wmmww.kk..ww/.ww..wwkk.wwm/..ww....wwmmw/...wwwwmmmmw/.........www/..wwwwwww",
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 16; i++) {
				const a = f * 0.21 + (i % 8) * 0.49 + (i >= 8 ? Math.PI : 0);
				put(
					15 + Math.round((3 + (i % 8)) * Math.cos(a)),
					5 + Math.round((2 + (i % 8) / 3) * Math.sin(a)),
					"mh",
				);
			}
		},
	}),
	character({
		name: "Dusty",
		trait: "Dust storm",
		personality: "Rugged",
		signature: "Ochre wall",
		colors: "d59550 854335 fff4aa",
		face: 2,
		actions: "walk shake look",
		tap: "wink",
		badge: "roro/rrrr",
		design: "A russet wall of dust rolling over dunes",
		motion: "A gritty curtain sweeps sideways",
		gear: [
			[
				4,
				3,
				"....kkkk/..kktlltk/.ktlltttk/ktlttttttkkk/ktotttttttttkk/kkttttttoooottkkkk/.kkkttttttttttttttkkk/...kkkkkkkkkkkkkkkkkk",
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 7; i++) put((f + i * 3) % 25, 6 + (i % 5), i % 2 ? "t..l" : "o.tt");
		},
	}),
	character({
		name: "Zephyr",
		trait: "Sea breeze front",
		personality: "Leisurely",
		signature: "Coastal ribbon",
		colors: "65cedc 3776a0 ffffbe",
		face: 11,
		actions: "walk stretch wave",
		tap: "wave",
		badge: "ccww/wwcc",
		design: "A blue and white windsock on a slim mast",
		motion: "The sock straightens and its tail ripples",
		moving: 0,
		gear: [
			[
				8,
				4,
				"kk.kkkkkk/ktkwwmmwwkk/ktkwwmmwwmmkk/ktkwwmmwwmmwwk/ktkkkkkkkmmwwk/ktk......kkkkk/ktk/ktk",
			],
		],
		animate({ f, pulse, put }) {
			put(8, 4, "kk/ktk/ktk/ktk/ktk/ktk/ktk/ktk");
			for (let i = 0; i < 11 + 2 * pulse; i++) {
				const y = 5 + Math.round((i * (4 - pulse)) / 17 + Math.sin(i * 0.5 - f * 0.4));
				put(11 + i, y, i % 6 < 3 ? "k/m/m/k" : "k/w/w/k");
			}
		},
	}),
	character({
		name: "Flurry",
		trait: "Blizzard",
		personality: "Tireless",
		signature: "Whiteout gust",
		colors: "9abaf5 5575b5 fff29c",
		face: 7,
		actions: "shake walk stretch",
		tap: "shy",
		badge: "ww.w/w.ww",
		design: "A heavy cobalt hood with drifting snow ridges",
		motion: "White streaks race across the hood",
		gear: [
			[
				5,
				4,
				".......wwww/.....wwhhhh/..wwwhhwwww/.whhwwaaaaa/whwwaaaaaad/wwaadddddda/waaddkkkkkk/kakk",
				true,
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 7; i++)
				put(26 - ((f * 2 + i * 5) % 27), 3 + i * 2, i % 2 ? "ww.h" : "hh");
		},
	}),
	character({
		name: "Mirage",
		trait: "Heat haze",
		personality: "Dreamy",
		signature: "Shimmer road",
		colors: "ef8566 a44d60 ffffba",
		face: 10,
		actions: "nap shy look",
		tap: "love",
		badge: "o..y/.yo.",
		design: "Pale desert sun over a wavering copper horizon",
		motion: "Three heat columns distort the horizon",
		gear: [
			[
				6,
				4,
				".......yyyy/......yhhhhy/......yoooyy/.......yoyy/...ttttttttttttt/kkkkkkkkkkkkkkkkkkkk/koddddddddddddddddok",
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 3; i++)
				for (let j = 0; j < 6; j++)
					put(8 + 7 * i + Math.round(Math.sin(f * 0.4 + i + j)), j + 1, j % 2 ? "o" : "y");
		},
	}),
	character({
		name: "Ribbon",
		trait: "Double rainbow",
		personality: "Hopeful",
		signature: "Second arch",
		colors: "f38ac7 975081 fff593",
		face: 13,
		actions: "love dance wave",
		tap: "love",
		badge: "ryoc/ocvv",
		design: "A chunky four-color arch with cloud feet",
		motion: "A second arch traces the outer rim",
		gear: [
			[
				5,
				4,
				"........rrr/.....rrryyy/...rryygggg/..ryyggmmmm/.ryggmm/.rygm/rygm/rygm/wwwwww",
				true,
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < Math.min(14, f); i++) {
				const y = 1 + Math.round((13 - i) ** 2 / 17);
				put(2 + i, y, "v/m", true);
			}
		},
	}),
	character({
		name: "Sleet",
		trait: "Freezing rain",
		personality: "Cautious",
		signature: "Glaze over",
		colors: "8fafe0 45547e c2ffff",
		face: 14,
		actions: "sit look nod",
		tap: "shy",
		badge: ".c.c/wwww",
		design: "An icy copper rail with pointed icicles",
		motion: "Drops freeze into lengthening icicles",
		gear: [[5, 5, ".hwwwhwwhhhh/ktottttttto/kkkkkkkkkkk/.ww..w.w..w/.c...c....c", true]],
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) {
				const t = (f + 8 * i) % 27,
					x = 6 + i * 4;
				if (t < 8) put(x, Math.floor(t / 2), "u/c", true);
				const length = Math.max(0, Math.floor((t - 6) / 4));
				put(x, 9, "uc/".repeat(length) + "h", true);
			}
		},
	}),
	character({
		name: "Front",
		trait: "Cold front",
		personality: "Decisive",
		signature: "Boundary sweep",
		colors: "598ade 345090 fffff6",
		face: 0,
		actions: "walk proud nod",
		tap: "wave",
		badge: "ccrr/ccpp",
		design: "A miniature weather chart with blue triangles",
		motion: "A line of cool air pushes the warm zone aside",
		moving: 0,
		gear: [
			[9, 4, "a/aa/aaa/a/aa/aaa"],
			[
				6,
				3,
				"kkkkkkkkkkkkkkkkkkkk/khwwwwwwwwwwwwwwwwhk/kwggggwwwwggwwwwwgwk/kwwgggwwgggggwwgggwk/kwwwwgggggggwwwwggwk/kwggggwwwwwwwwwwwwwk/kwwwwwwwwwwwwwwwwwwk/kkkkkkkkkkkkkkkkkkkk",
			],
		],
		animate({ f, put }) {
			const x = 8 + Math.floor(f / 3);
			put(x, 4, "a/aa/aaa/a/aa/aaa");
			if (x < 18) put(x + 4, 5, "r/rr/r");
		},
	}),
	character({
		name: "Corona",
		trait: "Solar halo",
		personality: "Serene",
		signature: "Halo bloom",
		colors: "edb460 ab645c fff9cc",
		face: 9,
		actions: "love nod nap",
		tap: "love",
		badge: ".yy./.yy.",
		design: "Soft pearl ring surrounding a gold sun",
		motion: "A luminous outer ring grows and fades",
		gear: [
			[
				8,
				1,
				".....wwwwww/...ww......ww/..w...yy.....w/.w...yhyy.....w/.w..yyyyyy....w/.w...yyyy.....w/..w...yy.....w/...ww......ww/.....wwwwww",
			],
		],
		animate({ f, pulse, beat, put }) {
			for (let i = 0; i < 20; i++) {
				const a = i * 0.314 + f * 0.04;
				put(
					15 + Math.round((8 + pulse) * Math.cos(a)),
					5 + Math.round(5 * Math.sin(a)),
					f > 31 ? "b" : beat ? "ww" : "yy",
				);
			}
		},
	}),
	character({
		name: "Updraft",
		trait: "Thermal updraft",
		personality: "Buoyant",
		signature: "Thermal spiral",
		colors: "e68759 904e50 fffcb7",
		face: 1,
		actions: "hop walk stretch",
		tap: "excited",
		badge: ".o.y/oyoy",
		design: "An amber column with a dark gliding bird",
		motion: "A bird rides a warm spiral upward",
		moving: 0,
		gear: [
			[12, 4, "kb.....bk/..kb.bk/...kkk"],
			[9, 8, "..oyyyoooo/oooooyyyyyooo/.kkkkkkkkkkk"],
		],
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(6 * Math.sin(f * 0.25)), 4 - Math.floor(f / 5));
			put(10 + Math.floor(pulse / 2), 7 - beat, "o..oyy....o");
		},
	}),
	character({
		name: "Vortex",
		trait: "Waterspout",
		personality: "Spirited",
		signature: "Sea spray lift",
		colors: "39aed6 266087 a5fffa",
		face: 5,
		actions: "dance hop catch",
		tap: "dance",
		badge: "ccwc/wwcc",
		design: "A narrow blue spout above crested water",
		motion: "Twin spray jets spiral up the column",
		gear: [
			[
				6,
				2,
				"....bbbbbbbbbbbb/......wccccccw/........mccm/.........mw/.........wm/........mc/..ww....cm....ww/.whwm..mwwm..mwhw/mccccccccccccccccccm",
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 6; i++)
				put(15 + Math.round(4 * Math.cos(i + f * 0.33)), 10 - ((f + i * 2) % 11), "h/m");
		},
	}),
	character({
		name: "Hushy",
		trait: "Temperature inversion",
		personality: "Quiet",
		signature: "Trapped mist",
		colors: "aa9cbf 5f5578 ffe199",
		face: 10,
		actions: "nap look shy",
		tap: "shy",
		badge: "ooyo/wwcw",
		design: "A warm peach cap over a shallow fog bowl",
		motion: "Mist rises and flattens against the warm layer",
		gear: [
			[
				5,
				4,
				".oooooooooooooooooooo/..yyyyyyyyyyyyyyyyyy/k....................k/.k..................k/..kka............akk/....kkkaaaaaaaakkk/.......kkkkkkkk",
			],
		],
		animate({ pulse, beat, put }) {
			put(7 + beat, 9 - Math.min(3, pulse), pulse > 2 ? "wwwwwwwwwwwwwwwwww" : "...wwww....www");
		},
	}),
	character({
		name: "Virga",
		trait: "Evaporating rain",
		personality: "Elusive",
		signature: "Vanishing veils",
		colors: "ad8acf 6b528d ffe2cc",
		face: 3,
		actions: "shy look walk",
		tap: "wink",
		badge: "v.vv/.v..",
		design: "A lilac cloud base with fine falling veils",
		motion: "Rain streaks shorten and disappear in midair",
		gear: [
			[
				6,
				2,
				"......bbbbbbb/..bbbwwwwwwwwbbb/.bwwbbbbbbbbbbbbbb/bbbbbbbbbbbbbbbbbbbb/...v..v...v..v/...v......v",
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 5; i++) {
				const t = (f + i * 4) % 18;
				if (t < 13)
					put(8 + 3 * i + Math.floor(t / 5), 6 + Math.floor(t / 2), t < 7 ? "v/av/a/v" : "b/v");
			}
		},
	}),
	character({
		name: "Tempest",
		trait: "Supercell thunderstorm",
		personality: "Intense",
		signature: "Anvil buildup",
		colors: "796d94 413959 ffd777",
		face: 4,
		actions: "proud shake debug",
		tap: "excited",
		badge: "ssbs/.ssk",
		design: "A flat anvil cloud with a layered dark tower",
		motion: "A new tower rises and lights up from within",
		moving: 0,
		gear: [
			[
				5,
				4,
				".kkkkkkkkkkkkkkkkkkkkk/kbbwwwwwbbbbbbbbbbbbk/.kkbbbssssssbbkkkkk/....kkbbsssssk/.....ksssssssk/....kkbsssssskk/...kkkkkkkkkkkkk",
			],
		],
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(11, 5 - pulse, beat ? "..bbb/.bbbbb/bbbbbbb" : "..www/.wwbbb/bbybbbb");
			if (f % 9 < 2) put(13, 8, "yy/.y/y");
		},
	}),
	character({
		name: "Mizzle",
		trait: "Monsoon onset",
		personality: "Bountiful",
		signature: "First downpour",
		colors: "45858c 305468 aaffbf",
		face: 15,
		actions: "wave love hop",
		tap: "love",
		badge: "cwcw/oooo",
		design: "A tiled green roof with a tiny rain gauge",
		motion: "Rain fills a gauge as shoots emerge",
		gear: [
			[
				6,
				5,
				".........gg/.......ggllgg/.....ggllggllgg/...ggllggllggllgg/.ggllggllggllggllgg/kkkkkkkkkkkkkkkkkkkk",
			],
			[25, 14, "w..w/w..w/w..w/w..w/w..w/wwww"],
		],
		animate({ f, beat, put }) {
			for (let i = 0; i < 5; i++) put(i * 5 + 4, (f + 3 * i) % 10, "m/c");
			for (let j = 0; j < Math.floor(f / 8); j++) put(26, 18 - j, "cc");
			if (f > 20) put(2, 21 - beat, "g.g/.g/.g");
		},
	}),
];
