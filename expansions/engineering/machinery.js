import { character } from "../shared/character.js";
export const machinery = [
	character({
		name: "Cog",
		trait: "Gear train",
		personality: "Impish",
		signature: "Counter rotation",
		colors: "95aec3 555d7a 89fff2",
		face: 11,
		actions: "dance hop wave",
		tap: "dance",
		badge: "c..c/occo",
		design: "Steel gears crest with bolt details",
		motion: "Two meshing gears turn in opposite directions",
		gear: [
			[10, 6, "..k.k..k.k/.kbkbkkykyk/kbbabbyyyyyk/.kbbbkkybyk/.kbkbkkykyk/..k.k..k.k"],
			[5, 11, ".kk/kyyk/.kyk/kyyyk/kykk/.k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			for (let i = 0; i < 10; i++) {
				const j = i % 2,
					t = (i * 3.14) / 5 + (j ? f : -f) * 0.15;
				put(
					11 + j * 8 + Math.round(3 * Math.cos(t)),
					7 + Math.round(3 * Math.sin(t)),
					j ? "yy/ty" : "bb/sb",
				);
			}
		},
	}),
	character({
		name: "Cammy",
		trait: "Camshaft rotation",
		personality: "Confident",
		signature: "Cammy’s piston bob",
		colors: "b5c6cc 65697f c3ff92",
		face: 11,
		actions: "proud wave hop",
		tap: "wave",
		badge: ".cc./ccco",
		design: "Silver shaft crest with wheel details",
		motion: "Bobs to the beat of paired piston marks",
		gear: [
			[10, 6, "...kkk.kk/.kkbbbkbbkk/kbbbbbbbbbbk/.kkbkkkbkkk/..kbbbbbk/...kkkkk"],
			[5, 13, "..kk/.kbbk/kbybk/.kbbk/..kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(2 + beat, 3 + (Math.floor(f / 7) % 5), "bbb/.b", true);
			put(9, 3 + beat, "y.y/y.y", true);
		},
	}),
	character({
		name: "Crank",
		trait: "Crankshaft",
		personality: "Affectionate",
		signature: "Offset stroke",
		colors: "cc9150 714e40 fff27c",
		face: 15,
		actions: "love dance type",
		tap: "love",
		badge: "coco/ococ",
		design: "Offset crank",
		motion: "An offset pin drives a piston back and forth",
		gear: [
			[11, 5, ".k..k/ktkkbk/.ktkbkkk/..kbybbbk/...kktkkbk/.....ktttk/......kkk"],
			[5, 10, "..kk/.kbbk/kbybk/.kbbk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			const x = Math.round(4 * Math.cos(f * 0.32));
			put(14 + x, 6 + Math.round(3 * Math.sin(f * 0.32)), "yy/yy");
			put(15 + x, 7, "bbbbbbs/......s");
		},
	}),
	character({
		name: "Pulley",
		trait: "Block and tackle",
		personality: "Kind",
		signature: "Counterweight",
		colors: "ffc745 8b693a fff27c",
		face: 9,
		actions: "wave catch proud",
		tap: "wave",
		badge: "ccc./..cc",
		design: "Gold wheels crest with rope details",
		motion: "One load rises as the other descends",
		gear: [
			[10, 7, "..kkk..kkk/.kbbbkkbbbk/kbkykbbkykbk/.kbbbkkbbbk/..kkk..kkk"],
			[6, 13, ".kk/ktyk/kytk/ktyk/kytk/ktyk/.kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 2; i++) {
				const h = i ? pulse : 4 - pulse;
				put(i ? 22 : 7, 4, "s/".repeat(3 + h) + "ttt/tyt/ttt");
			}
		},
	}),
	character({
		name: "Ratchet",
		trait: "Ratchet pawl",
		personality: "Valiant",
		signature: "Ratchet pawl tap",
		colors: "ffa626 8b592a c3ff92",
		face: 9,
		actions: "proud shake catch",
		tap: "excited",
		badge: "c..c/.cc.",
		design: "Ratchet pawl",
		motion: "Strikes down with a tooth and sends out sparks",
		gear: [
			[10, 4, "...k.k/..kbkbk/.kbbbbbk/kbbsyssbk/.kbsbbsk..k/..kbkbbkkkyk/...k.kyyyyk/......kkkk"],
			[3, 11, ".k.k.k/kwkwkwk/kwkwkwk/kwwwwk/.kkaaak/.kdddk/..kkk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			const y = Math.min(9, f % 17);
			put(14, y, "ww/w");
			if (y > 6) put(6 + beat, 10 - (f % 4), "w.w/..w", true);
		},
	}),
	character({
		name: "Valve",
		trait: "Gate valve",
		personality: "Calm",
		signature: "Flow control",
		colors: "ef5050 832d40 fff27c",
		face: 0,
		actions: "look inspect wink",
		tap: "shy",
		badge: "cccc/c..c",
		design: "Valve stem",
		motion: "Turns a valve to cut off the stream then opens it",
		gear: [
			[11, 5, "..kkkkkk/.krrrrrrk/krkkrrkkrk/.krrrrrrk/.kkksskkk/kssbbbbssk/.kkkkkkkk"],
			[5, 11, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, 0);
			put(14 + Math.round(3 * Math.sin(f * 0.16)), 5 + Math.round(2 * Math.cos(f * 0.16)), "wy/yy");
			if (pulse < 4) put(23, 8 + (f % 4), "u".repeat(4 - pulse) + "/um");
		},
	}),
	character({
		name: "Piston",
		trait: "Hydraulic press",
		personality: "Nimble",
		signature: "Press cycle",
		colors: "537be8 33438d ffdca1",
		face: 9,
		actions: "hop stretch proud",
		tap: "dance",
		badge: ".cc./c..c",
		design: "Blue press crest with hose details",
		motion: "Lowers a steel plate to flatten hot metal",
		gear: [
			[
				10,
				5,
				".kkkkkkkkkk/kbbbbbbbbbbk/kaakkbbkkaak/kaakbbbbkaak/kaakkkkkkaak/kaabbbbbbaak/.kkkkkkkkkk",
			],
			[4, 12, "..kk/.kbbk/kbkkbk/kbkkbk/.kbkk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ pulse, put, part }) {
			part(0, pulse - 2);
			put(11, 11 - (pulse % 2), "o".repeat(5 + 2 * pulse));
			put(9, 6 + pulse, "bbbbbbbbbbbbbb");
		},
	}),
	character({
		name: "Lathe",
		trait: "Metal lathe",
		personality: "Bouncy",
		signature: "Metal lathe spin",
		colors: "525ba8 33326d f8faff",
		face: 12,
		actions: "dance wave coffee",
		tap: "dance",
		badge: "cc../..cc",
		design: "Navy spindle crest with blade details",
		motion: "Traces a spiral with a chip at its tip",
		gear: [
			[10, 6, ".kk......kk/kbbkkkkkkbbk/kbbaaaaaabbk/kbbyyyyyybbk/kbbkkkkkkbbk/.kk......kk"],
			[3, 8, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.24)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.21 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "y" : "t..l/..tt",
				);
			}
		},
	}),
	character({
		name: "Mill",
		trait: "Milling cutter",
		personality: "Fearless",
		signature: "Milling cutter drill",
		colors: "95aec3 555d7a c3ff92",
		face: 12,
		actions: "shake hop wave",
		tap: "excited",
		badge: "c.c./.c.c",
		design: "Steel drill crest with slide details",
		motion: "Spins three chip shapes around the crest",
		gear: [
			[11, 4, "...kkkkkk/..kaaaaaak/..kabbbaak/..kaaaaaak/...kbbbbk/....kbbk/....kbk/.....k"],
			[5, 6, ".kk/kbbk/kbk/kbbk/.kkbk/...k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.32 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), "t..l/..tt");
			}
		},
	}),
	character({
		name: "Belt",
		trait: "Conveyor belt",
		personality: "Speedy",
		signature: "Parcel line",
		colors: "7792ac 464e6f 89fff2",
		face: 11,
		actions: "walk hop wave",
		tap: "excited",
		badge: "ccc./.ccc",
		design: "Slate belt crest with wheel details",
		motion: "Carries two boxes in sequence along a moving belt",
		gear: [
			[9, 8, "..kkkkkkkkkk/.kbbbbbbbbbbk/kbwbwbwbwbwbk/.kkkkkkkkkkk"],
			[5, 11, "..kk/.kbbk/kbybk/.kbbk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i < 2; i++) put(2 + ((Math.floor(f * 0.7) + 13 * i) % 26), 5, "tyt/tyt/ttt");
			for (let i = 0; i < 6; i++) put(6 + i * 3 + beat, 10, "b");
		},
	}),
	character({
		name: "Chain",
		trait: "Bike chain drive",
		personality: "Resolute",
		signature: "Sprocket loop",
		colors: "545976 343153 c3ff92",
		face: 1,
		actions: "walk proud inspect",
		tap: "excited",
		badge: ".c../ccc.",
		design: "Chain drive",
		motion: "A highlighted link follows the chain around both wheels",
		gear: [
			[
				10,
				5,
				"...kkk...kk/..kbbbkkkbbk/.kbkkkbbbkkbk/kbkkskkkkksbk/.kbkkkbbbkkbk/..kbbbkkkbbk/...kkk...kk",
			],
			[4, 7, "..kk/.kbbk/kbkbk/kbbk/.kbbk/.kbkbk/..kbbk/...kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			const t = f * 0.32;
			put(15 + Math.round(8 * Math.cos(t)), 7 + Math.round(3 * Math.sin(t)), "yy/yw");
			put(10 + Math.round(2 * Math.cos(-t)), 7 + Math.round(2 * Math.sin(-t)), "ww");
		},
	}),
	character({
		name: "Fly",
		trait: "Flywheel",
		personality: "Venturesome",
		signature: "Flywheel spin",
		colors: "ef5050 832d40 f8faff",
		face: 3,
		actions: "hop walk nod",
		tap: "wave",
		badge: ".c.c/c.c.",
		design: "Flywheel spokes",
		motion: "Traces a spiral with a spark at its tip",
		gear: [
			[
				12,
				3,
				"....kkk/..kkbbbk/.kbsbsbbk/kbkkskkbk/kbssyssbk/kbkkskkbk/.kbsbsbbk/..kkbbbk/....kkk",
			],
			[5, 7, ".kk/kyyk/.kyk/kyyyk/kykk/.k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.23)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.22 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "h" : "h.h/.y",
				);
			}
		},
	}),
	character({
		name: "Auger",
		trait: "Screw conveyor",
		personality: "Attentive",
		signature: "Screw conveyor push",
		colors: "b5c6cc 65697f fff27c",
		face: 0,
		actions: "inspect type wink",
		tap: "shy",
		badge: ".cc./.cc.",
		design: "Helical blade",
		motion: "Sweeps sand along the rim",
		gear: [
			[
				10,
				5,
				"....k..k..k/...kbkkbkkbk/.kkbskbskbsk/ksssssssssssk/.ksbksbksbkk/.kbkkbkkbk/..k..k..k",
			],
			[5, 8, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.22)), beat);
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "t.y/.l");
			put(12 + x, 11, "yy.y..y");
		},
	}),
	character({
		name: "Pump",
		trait: "Reciprocating pump",
		personality: "Inquisitive",
		signature: "Pump’s water splash",
		colors: "34b9be 246278 c3ff92",
		face: 8,
		actions: "inspect look dance",
		tap: "wink",
		badge: "c.c./cccc",
		design: "Teal piston crest with pipe details",
		motion: "Sends water shapes over two splashing arcs",
		gear: [
			[11, 4, ".kkkkkkkk/kbbbbbbbbk/kaaayyaaak/.kkbbbbkk/...kbbk/.kkkbbkkk/kaaaaaaaak/.kkkkkkkk"],
			[5, 8, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.32)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const t = (f + 7 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "u/mm" : "u",
					true,
				);
			}
		},
	}),
	character({
		name: "Boiler",
		trait: "Steam boiler",
		personality: "Tender",
		signature: "Steam boiler puff",
		colors: "d85b43 773239 fff27c",
		face: 13,
		actions: "love wave coffee",
		tap: "love",
		badge: "c..c/cccc",
		design: "Riveted boiler",
		motion: "Puffs out two steam shapes",
		gear: [
			[11, 5, "...kk..kk/..kbbkkbbk/..ksskkssk/.kssssssssk/ksbbwybbbsk/.ksssssssk/..kkkkkkk"],
			[4, 8, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(11 - pulse * 2, 11 - pulse + beat, "w/.w/w", true);
			put(6 - pulse, 7 - pulse - beat, "w.w/.w", true);
		},
	}),
	character({
		name: "Spline",
		trait: "Bevel gears",
		personality: "Watchful",
		signature: "Bevel gears in",
		colors: "fe893c 8b4a36 f8faff",
		face: 1,
		actions: "look nod shake",
		tap: "shy",
		badge: "cc.c/c.cc",
		design: "Bevel pair",
		motion: "Pulls two tooth shapes together",
		gear: [
			[12, 4, "..k...k/.kbk.kbk/.kbbkbbk/.kbsksbk/kbbbkbbbk/.kbbkbbk/.kbk.kbk/..k...k"],
			[5, 13, "..kk/.kbbk/kbahk/.kbbk/..kbk/...k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), Math.round(Math.sin(f * 0.38)));
			put(2 + 2 * pulse, 6 + beat, "ww/w", true);
			if (pulse > 2) put(12, 3 + (f % 3), "w.w.w.w");
		},
	}),
	character({
		name: "Clutch",
		trait: "Friction clutch",
		personality: "Precise",
		signature: "Clutch’s ring clamp",
		colors: "9974da 573f86 89fff2",
		face: 13,
		actions: "debug nod coffee",
		tap: "wink",
		badge: "cc../ccc.",
		design: "Friction plates",
		motion: "Pulls two ring shapes together",
		gear: [
			[11, 5, ".k.......k/kbkk..kkkbk/kbsskksssbk/kbbskksbbbk/kbsskksssbk/kbkk..kkkbk/.k.......k"],
			[3, 11, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -beat);
			put(2 + 2 * pulse, 6 + beat, ".y/y.y/.y", true);
			if (pulse > 2) put(12, 3 + (f % 3), "y.y.y.y");
		},
	}),
	character({
		name: "Shuttle",
		trait: "Mechanical shuttle",
		personality: "Clever",
		signature: "Shuttle’s thread sweep",
		colors: "e7ba72 7f6351 c3ff92",
		face: 9,
		actions: "type debug proud",
		tap: "wink",
		badge: ".ccc/..cc",
		design: "Weaving shuttle",
		motion: "Sweeps a thread along the rim",
		gear: [
			[11, 6, "....kkk/..kkwwwkk/.ktttttttk/ktwwywwwwtk/.ktttttttk/..kkkkkkk"],
			[6, 8, ".k/kyk/.kyk/kyk/.kyk/kyk/.k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.23)), Math.floor(pulse / 2));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "v.w/.v/w.v");
			put(12 + x, 11, "vv.v..v");
		},
	}),
	character({
		name: "Spanner",
		trait: "Torque wrench",
		personality: "Sleepy",
		signature: "Torque wrench strike",
		colors: "95aec3 555d7a fff27c",
		face: 1,
		actions: "nap stretch inspect",
		tap: "shy",
		badge: "ccc./c.c.",
		design: "Steel wrench crest with bolt details",
		motion: "Strikes down with a bolt and sends out sparks",
		gear: [
			[11, 4, ".k..k/kbkkbk/kbbbbk/.kbbkk/..kkbbk/....kbbkk/.....kbbbk/......kkk"],
			[5, 13, ".kk/kyyk/.kyk/kyyyk/kykk/.k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			const y = Math.min(9, f % 17);
			put(14, y, ".y/yy/y");
			if (y > 6) put(6 + beat, 10 - (f % 4), "y.y/..y", true);
		},
	}),
	character({
		name: "Bearing",
		trait: "Ball bearing",
		personality: "Tranquil",
		signature: "Ball bearing roll",
		colors: "525ba8 33326d ffdca1",
		face: 14,
		actions: "sit look walk",
		tap: "love",
		badge: ".c.c/.ccc",
		design: "Ball race",
		motion: "Spins three ball shapes around the crest",
		gear: [
			[12, 3, "...kkk/..kbbbk/.kbwbwbk/kbwkkkwbk/kbbk.kbbk/kbwkkkwbk/.kbwbwbk/..kbbbk/...kkk"],
			[4, 12, "...k/..kbk/.kbybk/kbbbbk/.kbbk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.2 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), ".y/yhy/.y");
			}
		},
	}),
];
