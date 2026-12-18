import { character } from "../shared/character.js";

export const science = [
	character({
		name: "Bender",
		trait: "Light refraction",
		personality: "Perceptive",
		signature: "Bent beam",
		colors: "63cee3 30739f fff394",
		face: 0,
		actions: "inspect look nod",
		tap: "wink",
		badge: "cwwc/cccc",
		design: "A half-filled glass tank with a striped rim",
		motion: "A beam bends as it enters the water",
		gear: [
			[
				9,
				4,
				"kkkkkkkkkkkkkk/kh..........hk/kh..........hk/kh..........hk/khmmmmmmmmmmhk/kcccccccccccck/kcmcmcmcmcmcmk/kkkkkkkkkkkkkk",
			],
		],
		animate({ f, put }) {
			const x = 15 + Math.round(3 * Math.sin(f * 0.16));
			for (let i = 0; i < 7; i++) put(x + i - 6, 2 + i, "oy");
			put(x, 8, "hh/.yy/.yh/..yy");
		},
	}),
	character({
		name: "Polly",
		trait: "Magnetic attraction",
		personality: "Charming",
		signature: "Filings dance",
		colors: "fa6370 9c304c 92ffff",
		face: 9,
		actions: "catch love dance",
		tap: "love",
		badge: "r..r/rccr",
		design: "Red horseshoe magnet with polished tips",
		motion: "Iron filings jump to the poles",
		gear: [
			[
				8,
				4,
				"kkkkk......kkkkk/kwwbk......kbwwk/kaaak......kaaak/khaak......kaaak/khaak......kaaak/.kaakkkkkkkkaak/.kdaaaaaaaaadk/..kkddddddkkk/....kkkkkk",
			],
		],
		animate({ pulse, beat, put }) {
			for (let i = 0; i < 3; i++)
				put(6 + 2 * i, Math.max(1, 1 + i + Math.floor(pulse / 2)), beat ? "b/s" : "bs", true);
		},
	}),
	character({
		name: "Fizz",
		trait: "Acid-base reaction",
		personality: "Exuberant",
		signature: "Foam fountain",
		colors: "72dc86 318563 fff49d",
		face: 8,
		actions: "hop dance shake",
		tap: "excited",
		badge: "oo.o/ccoo",
		design: "A conical vessel full of lime liquid",
		motion: "Foam bubbles rise and burst",
		gear: [
			[6, 10, "kkk/kogk/kggk/.kk", true],
			[
				9,
				4,
				"....kkkkkk/....kh..hk/....kh..hk/...khg.g.hk/..khgggggghk/.khggglgggghk/khgggggggggghk/kkkkkkkkkkkkkk",
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) {
				const y = (f + i * 5) % 12;
				put(12 + i * 3, 6 - Math.floor(y / 2), y > 8 ? ".g/g.h/.g" : ".g/ghg/.g");
			}
		},
	}),
	character({
		name: "Pendle",
		trait: "Pendulum motion",
		personality: "Methodical",
		signature: "Tick arc",
		colors: "c18e61 72444f ffe687",
		face: 2,
		actions: "nod type inspect",
		tap: "wave",
		badge: "yssy/.yy.",
		design: "Brass bob suspended from an oak frame",
		motion: "The bob swings along a circular arc",
		moving: 0,
		gear: [
			[14, 8, ".kk/kyyk/kyyk/.kk"],
			[
				6,
				1,
				".kkkkkkkkkkkkkkkkkk/kttttttttttttttttttk/kt................tk/kt................tk/kt................tk/kt................tk/kt................tk/kt................tk/kt................tk/kt................tk",
			],
		],
		animate({ f, put, part }) {
			const a = Math.sin((f * Math.PI) / 13) * 0.95;
			for (let i = 1; i < 7; i++)
				put(15 + Math.round(i * Math.sin(a)), 2 + Math.round(i * Math.cos(a)), "t");
			part(Math.round(7 * Math.sin(a)), Math.round(7 * Math.cos(a)) - 7);
		},
	}),
	character({
		name: "Helix",
		trait: "DNA replication",
		personality: "Collaborative",
		signature: "Strand unzip",
		colors: "b282e3 714790 9dffdf",
		face: 3,
		actions: "type look wave",
		tap: "dance",
		badge: "v..c/c..v",
		design: "Twisted violet and mint strands with gold rungs",
		motion: "Strands separate one rung at a time",
		gear: [
			[
				10,
				2,
				"vvyyyyyyyymm/.vv......mm/..vvyyyymm/...vv..mm/....vvmm/....mmvv/...mm..vv/..mmyyyyvv/.mm......vv/mmyyyyyyyyvv",
			],
		],
		moving: 0,
		animate({ f, put }) {
			const frontier = Math.min(f, 39 - f);
			for (let i = 0; i < 10; i++) {
				const x = 10 + Math.min(i, 9 - i);
				const shift = Math.max(0, Math.floor((frontier - i) / 2));
				if (!shift && !(i % 2)) put(x, 2 + i, "y".repeat(16 - x), true);
				put(x - shift, 2 + i, i < 5 ? "vv" : "mm");
				put(30 - x + shift, 2 + i, i < 5 ? "mm" : "vv");
			}
		},
	}),
	character({
		name: "Farad",
		trait: "Capacitor discharge",
		personality: "Impulsive",
		signature: "Plate spark",
		colors: "548ee9 3d4287 fff396",
		face: 4,
		actions: "shake debug hop",
		tap: "excited",
		badge: "kyyk/kcck",
		design: "Parallel copper plates and two blue terminals",
		motion: "Charge builds on the plates and arcs across the gap",
		gear: [[5, 3, "....kkk/....kyk/....kok/kkkkkok/ksssyok/kkkkkok/....kok/....kyk/....kkk", true]],
		animate({ f, beat, put }) {
			const n = Math.min(4, Math.floor(f / 4));
			if (f < 23) for (let i = 0; i < n; i++) put(9, 4 + 2 * i, "hh", true);
			if (f >= 12 && f < 23) put(12, 5, beat ? "yy...yyy/.yyyyy/..h" : "...hhh/hhhh.hhh/..y");
			if (f >= 23) put(11, 5 + beat, f < 30 ? "y/.y/y" : "b.b", true);
		},
	}),
	character({
		name: "Pollen",
		trait: "Brownian motion",
		personality: "Wandering",
		signature: "Molecule shuffle",
		colors: "ffd46a a36643 8cfff3",
		face: 13,
		actions: "walk look shy",
		tap: "shy",
		badge: "cyc./.ycy",
		design: "A clear specimen chamber dotted with gold particles",
		motion: "Three grains skip in irregular paths",
		gear: [
			[10, 6, "yy..oo..yy/yh..oy..yh"],
			[
				7,
				3,
				".kkkkkkkkkkkkkkkk/kwhhhhhhhhhhhhhhwk/kw..............wk/kw..............wk/kw..............wk/kw..............wk/kw..............wk/kwwwwwwwwwwwwwwwwk/.kkkkkkkkkkkkkkkk",
			],
		],
		moving: 0,
		animate({ f, put }) {
			for (let i = 0; i < 3; i++)
				put(
					10 + i * 4 + Math.round(Math.sin(f * 0.7 + i * 5)),
					6 + Math.round(1.5 * Math.cos(f * 0.9 + i)),
					i === 1 ? "oo/oy" : "yy/yh",
				);
		},
	}),
	character({
		name: "Echoid",
		trait: "Sound interference",
		personality: "Attentive",
		signature: "Crossing waves",
		colors: "df849c 924769 fffb94",
		face: 5,
		actions: "look nod dance",
		tap: "dance",
		badge: "ccpp/ppcc",
		design: "Two opposing pink sound horns",
		motion: "Wave fronts meet and brighten at the center",
		gear: [
			[3, 3, ".....kk/....kak/kkkkahk/kdaaahk/kdaaahk/kkkkahk/....kak/.....kk", true],
			[12, 10, "akakakak/kkkkkkkk"],
		],
		animate({ f, put }) {
			const t = f % 15;
			for (let i = 0; i < 2; i++) {
				const x = 10 + Math.floor(((t + i * 7) % 15) / 3);
				put(x, 4, "p/.c/.c/.c/p", true);
			}
			if (t >= 10) put(14, 3, ".yy/hhhh/.yy/hhhh/.yy");
		},
	}),
	character({
		name: "Capilla",
		trait: "Capillary action",
		personality: "Persistent",
		signature: "Wicking race",
		colors: "85daca 3d877f ffeea2",
		face: 10,
		actions: "stretch catch nod",
		tap: "wave",
		badge: "ccc./wwwc",
		design: "Three glass tubes of decreasing width in a blue basin",
		motion: "Liquid climbs each tube to a different height",
		gear: [
			[
				8,
				2,
				"b...b.b..b.b.b/b...b.b..b.b.b/b...b.b..b.b.b/b...b.b..b.b.b/b...b.b..b.b.b/b...b.b..b.b.b/kmmmmmmmmmmmmmk/kccccccccccccck/kkkkkkkkkkkkkkk",
			],
		],
		animate({ pulse, beat, put }) {
			for (let i = 0; i < 3; i++) {
				const height = Math.min(1 + i * 2, pulse + i);
				for (let j = 0; j <= height; j++)
					put([9, 15, 20][i], 7 - j, (j === height && beat ? "u" : "m").repeat(3 - i));
			}
		},
	}),
	character({
		name: "Newton",
		trait: "Gravitational acceleration",
		personality: "Curious",
		signature: "Orchard drop",
		colors: "acdb65 658544 fff6ad",
		face: 11,
		actions: "look inspect catch",
		tap: "wink",
		badge: "oooo/.rr.",
		design: "A crooked branch with a red apple",
		motion: "The apple accelerates downward and bounces once",
		moving: 0,
		gear: [
			[20, 4, "..tgg/.rrr/kphrr/krrrk/.kkk"],
			[6, 1, ".ggglgg...gglg/gglggggggggggggg/.gggttttttttttttt/..ttt/.tt/.tt/.tt/.tt/.tt/.tt"],
		],
		animate({ f, part }) {
			const y =
				f < 15
					? Math.floor((f * f) / 28)
					: f < 26
						? 8 - Math.round(4 * Math.sin(((f - 15) * Math.PI) / 11))
						: Math.round((8 * (39 - f)) / 13);
			part(0, y);
		},
	}),
	character({
		name: "Osmie",
		trait: "Osmosis",
		personality: "Diplomatic",
		signature: "Membrane tide",
		colors: "4fc9ba 247a8a fffccc",
		face: 8,
		actions: "wave love nod",
		tap: "love",
		badge: "c.kc/cckc",
		design: "Two water chambers divided by a dotted membrane",
		motion: "Water beads migrate across the divider",
		gear: [
			[
				7,
				4,
				"k.......k........k/k................k/k.......k........k/k................k/k.......k........k/kmmmmmmmmmmmmmmmmk/kccccccckcccccccck/kkkkkkkkkkkkkkkkkk",
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) put(9 + ((f + i * 5) % 14), 5 + i, "mc/mh");
			if (f >= 10) put(16, 8, f > 22 ? "mmmmmmmm/cccccccc" : "cccccccc");
		},
	}),
	character({
		name: "Ion",
		trait: "Electron transfer",
		personality: "Generous",
		signature: "Charge handoff",
		colors: "a89cff 5c54b3 fff8c6",
		face: 1,
		actions: "wave catch love",
		tap: "wave",
		badge: "vvcc/vvcc",
		design: "Purple and cyan atoms with opposite charge marks",
		motion: "A bright electron hops between atoms",
		gear: [
			[
				5,
				4,
				".kkk............kkk/kavvk..........kmmmk/kvhvk..........kmhmk/kvvvk..........kmmmk/.kkk............kkk",
			],
			[11, 10, "kvvvvvmmmk/kkkkkkkkkk"],
		],
		animate({ f, put }) {
			const t = Math.min(1, f / 23);
			const x = 8 + Math.round(14 * t),
				y = 5 - Math.round(4 * Math.sin(Math.PI * t));
			put(x, y, ".y/yhy/.y");
			if (f > 8) put(5, 9, ".h/hhh/.h");
			if (f > 18) put(24, 10, "hhh");
		},
	}),
	character({
		name: "Torsi",
		trait: "Elastic potential energy",
		personality: "Springy",
		signature: "Coil recoil",
		colors: "f99f60 9f4f42 8fffea",
		face: 12,
		actions: "hop stretch shake",
		tap: "excited",
		badge: "oyoy/yoyo",
		design: "An orange piston on a steel spring",
		motion: "The piston compresses the spring and rebounds",
		moving: 0,
		gear: [
			[10, 2, "kkkkkkkkkkkk/khaaaaaaaadk/kkkkkkkkkkkk"],
			[12, 5, "wwwwww/....ww/wwwwww/ww/wwwwww"],
			[10, 10, "kyyyyyyyyyyk/kkkkkkkkkkkk"],
		],
		animate({ f, part, put }) {
			const d =
				f <= 16
					? Math.floor(f / 4)
					: Math.round(4 * Math.cos((f - 16) * 0.38) * ((39 - f) / 23) ** 3);
			put(12, 5, "ssssss/ssssss/ssssss/ssssss/ssssss");
			part(0, d);
			for (let i = 5 + d; i < 10; i++) put(12, i, i % 2 ? "bwwwwb" : i % 4 ? "ww" : "....ww");
		},
	}),
	character({
		name: "Diffract",
		trait: "Double-slit diffraction",
		personality: "Analytical",
		signature: "Fringe reveal",
		colors: "8582ca 414073 a3f6ff",
		face: 6,
		actions: "inspect debug type",
		tap: "wink",
		badge: "wkwk/cccc",
		design: "Black slit mask and a violet projection screen",
		motion: "Two slits project a widening striped pattern",
		gear: [
			[6, 7, "kkkkkkkk..kk..kkkkkk/ksssssss..ss..sssssk/kkkkkkkk..kk..kkkkkk/.vvvvvvvvvvvvvvvvvv"],
		],
		animate({ pulse, put }) {
			for (let i = -pulse; i <= pulse; i++) put(15 + i * 2, 3, i % 2 ? "v/v" : "h/h/h");
		},
	}),
	character({
		name: "Cataly",
		trait: "Enzyme catalysis",
		personality: "Efficient",
		signature: "Active site",
		colors: "e686cb 9d5285 fff790",
		face: 15,
		actions: "catch type proud",
		tap: "dance",
		badge: "p..p/pyop",
		design: "A berry-colored enzyme with a square pocket",
		motion: "A substrate docks and separates into two pieces",
		moving: 0,
		gear: [
			[14, 1, "yygg/yygg/yygg"],
			[
				9,
				5,
				"kkk........kkk/kppkk....kkppk/kpaak....kaapk/kpaakkkkkkaapk/.kdaaaaaaaadk/..kkddddddkk/...kkkkkkkk",
			],
		],
		animate({ f, pulse, put, part }) {
			if (f < 25) part(0, pulse);
			else {
				const x = Math.floor((f - 25) / 2);
				put(14 - x, 5 - Math.floor(x / 2), "yy/yy");
				put(16 + x, 5 - Math.floor(x / 2), "gg/gg");
			}
		},
	}),
	character({
		name: "Spinny",
		trait: "Centrifugation",
		personality: "Focused",
		signature: "Rotor separation",
		colors: "49a4b5 285275 fff498",
		face: 14,
		actions: "shake inspect dance",
		tap: "excited",
		badge: "cyyc/yccy",
		design: "A teal rotor with opposing specimen tubes",
		motion: "The rotor spins and samples slide outwards",
		gear: [
			[
				9,
				1,
				"....kkkkkk/..kkhaaaadkk/.kaaaaaaaaaak/kadddddddddddk/kaaaakwwkaaaak/kaddddkkdddddk/.kaaaaaaaaadk/..kkddddddkk/....kkkkkk",
			],
		],
		animate({ f, pulse, put }) {
			const x = Math.round((2 + pulse) * Math.cos(f * 0.45)),
				y = Math.round(3 * Math.sin(f * 0.45));
			for (let i = -2; i <= 2; i++)
				put(15 + Math.round((x * i) / 3), 5 + Math.round((y * i) / 3), "ww");
			for (const side of [-1, 1]) put(15 + side * x, 4 + side * y, ".h/yy/oo");
		},
	}),
	character({
		name: "Kelvin",
		trait: "Thermal expansion",
		personality: "Warmhearted",
		signature: "Mercury climb",
		colors: "f37855 ab3540 ffeaa0",
		face: 0,
		actions: "love stretch nod",
		tap: "love",
		badge: "hrrh/hooh",
		design: "Red bulb thermometer with a graduated scale",
		motion: "The glowing column rises and heat shimmer appears",
		gear: [[12, 1, "..kkk/..kwk.kk/..kwk/..kwk.kk/..kwk/..kwk.kk/.krrrk/krrhrrk/krrrrrk/.kkkkk"]],
		animate({ pulse, beat, put }) {
			for (let i = 0; i <= pulse; i++) put(15, 6 - i, "r");
			if (pulse > 2) put(8 + beat, 4, "o/.y/o", true);
		},
	}),
	character({
		name: "Buoyant",
		trait: "Buoyancy",
		personality: "Optimistic",
		signature: "Cork bob",
		colors: "eca960 905a3c b5fff7",
		face: 11,
		actions: "hop wave look",
		tap: "wave",
		badge: "rrrr/cccc",
		design: "A striped cork floating in a graduated tank",
		motion: "The cork sinks briefly and springs back up",
		moving: 0,
		gear: [
			[13, 4, "kkkkkk/kylttk/kttttk/kylltk/kkkkkk"],
			[
				6,
				3,
				"k..................k/k..................k/k..................k/k..................k/kmmmmmmmmmmmmmmmmmmk/kcccccccccccccccccck/kkkkkkkkkkkkkkkkkkkk",
			],
		],
		animate({ f, beat, put, part }) {
			part(beat, Math.round(2 * Math.sin(f * 0.32)));
			put(8, 7 + beat, "mhm", true);
		},
	}),
	character({
		name: "Litma",
		trait: "Indicator titration",
		personality: "Exacting",
		signature: "Endpoint blush",
		colors: "ec88ac 964464 95fff1",
		face: 3,
		actions: "type catch inspect",
		tap: "shy",
		badge: "vvcv/ppcp",
		design: "A pipette above a shallow porcelain dish",
		motion: "A single drop changes the liquid from blue to pink",
		gear: [
			[13, 1, ".kkkk/khaadk/.kwwk/..kk"],
			[7, 8, "kcccccccccccccccck/.kwwwwwwwwwwwwwwk/..kkkkkkkkkkkkkk"],
		],
		animate({ f, put }) {
			const t = f % 20;
			if (t < 10) put(15, 4 + Math.floor(t / 3), "v/vv");
			else put(8, 8, "p".repeat(Math.min(16, 3 * (t - 9))));
		},
	}),
	character({
		name: "Ferri",
		trait: "Ferrofluid",
		personality: "Adaptable",
		signature: "Liquid needles",
		colors: "767998 393655 7afaea",
		face: 2,
		actions: "shake dance debug",
		tap: "wink",
		badge: "ksks/kkkk",
		design: "A metallic pool and suspended gold magnet",
		motion: "Dark spikes rise toward the magnet",
		moving: 0,
		gear: [
			[11, 1, "kkkkkkkkkk/kyyyooyyyk/kkkkkkkkkk"],
			[6, 9, ".kssssssssssssssssk/kbbbbbbbbbbbbbbbbbbk/kkkkkkkkkkkkkkkkkkkk"],
		],
		animate({ pulse, beat, put, part }) {
			part(beat, Math.floor(pulse / 2));
			for (let i = 0; i < 7; i++)
				for (let j = 0; j < pulse - (i % 2); j++) put(9 + i * 2, 9 - j, j ? "k" : "s");
		},
	}),
];
