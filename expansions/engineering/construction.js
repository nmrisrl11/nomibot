import { character } from "../shared/character.js";
export const construction = [
	character({
		name: "Girder",
		trait: "Steel I-beam",
		personality: "Generous",
		signature: "Steel I-beam lift",
		colors: "428de2 2b4c8a fff27c",
		face: 1,
		actions: "wave catch inspect",
		tap: "wave",
		badge: "v..v/ovvo",
		design: "Steel flange",
		motion: "Raises three beam shapes in staggered columns",
		gear: [
			[11, 5, ".kkkkkkkkk/kbbbbbbbbbk/.kksssskkk/..kssssk/.kksssskkk/kbbbbbbbbbk/.kkkkkkkkk"],
			[5, 7, ".kk/kyyk/.kyk/kyyyk/kykk/.k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 4) % 12), i === 1 ? "yh/y" : "y/y");
		},
	}),
	character({
		name: "Gantry",
		trait: "Tower crane",
		personality: "Reflective",
		signature: "Crane traverse",
		colors: "ffa626 8b592a f8faff",
		face: 7,
		actions: "sit look dance",
		tap: "love",
		badge: ".vv./vvvo",
		design: "Amber crane crest with hook details",
		motion: "Suspends a box from a rolling trolley",
		gear: [
			[
				9,
				4,
				"....k/.kkkakkkkkkkk/kaaaaaaaaaaaak/.kkkakkkkkktk/...kak....ktk/...kak....kbk/...kak.....k/....k",
			],
			[3, 8, ".k.k.k/kwkwkwk/kwkwkwk/kwwwwk/.kkaaak/.kdddk/..kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(7 + Math.floor(f * 0.45), 4, "s/".repeat(7 - pulse) + "yyy/yty/yyy");
		},
	}),
	character({
		name: "Dozer",
		trait: "Bulldozer",
		personality: "Cautious",
		signature: "Bulldozer push",
		colors: "ffc745 8b693a 89fff2",
		face: 12,
		actions: "inspect type wave",
		tap: "shy",
		badge: "vovo/ovov",
		design: "Gold blade crest with track details",
		motion: "Sweeps loose soil along the rim",
		gear: [
			[10, 6, "...kkkkkk/..kbbbbbbk/.kbaaaaaabk/kbdddddddbk/kwwwwwwwwwk/.kkkkkkkkk"],
			[5, 6, ".kkk/kbbbk/kbkbk/kbbbk/kbkbk/kbbbk/.kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.22)), -beat);
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "ttt/tyt/.t");
			put(12 + x, 11, "yy.y..y");
		},
	}),
	character({
		name: "Digger",
		trait: "Excavator",
		personality: "Brave",
		signature: "Excavator dig",
		colors: "fe893c 8b4a36 f8faff",
		face: 2,
		actions: "proud shake look",
		tap: "excited",
		badge: "vvv./..vv",
		design: "Orange excavator boom with a toothed bucket",
		motion: "Dips its bucket into the dirt and tips the load to one side",
		gear: [
			[18, 4, "..kkk/.kbyk/kbbbk/kbbbbbkk/.kdddddk/..k.k.k"],
			[
				6,
				1,
				".....kkkkkkkkk/....khyaaaaaaak/...kyaakkkktyak/..kyaak....ktyk/.kyaak......ktk/kyaak.......ktk/kaak/kaak/kaak/kkkk",
			],
			[5, 11, "kkkk/kayyk/kdddk/.kkk", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			const y = Math.round(3 * Math.sin(f * 0.16));
			const x = f > 19 ? Math.floor((f - 19) / 5) : 0;
			part(x, y);
			if (f > 8) put(20 + x, 7 + y, "ttt/tyt");
			if (f > 23) put(25, 4 + (f % 9), "t.t/.t");
		},
	}),
	character({
		name: "Mixie",
		trait: "Concrete mixer",
		personality: "Steady",
		signature: "Concrete mixer pour",
		colors: "7792ac 464e6f c3ff92",
		face: 8,
		actions: "look inspect dance",
		tap: "shy",
		badge: "v..v/.vv.",
		design: "Slate barrel crest with wheel details",
		motion: "Ducks beneath a shower of stone shapes",
		gear: [
			[11, 5, "..kkkkkk/.kbbbbbbk/kbaayaaabk/kbbaayybbk/kbaayaaabk/.kbbbbbbk/..kkkkkk"],
			[5, 8, "..kk/.kbbk/kbybk/.kbbk/..kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.32)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 7) % 13, "bb/bs");
		},
	}),
	character({
		name: "Paver",
		trait: "Road roller",
		personality: "Cheerful",
		signature: "Asphalt compactor",
		colors: "d85b43 773239 fff27c",
		face: 2,
		actions: "dance wave shake",
		tap: "dance",
		badge: "vvvv/v..v",
		design: "Brick drum crest with wheel details",
		motion: "Rolls across loose stones and flattens them into a road",
		gear: [
			[11, 7, "..kkkkkk/.kyyyyyyk/kaaaaaaadk/kayayakkk/.kkkkk"],
			[5, 14, "..kk/.kbbk/kbybk/.kbbk/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
			[18, 3, "kkk/ksk/ksk/ksk/kkk", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			const x = Math.round(f * 0.42);
			part(Math.round((x - 8) / 4), beat);
			for (let i = 0; i < 8; i++) put(7 + i * 2, 9, i * 2 < x ? "ss" : "bs/bk", true);
			put(17 + beat, 1 + beat, ".b/b.");
		},
	}),
	character({
		name: "Brace",
		trait: "Scaffold",
		personality: "Creative",
		signature: "Scaffold build",
		colors: "b5c6cc 65697f ffdca1",
		face: 3,
		actions: "type debug look",
		tap: "wink",
		badge: ".vv./v..v",
		design: "Cross braces",
		motion: "Stacks bar shapes in two rows",
		gear: [
			[12, 4, ".k..k..k/ktkktkktk/ktbktkbtk/ktkbtbktk/ktttttttk/ktkbtbktk/ktbktkbtk/.kk.k.kk"],
			[5, 6, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, "bbbb/wwww");
		},
	}),
	character({
		name: "Rebar",
		trait: "Reinforcing rods",
		personality: "Sociable",
		signature: "Rebar’s line weave",
		colors: "af7752 624141 ffdca1",
		face: 0,
		actions: "love dance wink",
		tap: "love",
		badge: "vv../..vv",
		design: "Steel rods",
		motion: "Sends a wave of line shapes across the crest",
		gear: [
			[11, 5, "..k..k..k/.kskkskksk/kbbbbbbbbbk/.kskkskksk/kbbbbbbbbbk/.kskkskksk/..k..k..k"],
			[5, 9, ".k/kbk/.kyk/..kbk/.kyk/..k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.37 + i * 0.8)), i % 3 ? "m/m" : "mmm");
		},
	}),
	character({
		name: "Rivet",
		trait: "Rivet gun",
		personality: "Lightfooted",
		signature: "Rivet gun hit",
		colors: "545976 343153 ffdca1",
		face: 14,
		actions: "hop stretch walk",
		tap: "dance",
		badge: "v.v./.v.v",
		design: "Rivet handle",
		motion: "Strikes down with a spark and sends out sparks",
		gear: [
			[12, 5, "...kkkk/.kkyyyyk/kssyyyssk/.kkssssk/...kssk/...kssk/....kk"],
			[5, 13, ".kk/kyyk/.kyk/kyyyk/kykk/.k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			const y = Math.min(9, f % 17);
			put(14, y, "h.h/.y");
			if (y > 6) put(6 + beat, 10 - (f % 4), "h.h/..h", true);
		},
	}),
	character({
		name: "Tipper",
		trait: "Dump truck",
		personality: "Intrepid",
		signature: "Dump truck spill",
		colors: "ffc745 8b693a c3ff92",
		face: 2,
		actions: "shake hop look",
		tap: "excited",
		badge: "vvv./.vvv",
		design: "Gold tray crest with wheel details",
		motion: "Sends stone shapes over two splashing arcs",
		gear: [
			[10, 7, ".k........k/ktkkkkkkkktk/ktbbbbbbbbtk/kttttttttttk/.kkkkkkkkkk"],
			[5, 10, "..kk/.kbbk/kbybk/.kbbk/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const t = (f + 7 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "bb/bs" : "y",
					true,
				);
			}
		},
	}),
	character({
		name: "Cone",
		trait: "Traffic cone",
		personality: "Softhearted",
		signature: "Traffic cone shine",
		colors: "fe893c 8b4a36 f8faff",
		face: 3,
		actions: "love wave look",
		tap: "love",
		badge: ".v../vvv.",
		design: "Warning stripes",
		motion: "Lights four warning shapes in sequence",
		gear: [
			[11, 4, "....k/...kok/..koook/..kwwwk/.koooook/.kwwwwwkk/kooooooook/.kkkkkkkk"],
			[5, 11, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "y/y/./y" : t < 23 ? "y..y/.y" : "y");
			}
		},
	}),
	character({
		name: "Truss",
		trait: "Roof truss",
		personality: "Alert",
		signature: "Roof truss build",
		colors: "ef5050 832d40 fff27c",
		face: 7,
		actions: "look nod love",
		tap: "shy",
		badge: ".v.v/v.v.",
		design: "Roof struts",
		motion: "Stacks peak shapes in two rows",
		gear: [
			[11, 5, ".....k/....ktk/...ktttk/..ktktktk/.kttktkttk/ktttttttttk/.kkkkkkkkk"],
			[5, 6, "...k/..kyk/.kyk/kyk/kyk/.kyk/..k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, ".w/ggg");
		},
	}),
	character({
		name: "Span",
		trait: "Suspension bridge",
		personality: "Thorough",
		signature: "Span’s car wave",
		colors: "537be8 33438d ffdca1",
		face: 10,
		actions: "debug nod catch",
		tap: "wink",
		badge: ".vv./.vv.",
		design: "Suspension cables",
		motion: "Sends a wave of car shapes across the crest",
		gear: [
			[
				10,
				5,
				"..k.......k/.ksk.....ksk/.kssk...kssk/.kskskkksksk/.kskkssskksk/kbbbbbbbbbbbk/.kkkkkkkkkkk",
			],
			[6, 11, ".k/kyk/.kyk/kyk/.kyk/kyk/.k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(
					4 + 3 * i,
					6 + Math.round(4 * Math.sin(f * 0.3 + i * 0.8)),
					i % 3 ? "y/y" : "..a/aaa/b.b",
				);
		},
	}),
	character({
		name: "Viaduct",
		trait: "Viaduct",
		personality: "Imaginative",
		signature: "Bridge crossing",
		colors: "e7ba72 7f6351 ffdca1",
		face: 0,
		actions: "nap stretch wink",
		tap: "shy",
		badge: "v.v./vvvv",
		design: "Stone arches",
		motion: "Carries a little car across two stone arches",
		gear: [
			[
				7,
				6,
				"kkkkkkkkkkkkkkkkkk/kllltllltllltllltk/kttkkkkkttkkkkkttk/ktk.....kk.....ktk/ktk.....kk.....ktk/kkk.....kk.....kkk",
			],
			[6, 12, ".kk/kbbk/kbwk/kbbk/kbwk/kbbk/.kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, 0);
			put(2 + Math.floor(f * 0.61), 3 + beat, ".uu/rrrr/s..s");
			put(10, 12, "uummuuummuuu");
		},
	}),
	character({
		name: "Bitum",
		trait: "Asphalt spreader",
		personality: "Investigative",
		signature: "Bitum’s heat sweep",
		colors: "545976 343153 c3ff92",
		face: 5,
		actions: "inspect look stretch",
		tap: "wink",
		badge: "v..v/vvvv",
		design: "Asphalt chute",
		motion: "Sweeps a heat wave along the rim",
		gear: [
			[10, 5, ".kkkk/kyyyyk/.kssskk/.kssssskkk/.kkkkssssskk/ksssssssssssk/.kkkkkkkkkkk"],
			[5, 7, ".kkk/kbbbk/kbkbk/kbbbk/kbkbk/kbbbk/.kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), Math.floor(pulse / 2));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "o/.y/o");
			put(12 + x, 11, "oo.o..o");
		},
	}),
	character({
		name: "Tunnel",
		trait: "Tunnel boring machine",
		personality: "Fleet",
		signature: "Tunnel’s soil drill",
		colors: "95aec3 555d7a fff27c",
		face: 8,
		actions: "walk hop dance",
		tap: "excited",
		badge: "vv.v/v.vv",
		design: "Cutter teeth",
		motion: "Spins three soil shapes around the crest",
		gear: [
			[
				12,
				3,
				"....kkk/..kksssk/.kbysbybk/ksybbbysk/ksbbysbbk/ksybbbysk/.kbysbybk/..kksssk/....kkk",
			],
			[5, 7, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++) {
				const a = f * 0.36 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), "ttt/tyt/.t");
			}
		},
	}),
	character({
		name: "Planky",
		trait: "Timber frame",
		personality: "Outgoing",
		signature: "Timber frame lift",
		colors: "a76c47 5e3b3b c3ff92",
		face: 7,
		actions: "hop walk love",
		tap: "wave",
		badge: "vv../vvv.",
		design: "Umber gate crest with beam details",
		motion: "Raises three log shapes in staggered columns",
		gear: [
			[
				10,
				4,
				".kkkkkkkkkk/kttttttttttk/kttkkkkkkttk/kttk....kttk/kttk....kttk/kttk....kttk/kttk....kttk/.kk......kk",
			],
			[5, 7, "...k/..kyk/.kyk/kyk/kyk/.kyk/..k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 7) % 12), i === 1 ? ".tt/tll/.tt" : "y/y");
		},
	}),
	character({
		name: "Level",
		trait: "Spirit level",
		personality: "Mischievous",
		signature: "Plumb check",
		colors: "a4d744 5d723a f8faff",
		face: 4,
		actions: "dance hop nod",
		tap: "dance",
		badge: ".vvv/..vv",
		design: "Bubble vial",
		motion: "Tilts until the bubble settles between two marks",
		gear: [
			[11, 6, ".kkkkkkkkk/kyyyyyyyyyk/kygggwgggyk/kygggwgggyk/kyyyyyyyyyk/.kkkkkkkkk"],
			[3, 11, "...kk/..kwwk/.kwhbwk/kwbbwbk/kwwbbwk/.kwwwk/..kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, 0);
			put(11 + Math.round(5 * Math.sin(f * 0.3) * (1 - f / 39)) + pulse, 8, "ww/ww");
			put(13, 6, "y/y/y/y/y", true);
		},
	}),
	character({
		name: "Tiley",
		trait: "Roof tiling",
		personality: "Regal",
		signature: "Roof tiling build",
		colors: "d85b43 773239 f8faff",
		face: 11,
		actions: "proud wave coffee",
		tap: "wave",
		badge: "vvv./v.v.",
		design: "Staggered tiles",
		motion: "Stacks tile shapes in two rows",
		gear: [
			[10, 7, ".kkkkkkkkkkk/krrrooorrrook/.korrrooorrrk/krrrooorrrook/.kkkkkkkkkkk"],
			[5, 11, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, "ww/wu");
		},
	}),
	character({
		name: "Caulk",
		trait: "Sealant gun",
		personality: "Persistent",
		signature: "Sealant gun trail",
		colors: "34b9be 246278 89fff2",
		face: 6,
		actions: "walk proud sit",
		tap: "excited",
		badge: ".v.v/.vvv",
		design: "Sealant plunger",
		motion: "Leaves a winding foam trail",
		gear: [
			[10, 6, "..kkkkk/.kyyyyykkkk/ksswwwwwwttk/.kysssskkkk/kykkskk/.k..k"],
			[4, 11, "..kk/.kbbk/kbkkbk/kbkkbk/.kbkk/..k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.22)), -beat);
			for (let i = 0; i < 4; i++)
				put(
					2 + ((f + 6 * i) % 25),
					3 + Math.round(2 * Math.sin(f * 0.23 + i)) + 2 * i,
					i === 0 ? ".w/mww" : "ww",
				);
		},
	}),
];
