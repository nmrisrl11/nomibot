import { character } from "../shared/character.js";
export const formations = [
	character({
		name: "Karst",
		trait: "Karst towers",
		personality: "Kind",
		signature: "Karst towers rise",
		colors: "67bf52 3e6541 ffdca1",
		face: 13,
		actions: "wave catch coffee",
		tap: "wave",
		badge: "c..c/occo",
		design: "Karst towers",
		motion: "Raises three cloud shapes in staggered columns",
		gear: [
			[
				11,
				4,
				".....k/..k.kgk/.kgkgggk.k/kggkgtgkkgk/kggktgtkggk/kttktttkttk/kuuuuuuuuuk/.kkkkkkkkk",
			],
			[4, 10, ".k.k/kgkgk/kgkggk/kggggk/.kggk/..kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 6) % 12), i === 1 ? ".ww/wwww" : "w/w");
		},
	}),
	character({
		name: "Mesa",
		trait: "Desert mesa",
		personality: "Attentive",
		signature: "Desert mesa sweep",
		colors: "d85b43 773239 fff27c",
		face: 6,
		actions: "inspect type sit",
		tap: "shy",
		badge: ".cc./ccco",
		design: "Brick mesa crest with crack details",
		motion: "Sweeps sand along the rim",
		gear: [
			[
				9,
				5,
				"...kkkkkkk/..kgggggggk/..kaaaaaaak/..ktttttttk/.kaaaaaaaaak/ktttttttttttk/.kkkkkkkkkkk",
			],
			[4, 6, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.12)), beat);
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "t.y/.l");
			put(12 + x, 11, "yy.y..y");
		},
	}),
	character({
		name: "Gully",
		trait: "Slot canyon",
		personality: "Impish",
		signature: "Slot canyon flow",
		colors: "c97848 70413c fff27c",
		face: 11,
		actions: "dance hop wave",
		tap: "dance",
		badge: "coco/ococ",
		design: "Sienna cliffs crest with wave details",
		motion: "Winds a drop through a wave",
		gear: [
			[
				9,
				5,
				".kkk.....kkk/kaaak...kaaak/kaaak..kaaaak/kaaaak..kaaak/kaaaakkkaaaak/kaaaaauuaaaak/.kkkkkkkkkkk",
			],
			[5, 11, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.21)), beat);
			for (let i = 0; i < 10; i++)
				put(
					4 + 2 * i,
					6 + Math.round(4 * Math.sin(f * 0.22 + i * 0.5)),
					i === 9 ? ".u/mhm/.u" : "uu",
				);
		},
	}),
	character({
		name: "Deltae",
		trait: "River delta",
		personality: "Confident",
		signature: "River delta spread",
		colors: "34b9be 246278 89fff2",
		face: 13,
		actions: "proud wave coffee",
		tap: "wave",
		badge: "ccc./..cc",
		design: "Teal delta crest with reed details",
		motion: "Fans out paired water shapes",
		gear: [
			[11, 5, ".....kk/....kuuk/...kuuk/..kukuuk/.kukkukuk/kukkukkuuk/.k..k..kk"],
			[5, 13, "...k/.kkgk/kgkgk/kgkyk/kgkyk/.kgk/..k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 3; i++)
				put(11 - i * 3 - Math.floor(pulse / 2), 2 + i * 3 + beat, i === 1 ? "u/mm" : "u/u", true);
		},
	}),
	character({
		name: "Archon",
		trait: "Sea arch",
		personality: "Bouncy",
		signature: "Sea arch splash",
		colors: "e7ba72 7f6351 c3ff92",
		face: 5,
		actions: "dance wave stretch",
		tap: "dance",
		badge: "c..c/.cc.",
		design: "Sea arch",
		motion: "Sends foam shapes over two splashing arcs",
		gear: [
			[11, 5, "....kkkk/..kkttttk/.ktttttttk/kttkkkktttk/ktkkkkkkttk/kuuuuuuuuuk/.kkkkkkkkk"],
			[5, 10, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const t = (f + 7 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? ".w/mww" : "w",
					true,
				);
			}
		},
	}),
	character({
		name: "Hoodoo",
		trait: "Sandstone hoodoos",
		personality: "Tranquil",
		signature: "Hoodoo’s stone balance",
		colors: "fe893c 8b4a36 89fff2",
		face: 12,
		actions: "sit look wave",
		tap: "love",
		badge: "cccc/c..c",
		design: "Rock spire",
		motion: "Sways beneath a drifting stone",
		gear: [
			[12, 5, "..kkkkk/.krrrrrk/..koook/..kttok/..koook/.koottok/..kkkkk"],
			[4, 5, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.12)), -beat);
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.24 + i)),
					1 + i * 3 + beat,
					i === 0 ? "bb/bs" : "y/y",
				);
		},
	}),
	character({
		name: "Basalt",
		trait: "Basalt columns",
		personality: "Clever",
		signature: "Basalt columns build",
		colors: "9e9eaa 5a556e f8faff",
		face: 5,
		actions: "type debug stretch",
		tap: "wink",
		badge: ".cc./c..c",
		design: "Basalt columns",
		motion: "Stacks hex shapes in two rows",
		gear: [
			[11, 5, "....kk/..kkssk/.kbbsbskk/kbbsbsbssk/kbsbsbsbsk/kbsbsbsbsk/.kkkkkkkk"],
			[5, 11, "...k/..kbk/.kbbk/kbbbk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, ".y/y.y/.y");
		},
	}),
	character({
		name: "Dolina",
		trait: "Sinkhole",
		personality: "Calm",
		signature: "Sinkhole fall",
		colors: "6eaa64 415b4a f8faff",
		face: 11,
		actions: "look inspect hop",
		tap: "shy",
		badge: "cc../..cc",
		design: "Deep sink",
		motion: "Ducks beneath a shower of stone shapes",
		gear: [
			[11, 6, ".kk.....kk/kggk...kggk/kttgk.kgttk/kbbtgkgtbbk/kbbbtttbbbk/.kkkkkkkkk"],
			[4, 10, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 8) % 13, "bb/bs");
		},
	}),
	character({
		name: "Glacia",
		trait: "Glacial valley",
		personality: "Sleepy",
		signature: "Glacial retreat",
		colors: "81d6ec 4b718f ffdca1",
		face: 15,
		actions: "nap stretch type",
		tap: "shy",
		badge: "c.c./.c.c",
		design: "Ice valley crest with peak details",
		motion: "A glacier recedes and leaves a narrow meltwater stream",
		gear: [
			[10, 5, ".kk......kk/kaak....kaak/.kaak..kaak/..kaakkaak/...kaaaak/..kuuuuuuk/...kkkkkk"],
			[4, 11, "...k/..kwk/.kawak/kaaadk/.kkkk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			const x = Math.floor(f / 5);
			put(8, 9, "u".repeat(x + 2));
			put(8 + x, 7, ".www/wuwu/umum");
		},
	}),
	character({
		name: "Spire",
		trait: "Stalactites",
		personality: "Watchful",
		signature: "Stalactites drip",
		colors: "b5c6cc 65697f fff27c",
		face: 15,
		actions: "look nod type",
		tap: "shy",
		badge: "ccc./.ccc",
		design: "Dripping stone",
		motion: "Ducks beneath a shower of water shapes",
		gear: [
			[11, 5, ".kkkkkkkkk/kbbbbbbbbbk/kbwbbbwbbbk/.kwkbkwkbk/.kwkkkwkbk/..k..kwkk/......k"],
			[5, 9, "..k/.kuk/kumuk/.kmk/..k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 4) % 13, "u/mm");
		},
	}),
	character({
		name: "Terra",
		trait: "Travertine pools",
		personality: "Nimble",
		signature: "Terra’s drop spill",
		colors: "61dabe 3a7378 fff27c",
		face: 0,
		actions: "hop stretch wink",
		tap: "dance",
		badge: ".c../ccc.",
		design: "Mint steps crest with wave details",
		motion: "Sends drop shapes over two splashing arcs",
		gear: [
			[
				10,
				5,
				"........kk/......kkaak/....kkaaaak/..kkaaaaaak/.kaaaaaaaak/kaaaaaaaaaak/.kkkkkkkkkk",
			],
			[5, 14, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++) {
				const t = (f + 4 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? ".u/mhm/.u" : "u",
					true,
				);
			}
		},
	}),
	character({
		name: "Fjord",
		trait: "Fjord inlet",
		personality: "Precise",
		signature: "Fjord inlet drift",
		colors: "525ba8 33326d 89fff2",
		face: 13,
		actions: "debug nod coffee",
		tap: "wink",
		badge: ".c.c/c.c.",
		design: "Fjord walls",
		motion: "Glides under a passing boat",
		gear: [
			[11, 5, ".kk.....kk/kggk...kggk/kttgk.kgttk/kbbbkkkbbbk/kbbuuuuubbk/kuuuuuuuuuk/.kkkkkkkkk"],
			[3, 11, "..k/.kak/kaak/kaaak/kaadak/.kaddak/..kkkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), -beat);
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".y/ttt");
			put(8 + Math.floor(x / 2), 9 - beat, "yy..y", true);
		},
	}),
	character({
		name: "Barchan",
		trait: "Crescent dune",
		personality: "Inquisitive",
		signature: "Crescent dune slide",
		colors: "ffc745 8b693a c3ff92",
		face: 5,
		actions: "inspect look stretch",
		tap: "wink",
		badge: ".cc./.cc.",
		design: "Dune horns",
		motion: "Sweeps sand along the rim",
		gear: [
			[11, 5, ".........k/..kkkkkkkyk/.kyyyyyyyk/kyyyyyykk/.kyyyyyyyk/..kkkkkkkyk/.........k"],
			[4, 14, ".k..k/kakkak/.kaak/kakk/.k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.17)), Math.floor(pulse / 2));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "t.y/.l");
			put(12 + x, 11, "yy.y..y");
		},
	}),
	character({
		name: "Geyser",
		trait: "Geyser basin",
		personality: "Tender",
		signature: "Steam vent",
		colors: "428de2 2b4c8a c3ff92",
		face: 5,
		actions: "love wave stretch",
		tap: "love",
		badge: "c.c./cccc",
		design: "Vent pool",
		motion: "Surges vertically then breaks into falling droplets",
		gear: [
			[11, 5, "....kkk/..kkmmmk/.kmmuummk/kttuuuuttk/.kktuttkk/..ktutk/...kkk"],
			[6, 11, "..k/.kwk/kwk/.kwk/kwk/.k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(14, 10 - pulse * 2, "umu/".repeat(pulse * 2 + 1));
			for (let i = 0; i < 5; i++) put(15 + (i - 2) * pulse, 10 - 2 * pulse + (f % 5), "mu");
		},
	}),
	character({
		name: "Atoll",
		trait: "Coral atoll",
		personality: "Fearless",
		signature: "Reef passage",
		colors: "34b9be 246278 c3ff92",
		face: 12,
		actions: "shake hop wave",
		tap: "excited",
		badge: "c..c/cccc",
		design: "Reef lagoon",
		motion: "A fish swims around the lagoon and through the reef opening",
		gear: [
			[11, 5, "...kkkk/..kggggk/.kgyuuygk/kgyummuygk/kgyummuygk/.kgguuggk/..kkkkkk"],
			[4, 9, ".kkkk/kggggk/kgkgk/.ktk/.ktk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			const t = f * 0.16;
			put(
				14 + Math.round(10 * Math.cos(t)),
				7 + Math.round(5 * Math.sin(t)),
				t > 3 ? "y..o/yyy/y" : "o..y/.yyy/...y",
			);
		},
	}),
	character({
		name: "Cavern",
		trait: "Limestone cavern",
		personality: "Affectionate",
		signature: "Cavern’s crystal glow",
		colors: "9974da 573f86 ffdca1",
		face: 9,
		actions: "love dance proud",
		tap: "love",
		badge: "cc.c/c.cc",
		design: "Crystal cavern",
		motion: "Lights four crystal shapes in sequence",
		gear: [
			[11, 5, "....kkkk/..kkbbbbk/.kbbssssbk/kbbskkkssbk/kbsk.k.ksbk/kbk.kvk.kbk/.k...k...k"],
			[5, 7, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? ".m/umu/.m" : t < 23 ? "m..m/.m" : "m");
			}
		},
	}),
	character({
		name: "Falls",
		trait: "Waterfall",
		personality: "Valiant",
		signature: "Water curtain",
		colors: "81d6ec 4b718f c3ff92",
		face: 8,
		actions: "proud shake dance",
		tap: "excited",
		badge: "cc../ccc.",
		design: "Water curtain",
		motion: "Splits a waterfall into ribbons and scatters mist below",
		gear: [
			[11, 5, ".kkkkkkkkk/kggguuugggk/ktttwuutttk/kbbbuwubbbk/.kkbwuubkk/..kwwwwwk/...kkkkk"],
			[5, 7, "..k/.kuk/kumuk/.kmk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i < 6; i++) put(13 + i, 4 + ((i * 3 + f) % 7), "u/w/m");
			put(7 + pulse, 12 + beat, "m.wu", true);
		},
	}),
	character({
		name: "Bluff",
		trait: "Coastal cliff",
		personality: "Speedy",
		signature: "Coastal cliff strike",
		colors: "95aec3 555d7a fff27c",
		face: 11,
		actions: "walk hop wave",
		tap: "excited",
		badge: ".ccc/..cc",
		design: "Steel cliff crest with grass details",
		motion: "Strikes down with a foam and sends out sparks",
		gear: [
			[11, 4, ".kkkkkk/kaaaaaak/kgtttttk/ktttttk/kttttttk/ktttttbbk/ktttttuuuk/.kkkkkkkk"],
			[4, 11, ".k.k/kgkgk/kgkggk/kggggk/.kggk/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			const y = Math.min(9, f % 17);
			put(14, y, ".w/mww");
			if (y > 6) put(6 + beat, 10 - (f % 4), "w.w/..w", true);
		},
	}),
	character({
		name: "Rift",
		trait: "Rift valley",
		personality: "Resolute",
		signature: "Fault slip",
		colors: "d85b43 773239 fff27c",
		face: 5,
		actions: "walk proud stretch",
		tap: "excited",
		badge: "ccc./c.c.",
		design: "Rift fault",
		motion: "Two cliff faces slide apart to reveal the valley floor",
		gear: [
			[11, 6, ".kk.....kk/kttk...kttk/kbbtk.ktbbk/kbbbtktbbbk/ksssstssssk/.kkkkkkkkk"],
			[4, 11, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(10 - pulse, 6, "tttt/bbbt/bbss/ss", true);
			put(15 - pulse, 11, "g".repeat(2 + pulse * 2));
		},
	}),
	character({
		name: "Braidy",
		trait: "Braided river",
		personality: "Venturesome",
		signature: "Braided river flow",
		colors: "428de2 2b4c8a c3ff92",
		face: 13,
		actions: "hop walk coffee",
		tap: "wave",
		badge: ".c.c/.ccc",
		design: "Winding streams",
		motion: "Winds a droplet through a wave",
		gear: [
			[11, 6, ".k..k.k..k/kukkukukkuk/.kuukukuuk/.kukuuukuk/kukukkkukuk/.k.k...k.k"],
			[5, 11, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), Math.floor(pulse / 2));
			for (let i = 0; i < 10; i++)
				put(4 + 2 * i, 6 + Math.round(4 * Math.sin(f * 0.2 + i * 0.5)), i === 9 ? "u/mm" : "uu");
		},
	}),
];
