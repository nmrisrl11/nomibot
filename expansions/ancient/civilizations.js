import { character } from "../shared/character.js";
export const civilizations = [
	character({
		name: "Reedy",
		trait: "Sumerian reed writing",
		personality: "Bold",
		signature: "Cuneiform strokes",
		colors: "e7ba72 7f6351 fff27c",
		face: 7,
		actions: "proud shake walk",
		tap: "excited",
		badge: "y..y/oyyo",
		design: "Sand tablet crest with reed details",
		motion: "Presses a slanted reed into clay to leave a row of wedges",
		gear: [
			[
				10,
				5,
				"..kkkkkkkk/.kttttttttk/ktlyltlylltk/ktlltlyltltk/ktlylttllltk/kttttttttttk/.kkkkkkkkkk",
			],
			[5, 8, "...k/.kkgk/kgkgk/kgkyk/kgkyk/.kgk/..k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			const x = Math.floor(f / 8);
			put(10 + x * 2, 2 + ((f % 8) % 4), "...y/..y/.t/t");
			for (let i = 0; i <= x; i++) put(11 + i * 2, 7, "dd/d");
		},
	}),
	character({
		name: "Barge",
		trait: "Egyptian river trade",
		personality: "Dreamy",
		signature: "Barge’s reed glide",
		colors: "ffc745 8b693a 89fff2",
		face: 1,
		actions: "nap stretch yawn",
		tap: "shy",
		badge: ".yy./yyyo",
		design: "Gold boat crest with stripe details",
		motion: "Glides under a floating reed",
		gear: [
			[10, 4, ".....k/....kyk/...kwywk/..kwwywwk/.kkkkykkkkk/kaayyyyyyaak/.kddddddddk/..kkkkkkkk"],
			[5, 6, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.19)), -beat);
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, "..g/.g/g");
			put(8 + Math.floor(x / 2), 9 - beat, "gg..g", true);
		},
	}),
	character({
		name: "Indi",
		trait: "Indus drainage",
		personality: "Playful",
		signature: "Brick channel flush",
		colors: "d85b43 773239 c3ff92",
		face: 10,
		actions: "dance hop wink",
		tap: "dance",
		badge: "yoyo/oyoy",
		design: "Brick outflow",
		motion: "Water runs down a brick channel and splits into two streams",
		gear: [
			[11, 5, ".kkkkkkkkk/ktttuuutttk/kllluuulllk/ktlluuulltk/ktttuuutttk/kuuuuuuuuuk/.kkkkkkkkk"],
			[5, 8, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			const t = f % 19;
			put(15, 3 + Math.min(7, t), "mm/uu");
			if (t > 6) put(22 - t, 10 + beat, "mu", true);
		},
	}),
	character({
		name: "Orcae",
		trait: "Minoan frescoes",
		personality: "Sprightly",
		signature: "Orcae’s fish splash",
		colors: "428de2 2b4c8a fff27c",
		face: 4,
		actions: "dance wave hop",
		tap: "dance",
		badge: "yyy./..yy",
		design: "Azure wave crest with curl details",
		motion: "Sends fish shapes over two splashing arcs",
		gear: [
			[10, 5, "....kkkkk/...kuuuuuk/..kummmkuk/.kummuk.kk/kumumukkkmk/kuuummummuk/.kkkkkkkkk"],
			[4, 8, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), beat);
			for (let i = 0; i < 3; i++) {
				const t = (f + 4 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "..u.u/ummuu/..u.u" : "u",
					true,
				);
			}
		},
	}),
	character({
		name: "Carth",
		trait: "Carthaginian harbor",
		personality: "Daring",
		signature: "Carth’s coin carry",
		colors: "9560cf 553581 c3ff92",
		face: 8,
		actions: "shake hop proud",
		tap: "excited",
		badge: "y..y/.yy.",
		design: "Purple ship crest with sail details",
		motion: "Tosses a coin over the crest",
		gear: [
			[
				10,
				4,
				"......k/....kktkk/..kkyytwwk/.kyyyytwwwk/.kkkkktkkkk/kttttttttttk/.kttttttttk/..kkkkkkkk",
			],
			[3, 9, ".k/kak/kyak/kyaak/kayaak/kayaaak/.kayaak/..kaaak/...kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), ".y/yh/.y");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "yy");
		},
	}),
	character({
		name: "Olea",
		trait: "Greek olive wreath",
		personality: "Agile",
		signature: "Olea’s leaf spin",
		colors: "91a85b 535a45 fff27c",
		face: 9,
		actions: "hop stretch catch",
		tap: "dance",
		badge: "yyyy/y..y",
		design: "Olive laurel crest with leaf details",
		motion: "Traces a spiral with a leaf at its tip",
		gear: [
			[
				10,
				4,
				".k.......k/kgk.....kgk/kggk...kggk/kgkgk.kgkgk/.kggk.kggk/..kggkggk/...kygyk/....kkk",
			],
			[4, 10, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.17)), beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.25 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "g" : ".gg/gyg/gg",
				);
			}
		},
	}),
	character({
		name: "Toga",
		trait: "Roman road paving",
		personality: "Inventive",
		signature: "Toga’s brick build",
		colors: "ef5050 832d40 fff27c",
		face: 5,
		actions: "type debug inspect",
		tap: "wink",
		badge: ".yy./y..y",
		design: "Paving stones",
		motion: "Stacks brick shapes in two rows",
		gear: [
			[
				10,
				5,
				".kkkkkkkk/kbbbbbbbbk/.kbtbtbtbk/.kkbbbbbbkk/kssbbbbbbssk/ksssssssssssk/.kkkkkkkkkkk",
			],
			[5, 8, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, "rrrr/tttt");
		},
	}),
	character({
		name: "Shang",
		trait: "Shang ritual bronze",
		personality: "Warm",
		signature: "Shang’s ring pulse",
		colors: "cc9150 714e40 ffdca1",
		face: 5,
		actions: "love dance wave",
		tap: "love",
		badge: "yy../..yy",
		design: "Bronze tripod vessel",
		motion: "Sends a wave of ring shapes across the crest",
		gear: [
			[
				10,
				4,
				"..k......k/.kgkkkkkkgk/kggggggggggk/.kgyggyygggk/.kgggggggggk/..kgkkkkgkk/.kggk..kggk/..kk....kk",
			],
			[4, 11, ".k..k/kakkak/kakkak/kaaaak/.kaak/.kaak/..kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(
					4 + 3 * i,
					6 + Math.round(4 * Math.sin(f * 0.23 + i * 0.8)),
					i % 3 ? "y/y" : ".y/y.y/.y",
				);
		},
	}),
	character({
		name: "Mochan",
		trait: "Moche stirrup vessel",
		personality: "Patient",
		signature: "Mochan’s drop pour",
		colors: "c97848 70413c c3ff92",
		face: 4,
		actions: "look inspect sit",
		tap: "shy",
		badge: "y.y./.y.y",
		design: "Stirrup spout bottle",
		motion: "Ducks beneath a shower of drop shapes",
		gear: [
			[11, 3, "....k/...ktk/...kttk/..ktkktk/..ktkktk/.kwoowowk/kowwowwowk/.kooooook/..kkkkkk"],
			[5, 6, "..k/.kak/.kaak/kappk/kapak/kaddk/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.29)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 7) % 13, ".u/mhm/.u");
		},
	}),
	character({
		name: "Ciro",
		trait: "Persian royal courier",
		personality: "Swift",
		signature: "Relay dispatch",
		colors: "9974da 573f86 ffdca1",
		face: 3,
		actions: "walk hop wink",
		tap: "excited",
		badge: "yyy./.yyy",
		design: "Violet scroll crest with wing details",
		motion: "Passes a sealed message between two courier posts",
		gear: [
			[
				10,
				5,
				".kkkkkkkkkk/kyyywwwwyyyk/kywwbbbbwwyk/kywwwwwwwwyk/kywwbbbwwwyk/kyyywwwwyyyk/.kkkkkkkkkk",
			],
			[4, 10, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(beat, 0);
			put(4, 6, "y/tt/t/t/t/t", true);
			put(5 + Math.floor(f * 0.49), 7 - pulse, "wwww/wrrw/wwww");
		},
	}),
	character({
		name: "Mayu",
		trait: "Maya numeral system",
		personality: "Observant",
		signature: "Dot to bar",
		colors: "36b68c 25615e ffdca1",
		face: 0,
		actions: "look nod inspect",
		tap: "shy",
		badge: ".y../yyy.",
		design: "Stacked dots and bars",
		motion: "Trades five counting dots for a single bar",
		gear: [
			[11, 5, "...k.k.k/..kykykyk/.ktttttttk/..kykkkyk/.ktttttttk/.ktttttttk/..kkkkkkk"],
			[3, 12, ".k..k/kwkkwk/kwtkwk/kwtkwtk/.ktkwtk/..ktttk/..kaaak/...kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			const x = Math.floor(f / 6);
			if (x < 5) for (let i = 0; i <= x; i++) put(9 + i * 3, 3 + beat, "yy/yy");
			else put(9, 4, "yyyyyyyyyyyyyy");
		},
	}),
	character({
		name: "Olli",
		trait: "Olmec stone heads",
		personality: "Careful",
		signature: "Olli’s eye scan",
		colors: "7792ac 464e6f fff27c",
		face: 10,
		actions: "inspect type look",
		tap: "shy",
		badge: ".y.y/y.y.",
		design: "Helmeted stone face",
		motion: "Sweeps a beam across an eye",
		gear: [
			[
				12,
				3,
				"..kkkkk/.kbbbbbk/kbbbbbbbk/kssbssbsk/kbkbkbbbk/kbbbbbsbk/kbbssbbbk/.kbbbbbk/..kkkkk",
			],
			[5, 7, ".kk/kaak/kapak/.kaak/..kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.18)), beat);
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "w/w/w/w/w/w/w/w");
			put(x - 2, 5 + beat, "www/yky");
		},
	}),
	character({
		name: "Nuba",
		trait: "Kushite jewelry",
		personality: "Gentle",
		signature: "Nuba’s gem shine",
		colors: "ffc745 8b693a fff27c",
		face: 6,
		actions: "love wave nod",
		tap: "love",
		badge: ".yy./.yy.",
		design: "Gold collar crest with gem details",
		motion: "Lights four gem shapes in sequence",
		gear: [
			[10, 5, ".k........k/kyk......kyk/kaykk..kkyak/.kayykkyyak/..kaayyaak/...kaaaak/....kkkk"],
			[5, 7, "..k/.kyk/kyhyk/.kyk/.kdk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? ".y/yhy/.y" : t < 23 ? "y..y/.y" : "y");
			}
		},
	}),
	character({
		name: "Lyd",
		trait: "Lydian coinage",
		personality: "Determined",
		signature: "Lydian coinage toss",
		colors: "ffa626 8b592a ffdca1",
		face: 7,
		actions: "walk proud nod",
		tap: "excited",
		badge: "y.y./yyyy",
		design: "Amber coin crest with fork details",
		motion: "Tosses a coin over the crest",
		gear: [
			[11, 4, "...kkkk/..kyyyyk/.kywyttyk/kyyttytyk/kytwyytyk/.kytttyk/..kyyyk/...kkk"],
			[4, 6, ".k..k/ktkktk/ktktk/ktktk/.kttk/..ktk/..ktk/..kaak/...kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), ".y/yh/.y");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "yy");
		},
	}),
	character({
		name: "Harpa",
		trait: "Phoenician dye",
		personality: "Methodical",
		signature: "Phoenician dye puff",
		colors: "b24d8b 642b5e ffdca1",
		face: 10,
		actions: "debug nod type",
		tap: "wink",
		badge: "y..y/yyyy",
		design: "Purple dye jar",
		motion: "Puffs out two ink shapes",
		gear: [
			[12, 3, "...kkk/..kvvvk/..kvkvk/.kvpppvk/kvvpppvvk/kvvpvvvpk/.kvvvvvk/..kvvvk/...kkk"],
			[3, 6, "..k/.kak/kaak/kaaak/kaadak/.kaddak/..kkkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, "v/vv", true);
			put(6 - pulse, 7 - pulse - beat, "v.v/.v", true);
		},
	}),
	character({
		name: "Zapo",
		trait: "Zapotec terraces",
		personality: "Adventurous",
		signature: "Zapo’s seed climb",
		colors: "a4d744 5d723a fff27c",
		face: 6,
		actions: "hop walk look",
		tap: "wave",
		badge: "yy.y/y.yy",
		design: "Planted hillside",
		motion: "Climbs a staircase of seed marks",
		gear: [
			[11, 5, ".......kkk/.....kkgggk/...kkggtttk/.kkggtttggk/kggtttggttk/ktttggttttk/.kkkkkkkkk"],
			[4, 11, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(6 + 2 * i, 11 - i, i === Math.floor(f / 5) ? "y.y/.t" : "yy");
		},
	}),
	character({
		name: "Chimu",
		trait: "Chimú relief walls",
		personality: "Curious",
		signature: "Chimu’s fish wave",
		colors: "e7ba72 7f6351 ffdca1",
		face: 12,
		actions: "inspect look nod",
		tap: "wink",
		badge: "yy../yyy.",
		design: "Adobe fish frieze",
		motion: "Sends a wave of fish shapes across the crest",
		gear: [
			[
				10,
				5,
				".kkkkkkkkkkk/ktttttttttttk/ktlltltlltttk/ktltllllttltk/ktlltlttllltk/ktttttttttttk/.kkkkkkkkkkk",
			],
			[3, 10, "..k/.kak/kaak/kaaak/kaadak/.kaddak/..kkkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), -Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(
					4 + 3 * i,
					6 + Math.round(4 * Math.sin(f * 0.2 + i * 0.8)),
					i % 3 ? "u/u" : "..u.u/ummuu/..u.u",
				);
		},
	}),
	character({
		name: "Wari",
		trait: "Wari textiles",
		personality: "Proud",
		signature: "Wari textiles roll",
		colors: "ef5050 832d40 c3ff92",
		face: 1,
		actions: "proud wave stretch",
		tap: "wave",
		badge: ".yyy/..yy",
		design: "Woven fringe",
		motion: "Spins three thread shapes around the crest",
		gear: [
			[12, 5, ".kkkkkkk/krylrylrk/kylrylryk/krylrylrk/kyryryryk/klklklklk/.k.k.k.k"],
			[5, 8, ".kkk/kyyyk/kaaak/kayak/kakak/.kkak/...k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.22 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), "v.w/.v/w.v");
			}
		},
	}),
	character({
		name: "Ashur",
		trait: "Assyrian relief carving",
		personality: "Helpful",
		signature: "Ashur’s chip chop",
		colors: "95aec3 555d7a fff27c",
		face: 3,
		actions: "wave catch nod",
		tap: "wave",
		badge: "yyy./y.y.",
		design: "Incised wing",
		motion: "Breaks a chip into two halves",
		gear: [
			[11, 5, ".kkkkkkkkk/kbbbbbbbbbk/kbsyssysbbk/kbbyylybbbk/kbsssysssbk/kbbbbbbbbbk/.kkkkkkkkk"],
			[4, 10, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(12 - pulse * 2, 8 - beat, "t..l/..tt", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "yy", true);
		},
	}),
	character({
		name: "Hatti",
		trait: "Hittite chariots",
		personality: "Serene",
		signature: "Hatti’s dust dash",
		colors: "cc9150 714e40 89fff2",
		face: 0,
		actions: "sit look love",
		tap: "love",
		badge: ".y.y/.yyy",
		design: "Chariot wheels",
		motion: "Dashes through streaks of dust pixels",
		gear: [
			[
				10,
				4,
				"...k..kkk/..ktkktttkkk/..ktttttttttk/..kllllkktkk/.ktytkkktytk/ktkyktktkyktk/.ktytk.ktytk/..kkk...kkk",
			],
			[4, 6, ".k..k/kakkak/kakkak/kaaaak/.kaak/.kaak/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.2)), -beat);
			for (let i = 0; i < 3; i++)
				put(22 - ((f * (i + 1) + 4 * i) % 22), 2 + i * 4 + beat, i ? "yy..y" : "t..l/.t");
		},
	}),
];
