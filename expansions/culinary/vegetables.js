import { character } from "../shared/character.js";
export const vegetables = [
	character({
		name: "Carro",
		trait: "Carrot",
		personality: "Spirited",
		signature: "Carrot pull",
		colors: "fe893c 8b4a36 c3ff92",
		face: 1,
		actions: "proud shake inspect",
		tap: "excited",
		badge: "p..p/oppo",
		design: "Orange root crest with leaf details",
		motion: "Pulls free of a soil bank and sheds clods",
		gear: [
			[11, 3, "...k.k.k/..kgkgkgk/...kgggk/..kaaaaak/..khaaaak/...kaaak/....kaak/....kak/.....k"],
			[4, 8, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(beat, -Math.floor(pulse / 2));
			put(8, 11, "tttttttttttttttt/tltlttltltlttltt");
			put(11 - pulse, 7 + (f % 5), "t.lt/.t", true);
		},
	}),
	character({
		name: "Broc",
		trait: "Broccoli",
		personality: "Supportive",
		signature: "Broccoli rise",
		colors: "6eaa64 415b4a fff27c",
		face: 4,
		actions: "wave catch sit",
		tap: "wave",
		badge: ".pp./pppo",
		design: "Broccoli crown",
		motion: "Raises three leaf shapes in staggered columns",
		gear: [
			[11, 4, "....kkk/..kkgggkk/.kgggggggk/kggagaggggk/.kgggggggk/..kkgggkk/...kygyk/....kkk"],
			[5, 7, "..k/.kgk/kggk/.kgk/.kggk/.kgk/..k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 4) % 12), i === 1 ? ".gg/gyg/gg" : "g/g");
		},
	}),
	character({
		name: "Cobb",
		trait: "Sweet corn",
		personality: "Audacious",
		signature: "Sweet corn pop",
		colors: "ffc745 8b693a f8faff",
		face: 12,
		actions: "shake hop wave",
		tap: "excited",
		badge: "popo/opop",
		design: "Gold cob crest with husk details",
		motion: "Bursts into a rotating ring of corn shapes",
		gear: [
			[11, 3, "....kk/...kyyk/..kyyyyk/.kyyyyyyk/kgyyyyyygk/kggyyyyggk/.kggyyggk/..kggggk/...kkkk"],
			[5, 13, ".k/kgk/kggk/kgagk/.kgak/.kggk/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 5; i++) {
				const a = f * 0.07 + 1.257 * i;
				put(
					14 + Math.round((3 + 2 * pulse) * Math.cos(a)),
					6 + Math.round((1 + pulse) * Math.sin(a)),
					".y/wwy",
				);
			}
		},
	}),
	character({
		name: "Toma",
		trait: "Tomato",
		personality: "Lively",
		signature: "Tomato splash",
		colors: "ef5050 832d40 89fff2",
		face: 15,
		actions: "dance wave type",
		tap: "dance",
		badge: "ppp./..pp",
		design: "Red round crest with leaf details",
		motion: "Sends juice shapes over two splashing arcs",
		gear: [
			[10, 4, "....kk/...kggkk/..kaaaaak/.kahaaaaak/kaaaaaaaadk/.kaaaaaadk/..kaaaaak/...kkkkk"],
			[4, 10, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 3; i++) {
				const t = (f + 5 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "o/yy" : "o",
					true,
				);
			}
		},
	}),
	character({
		name: "Aub",
		trait: "Eggplant",
		personality: "Easygoing",
		signature: "Eggplant sway",
		colors: "9974da 573f86 fff27c",
		face: 14,
		actions: "sit look walk",
		tap: "love",
		badge: "p..p/.pp.",
		design: "Curved aubergine",
		motion: "Sways beneath a drifting seed",
		gear: [
			[12, 3, "....kk/..kkggk/.kggggk/..kvvvk/.kvvuvvk/kvvuvvvk/kvvvvvk/.kvvvk/..kkk"],
			[5, 8, ".k.k/kykyk/kyyyk/kywyk/ktaak/.kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.24)), beat);
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.33 + i)),
					1 + i * 3 + beat,
					i === 0 ? "y.y/.t" : "y/y",
				);
		},
	}),
	character({
		name: "Oni",
		trait: "Onion",
		personality: "Tireless",
		signature: "Onion tears",
		colors: "d889b8 774a75 f8faff",
		face: 10,
		actions: "walk proud catch",
		tap: "excited",
		badge: "pppp/p..p",
		design: "Mauve bulb crest with peel details",
		motion: "Releases a tear as a papery outer layer peels away",
		gear: [
			[11, 6, ".....k/....kgk/...kgggk/..kaakaak/.kaawaaak/..kkkkkk"],
			[5, 7, "..kk/.kyyk/kyyk/kyk/kyyk/.kyyk/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(9 - pulse, 6 + pulse, ".l/l/l/.l", true);
			put(24, 6 + (f % 9), ".u/um");
		},
	}),
	character({
		name: "Garli",
		trait: "Garlic",
		personality: "Acrobatic",
		signature: "Garlic split",
		colors: "dceaf4 797b93 fff27c",
		face: 5,
		actions: "hop stretch sit",
		tap: "dance",
		badge: ".pp./p..p",
		design: "Garlic cloves",
		motion: "Breaks a garlic bulb into two halves",
		gear: [
			[12, 4, "....k/...kwk/..kwwwk/.kwlwlwk/kwwlwlwwk/kwwlwlwwk/.kwwwwwk/..kkkkk"],
			[5, 6, "..k/.kyk/ktytk/ktktk/.kktk/...k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(12 - pulse * 2, 8 - beat, ".w/www", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "ww", true);
		},
	}),
	character({
		name: "Chili",
		trait: "Chili pepper",
		personality: "Thoughtful",
		signature: "Pepper heat",
		colors: "ef5050 832d40 f8faff",
		face: 1,
		actions: "love wave inspect",
		tap: "love",
		badge: "pp../..pp",
		design: "Red curve crest with stalk details",
		motion: "Breathes a flickering plume from the pepper tip",
		gear: [
			[12, 4, "......k/..kkkkgk/.kaaaaak/kaaaaak/.kaaak/..kkaak/....kaak/.....kk"],
			[5, 10, "..k/.kgk/kggk/.kgk/.kggk/.kgk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(-beat, 0);
			for (let i = 0; i < 2 * pulse + 1; i++)
				put(19 + i, 8 + Math.round(2 * Math.sin(f * 0.6 + i)), "o/y");
		},
	}),
	character({
		name: "Mallow",
		trait: "Bell pepper",
		personality: "Commanding",
		signature: "Bell pepper open",
		colors: "67bf52 3e6541 fff27c",
		face: 12,
		actions: "proud wave coffee",
		tap: "wave",
		badge: "p.p./.p.p",
		design: "Lobed pepper",
		motion: "Fans out paired seed shapes",
		gear: [
			[12, 4, "...kkk/..kgggkk/.kgrrrrrk/krrprrprk/krrprrprk/krrprrprk/.krrkrrk/..kk.kk"],
			[5, 10, "..k/.kgk/kggk/.kgk/.kggk/.kgk/..k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++)
				put(11 - i * 3 - Math.floor(pulse / 2), 2 + i * 3 + beat, i === 1 ? "y.y/.t" : "y/y", true);
		},
	}),
	character({
		name: "Pea",
		trait: "Green pea pod",
		personality: "Energetic",
		signature: "Pod pop",
		colors: "a4d744 5d723a c3ff92",
		face: 12,
		actions: "walk hop wave",
		tap: "excited",
		badge: "ppp./.ppp",
		design: "Lime pod crest with leaf details",
		motion: "Splits a seam and pops peas out in sequence",
		gear: [
			[10, 6, "........k/..kkkkkkgk/.kggggggggk/kgmggmggmgk/.kgggggggk/..kkkkkkk"],
			[4, 8, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++) {
				const t = Math.min(16, Math.max(0, f - 6 * i));
				put(7 + i * 5, 10 - Math.round(7 * Math.sin(t * 0.196)), "gg/yg");
			}
		},
	}),
	character({
		name: "Aspy",
		trait: "Asparagus",
		personality: "Witty",
		signature: "Asparagus climb",
		colors: "36b68c 25615e c3ff92",
		face: 11,
		actions: "dance hop wave",
		tap: "dance",
		badge: ".p../ppp.",
		design: "Asparagus tips",
		motion: "Climbs a staircase of sprout marks",
		gear: [
			[11, 4, ".....k/.k..kgk/kgkkgggk/kggkgygk/kygkkgkgk/kggkkgkggk/.kgkkgkkgk/..k..k..k"],
			[5, 12, "..k/.kak/kayak/.kdak/kayak/.kdak/kayak/.kddk/..kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(6 + 2 * i, 11 - i, i === Math.floor(f / 5) ? "g.g/.g" : "gg");
		},
	}),
	character({
		name: "Cauli",
		trait: "Cauliflower",
		personality: "Exploratory",
		signature: "Cauliflower bloom",
		colors: "dceaf4 797b93 f8faff",
		face: 4,
		actions: "hop walk stretch",
		tap: "wave",
		badge: ".p.p/p.p.",
		design: "White florets",
		motion: "Bursts into a rotating ring of bud shapes",
		gear: [
			[11, 5, "...kkk/..kwwwkk/.kwwlwwwk/kwwwwlwwwk/kgwlwwwwgk/.kggwwggk/..kkkkkk"],
			[4, 10, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 5; i++) {
				const a = f * 0.07 + 1.257 * i;
				put(
					14 + Math.round((3 + 2 * pulse) * Math.cos(a)),
					6 + Math.round((1 + pulse) * Math.sin(a)),
					"pp/.g",
				);
			}
		},
	}),
	character({
		name: "Spud",
		trait: "Potato",
		personality: "Friendly",
		signature: "Potato roll",
		colors: "cc9150 714e40 ffdca1",
		face: 12,
		actions: "love dance coffee",
		tap: "love",
		badge: ".pp./.pp.",
		design: "Potato eyes",
		motion: "Spins three soil shapes around the crest",
		gear: [
			[
				10,
				4,
				"......kkkk/....kktlltk/..kklllldltk/.ktldllllltk/ktllllltltk/klldllttkk/.kttttkk/..kkkk",
			],
			[5, 13, "..k/.kyk/ktytk/ktktk/.kktk/...k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.32 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), "ttt/tyt/.t");
			}
		},
	}),
	character({
		name: "Bok",
		trait: "Bok choy",
		personality: "Studious",
		signature: "Bok choy fan",
		colors: "61dabe 3a7378 f8faff",
		face: 14,
		actions: "inspect look walk",
		tap: "wink",
		badge: "p.p./pppp",
		design: "White stems",
		motion: "Fans out paired drop shapes",
		gear: [
			[11, 4, ".kk....kk/kggk..kggk/kgggkkgggk/kggggggggk/.kgwwwwgk/..kwwwwk/..kwwwwk/...kkkk"],
			[4, 11, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? ".u/mhm/.u" : "u/u",
					true,
				);
		},
	}),
	character({
		name: "Leeko",
		trait: "Leek",
		personality: "Mindful",
		signature: "Leek sweep",
		colors: "36b68c 25615e 89fff2",
		face: 0,
		actions: "inspect type wink",
		tap: "shy",
		badge: "p..p/pppp",
		design: "Leek fans",
		motion: "Sweeps a leaf along the rim",
		gear: [
			[12, 3, ".k..kk.k/kgkkggkgk/.kgkgggk/..kgggk/..kwgwk/..kwwwk/..kwwwk/..kwwwk/...kkk"],
			[5, 7, ".kkk/kyyyk/kaaak/kayak/kakak/.kkak/...k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.16)), -beat);
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, ".gg/gyg/gg");
			put(12 + x, 11, "gg.g..g");
		},
	}),
	character({
		name: "Beet",
		trait: "Beetroot",
		personality: "Unhurried",
		signature: "Beet stamp",
		colors: "b24d8b 642b5e f8faff",
		face: 2,
		actions: "look inspect shake",
		tap: "shy",
		badge: "pp.p/p.pp",
		design: "Beet tail",
		motion: "Stamps a deep red root print on both sides",
		gear: [
			[12, 3, ".k.k.k/kgkgkgk/.kgggk/.krprrk/krrprrrk/krrrrrrk/.krrrrk/..kkrk/....k"],
			[4, 6, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, pulse - 2);
			if (f > 9) put(6, 9, ".p/rpr/.r", true);
			put(10 - pulse, 7 + (f % 6), "r.p", true);
		},
	}),
	character({
		name: "Raddy",
		trait: "Radish",
		personality: "Mellow",
		signature: "Radish hop",
		colors: "e65176 7e2d53 fff27c",
		face: 10,
		actions: "nap stretch catch",
		tap: "shy",
		badge: "pp../ppp.",
		design: "White tip",
		motion: "Bounces alongside a clod of soil",
		gear: [
			[12, 3, "..kk.k/.kggkgk/.kggggk/.kppppk/kppppppk/.kwwwwk/..kwwk/..kwk/...k"],
			[5, 11, "..k/.kgk/kgggk/.kgk/kgk/.k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(
				3 + Math.floor(f * 0.6),
				11 - Math.round(10 * Math.abs(Math.sin(f * 0.16))),
				"ttt/tyt/.t",
			);
			put(3 + (f % 6), 13 - beat, "y..y", true);
		},
	}),
	character({
		name: "Cuke",
		trait: "Cucumber",
		personality: "Perceptive",
		signature: "Cucumber coins",
		colors: "67bf52 3e6541 ffdca1",
		face: 12,
		actions: "look nod wave",
		tap: "shy",
		badge: ".ppp/..pp",
		design: "Angled cucumber",
		motion: "Slices thin rounds that fan across the cutting board",
		gear: [
			[12, 4, ".....kkk/....kgggk/...kgyggk/..kggggk/.kggyggk/kgggggk/.kgggk/..kkk"],
			[5, 12, "...k/.kkyk/.k.k/kyk/.k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(beat, 0);
			const x = Math.floor(f / 6);
			put(18 - x, 3 + (f % 5), "ww/bb/bb");
			for (let i = 0; i <= x; i++) put(19 + i, 8 + (i % 3), "gg/gy/gg");
		},
	}),
	character({
		name: "Arti",
		trait: "Artichoke",
		personality: "Resourceful",
		signature: "Artichoke open",
		colors: "91a85b 535a45 fff27c",
		face: 6,
		actions: "type debug sit",
		tap: "wink",
		badge: "ppp./p.p.",
		design: "Artichoke scales",
		motion: "Fans out paired bud shapes",
		gear: [
			[12, 4, "...kk/..kggkk/.kgggggk/kggygyggk/kgygggygk/.kggyggk/..kgggk/...kkk"],
			[4, 7, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), beat);
			for (let i = 0; i < 3; i++)
				put(11 - i * 3 - Math.floor(pulse / 2), 2 + i * 3 + beat, i === 1 ? "pp/.g" : "p/p", true);
		},
	}),
	character({
		name: "Okra",
		trait: "Okra",
		personality: "Analytical",
		signature: "Okra spin",
		colors: "a4d744 5d723a ffdca1",
		face: 11,
		actions: "debug nod hop",
		tap: "wink",
		badge: ".p.p/.ppp",
		design: "Tapered pod",
		motion: "Traces a spiral with a star at its tip",
		gear: [
			[12, 4, ".......k/.....kkgk/...kkgggk/..kggygk/.kggygk/kggggk/kggkk/.kk"],
			[5, 9, "..k/.kak/kayak/.kdak/kayak/.kdak/kayak/.kddk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.19)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.37 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "h" : ".h/yhy/.h",
				);
			}
		},
	}),
];
