import { character } from "../shared/character.js";
export const exploration = [
	character({
		name: "Needly",
		trait: "Trail compass",
		personality: "Impish",
		signature: "Magnetic north",
		colors: "ef5050 832d40 f8faff",
		face: 3,
		actions: "dance hop look",
		tap: "dance",
		badge: "c..c/occo",
		design: "Red compass crest with stripe details",
		motion: "Swings past north and settles on a bearing",
		gear: [
			[11, 4, "....k/..kkykk/.kbbbbbk/kbkkrrkbk/kbkrrkkbk/kbkbkkkbk/.kbbbbbk/..kkkkk"],
			[5, 9, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			const t = (1 - f / 39) * Math.sin(f * 0.4) * 3;
			for (let i = -6; i <= 6; i++)
				put(15 + Math.round(i * Math.sin(t)), 7 - Math.round(i * Math.cos(t)), i < 0 ? "pp" : "bb");
		},
	}),
	character({
		name: "Mapsy",
		trait: "Contour map",
		personality: "Watchful",
		signature: "Contour map scan",
		colors: "67bf52 3e6541 ffdca1",
		face: 2,
		actions: "look nod shake",
		tap: "shy",
		badge: ".cc./ccco",
		design: "Folded contours",
		motion: "Sweeps a beam across a peak",
		gear: [
			[11, 5, "..k..kk..k/.kgkkwwkkgk/kwgwwwwgwwk/kwgwwggwwwk/kwwggwwwgwk/kwkkwwkkwwk/.k..kk..kk"],
			[4, 7, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.24)), -Math.floor(pulse / 2));
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "w/w/w/w/w/w/w/w");
			put(x - 2, 5 + beat, ".w/ggg");
		},
	}),
	character({
		name: "Bino",
		trait: "Field binoculars",
		personality: "Attentive",
		signature: "Distant sighting",
		colors: "6eaa64 415b4a ffdca1",
		face: 8,
		actions: "inspect type dance",
		tap: "shy",
		badge: "coco/ococ",
		design: "Moss eyes crest with glass details",
		motion: "Pans across the horizon to follow a flapping bird",
		gear: [
			[10, 6, "..kkk..kkk/.kbbbkkbbbk/kbmmmbbmmmbk/kbmumbbmumbk/.kbbbkkbbbk/..kkk..kkk"],
			[3, 7, "...kk/..kwwk/.kwhbwk/kwbbwbk/kwwbbwk/.kwwwk/..kkk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.floor(f * 0.23) - 4, 0);
			put(3 + Math.floor(f * 0.6), 3 + beat, beat ? "k...k/.k.k/..k" : ".kkk/k...k");
		},
	}),
	character({
		name: "Cairny",
		trait: "Trail cairn",
		personality: "Clever",
		signature: "Trail cairn build",
		colors: "7792ac 464e6f f8faff",
		face: 2,
		actions: "type debug shake",
		tap: "wink",
		badge: "ccc./..cc",
		design: "Trail cairn",
		motion: "Stacks stone shapes in two rows",
		gear: [
			[11, 5, "....kk/...kbbk/..kttttk/..kbbbbsk/.kssttttk/kttbbbbbbk/.kkkkkkkk"],
			[4, 6, ".k.k/kgkgk/kgkggk/kggggk/.kggk/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, "bb/bs");
		},
	}),
	character({
		name: "Flaggy",
		trait: "Summit flag",
		personality: "Nimble",
		signature: "Summit flag flutter",
		colors: "fe893c 8b4a36 ffdca1",
		face: 14,
		actions: "hop stretch walk",
		tap: "dance",
		badge: "c..c/.cc.",
		design: "Summit pennant",
		motion: "Flutters between two flag shapes",
		gear: [
			[
				11,
				3,
				".....kkkk/....kbrrrk/....kbrkk/....kbk/...kwwwk/..kbwwwbk/.kbbwwbbbk/kbbbwwbbbbk/.kkkkkkkkk",
			],
			[4, 11, ".kkk/kaaak/.kyaak/.kykk/.ktk/..k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(1 + beat, 4 + Math.round(3 * Math.sin(f * 0.24)), "ryr/r/r", true);
			put(4 + beat, 11 + beat, "rr/.rr", true);
		},
	}),
	character({
		name: "Depth",
		trait: "Depth sounding",
		personality: "Calm",
		signature: "Sounding line",
		colors: "81d6ec 4b718f 89fff2",
		face: 3,
		actions: "look inspect nod",
		tap: "shy",
		badge: "cccc/c..c",
		design: "Ice weight crest with thread details",
		motion: "Pays out a marked cable and lowers a weight into blue water",
		gear: [
			[11, 5, "..kkkkkk/.kbbbbbbk/..kkbbkk/..kbbbbk/.kbbbbbbk/kbbbbbbbbk/.kkkkkkkk"],
			[6, 8, ".k/kyk/.kyk/kyk/.kyk/kyk/.k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i <= pulse * 2; i++) put(21, 3 + i, i % 2 ? "b" : "w");
			put(20, 4 + pulse * 2, "sss/.s");
			put(17, 9, "ummuuummuu");
		},
	}),
	character({
		name: "Sext",
		trait: "Triangulation baseline",
		personality: "Precise",
		signature: "Sext’s beam scan",
		colors: "b5c6cc 65697f fff27c",
		face: 14,
		actions: "debug nod walk",
		tap: "wink",
		badge: ".cc./c..c",
		design: "Silver tripod crest with glass details",
		motion: "Sweeps a beam across a beam",
		gear: [
			[
				10,
				4,
				"...kkkkkk/..kbbbbbbk/...kkyykk/...ktttk/..ktktktk/.ktkktkktk/ktk.ktk.ktk/.k...k...k",
			],
			[3, 9, "...kk/..kwwk/.kwhbwk/kwbbwbk/kwwbbwk/.kwwwk/..kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.12)), beat);
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "y/y/y/y/y/y/y/y");
			put(x - 2, 5 + beat, "yh/y");
		},
	}),
	character({
		name: "Trail",
		trait: "Blaze marking",
		personality: "Valiant",
		signature: "Blaze marking stamp",
		colors: "d85b43 773239 c3ff92",
		face: 6,
		actions: "proud shake sit",
		tap: "excited",
		badge: "cc../..cc",
		design: "Blazed trunk",
		motion: "Strikes down with a mark and sends out sparks",
		gear: [
			[11, 4, "...kkkk/..kggggk/.kggggggk/kggggggggk/.kktwwtkk/..ktrrtk/..kttttk/...kkkk"],
			[5, 13, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), Math.floor(pulse / 2));
			const y = Math.min(9, f % 17);
			put(14, y, "yy/y");
			if (y > 6) put(6 + beat, 10 - (f % 4), "y.y/..y", true);
		},
	}),
	character({
		name: "Nav",
		trait: "Satellite navigation",
		personality: "Affectionate",
		signature: "Nav’s pin pulse",
		colors: "428de2 2b4c8a c3ff92",
		face: 3,
		actions: "love dance look",
		tap: "love",
		badge: "c.c./.c.c",
		design: "Azure locator crest with dot details",
		motion: "Sends a wave of pin shapes across the crest",
		gear: [
			[12, 4, "...kkk/..kaaak/.kawwwak/.kawkwak/.kawwwak/..kaaak/...kak/....k"],
			[5, 11, ".k.k/krkgk/kykuk/.k.k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.32 + i * 0.8)), i % 3 ? "r/r" : "r/rw/r");
		},
	}),
	character({
		name: "Topo",
		trait: "Elevation profile",
		personality: "Resolute",
		signature: "Topo’s peak climb",
		colors: "a4d744 5d723a c3ff92",
		face: 10,
		actions: "walk proud catch",
		tap: "excited",
		badge: "ccc./.ccc",
		design: "Elevation plot",
		motion: "Climbs a staircase of peak marks",
		gear: [
			[11, 5, ".........k/...k....kyk/..kyk..kyyk/..kyykkyyyk/.kyyyyyyyyk/kyyyyyyyyyk/.kkkkkkkkk"],
			[6, 13, "..k/.kmk/.kmk/kmk/.kmk/..k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), Math.floor(pulse / 2));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(6 + 2 * i, 11 - i, i === Math.floor(f / 5) ? ".w/ggg" : "ww");
		},
	}),
	character({
		name: "Rafty",
		trait: "River mapping",
		personality: "Sleepy",
		signature: "River mapping glide",
		colors: "ffc745 8b693a c3ff92",
		face: 12,
		actions: "nap stretch wave",
		tap: "shy",
		badge: ".c../ccc.",
		design: "Gold raft crest with wave details",
		motion: "Glides under a drifting map",
		gear: [
			[10, 5, "..kkkkkkk/.kaaaaaaak/kayyyyyyyak/kayuuuuuyak/kayyyyyyyak/.kaaaaaaak/..kkkkkkk"],
			[5, 9, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.2)), Math.floor(pulse / 2));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, "wg/ug");
			put(8 + Math.floor(x / 2), 9 - beat, "ww..w", true);
		},
	}),
	character({
		name: "Cavey",
		trait: "Cave survey",
		personality: "Tender",
		signature: "Cave survey shine",
		colors: "545976 343153 f8faff",
		face: 12,
		actions: "love wave coffee",
		tap: "love",
		badge: ".c.c/c.c.",
		design: "Survey cavern",
		motion: "Lights four beam shapes in sequence",
		gear: [
			[11, 5, "...kkkkk/..kbbbbbk/.kbssbssbk/kbskkskksbk/kbsk.k.ksbk/kbk.kyk.kbk/.k...k...k"],
			[6, 7, ".kk/kyyk/kyhk/.ktk/.ktk/..k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "yh/y" : t < 23 ? "y..y/.y" : "y");
			}
		},
	}),
	character({
		name: "Tracker",
		trait: "Wildlife tracking",
		personality: "Inquisitive",
		signature: "Tracker’s track probe",
		colors: "cc9150 714e40 c3ff92",
		face: 8,
		actions: "inspect look dance",
		tap: "wink",
		badge: ".cc./.cc.",
		design: "Paw print",
		motion: "Follows a track from side to side",
		gear: [
			[12, 6, ".k..k..k/kbkkbkkbk/.kbkbkbk/..ktttk/.ktttttk/..kkkkk"],
			[4, 9, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.16)), Math.floor(pulse / 2));
			put(15 + Math.round(11 * Math.sin(f * 0.2)), 7 + beat, "tt/t.t");
			put(10, 10, "y".repeat(1 + pulse * 2));
		},
	}),
	character({
		name: "Compass",
		trait: "Marine chart",
		personality: "Tranquil",
		signature: "Marine chart sweep",
		colors: "525ba8 33326d ffdca1",
		face: 2,
		actions: "sit look shake",
		tap: "love",
		badge: "c.c./cccc",
		design: "Navy map crest with anchor details",
		motion: "Sweeps a boat along the rim",
		gear: [
			[
				10,
				4,
				".kk...kk/kwwkkkwwkk/kwgwwwggwwk/kwggrgwugwk/kwggrruuwwk/kwggwuuggwk/.kkwwkkkwwk/...kk...kk",
			],
			[5, 9, "..k/.kbk/kbbbk/.kbk/kbbbk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.16)), -Math.floor(pulse / 2));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, ".y/ttt");
			put(12 + x, 11, "yy.y..y");
		},
	}),
	character({
		name: "Mile",
		trait: "Distance marker",
		personality: "Speedy",
		signature: "Mile’s trail rush",
		colors: "34b9be 246278 89fff2",
		face: 5,
		actions: "walk hop stretch",
		tap: "excited",
		badge: "c..c/cccc",
		design: "Teal sign crest with step details",
		motion: "Dashes through streaks of trail pixels",
		gear: [
			[11, 4, "...kk/.kkttkkk/kaaaaaaak/kaaayaaaak/kaaaaaaak/.kkttkkk/..kttk/...kk"],
			[5, 7, "...k/..kbk/.kbbk/kbbbk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.17)), -beat);
			for (let i = 0; i < 3; i++)
				put(22 - ((f * (i + 1) + 4 * i) % 22), 2 + i * 4 + beat, i ? "yy..y" : "y..y/.y");
		},
	}),
	character({
		name: "Pirro",
		trait: "Expedition pennants",
		personality: "Confident",
		signature: "Pirro’s flag spread",
		colors: "fb7460 893f48 f8faff",
		face: 6,
		actions: "proud wave sit",
		tap: "wave",
		badge: "cc.c/c.cc",
		design: "Signal flags",
		motion: "Fans out paired flag shapes",
		gear: [
			[10, 7, ".kkkkkkkkkk/kttttttttttk/krrkyykuukk/krkkykkuk/.k..k..k"],
			[4, 10, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? "ryr/r/r" : "r/r",
					true,
				);
		},
	}),
	character({
		name: "View",
		trait: "Panorama lookout",
		personality: "Kind",
		signature: "View’s sun rise",
		colors: "d889b8 774a75 89fff2",
		face: 5,
		actions: "wave catch stretch",
		tap: "wave",
		badge: "cc../ccc.",
		design: "Mauve landscape crest with lens details",
		motion: "Raises three sun shapes in staggered columns",
		gear: [
			[9, 5, ".......k/....k.kykk/...kgk.kyyk/..kgggk.kgk/.kgggggkgggk/kuuuuuuuuuuuk/.kkkkkkkkkkk"],
			[4, 9, "..kk/.kbbk/kbuubk/kbmhbk/.kbbk/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 5) % 12), i === 1 ? ".y/yhy/.y" : "y/y");
		},
	}),
	character({
		name: "Notch",
		trait: "Trail journal",
		personality: "Venturesome",
		signature: "Trail journal trail",
		colors: "e7ba72 7f6351 c3ff92",
		face: 8,
		actions: "hop walk dance",
		tap: "wave",
		badge: ".ccc/..cc",
		design: "Sand book crest with pin details",
		motion: "Leaves a winding line trail",
		gear: [
			[9, 7, ".kkkk...kkkk/kwwwwkkkwwwwk/kwaawwwwwaawk/kwwwwwakkkkk/.kkkkkk"],
			[4, 6, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.2)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++)
				put(
					2 + ((f + 6 * i) % 25),
					3 + Math.round(2 * Math.sin(f * 0.21 + i)) + 2 * i,
					i === 0 ? "mmm" : "mm",
				);
		},
	}),
	character({
		name: "Geoza",
		trait: "Geocaching",
		personality: "Bouncy",
		signature: "Geocaching open",
		colors: "36b68c 25615e ffdca1",
		face: 8,
		actions: "dance wave proud",
		tap: "dance",
		badge: "ccc./c.c.",
		design: "Jade chest crest with lock details",
		motion: "Fans out paired key shapes",
		gear: [
			[
				10,
				4,
				"...kkkkkk/..kyyyyyyk/.kattaattak/kaaaaaaaaaak/kttttyyttttk/kaaaayyaaaak/kddddddddddk/.kkkkkkkkkk",
			],
			[5, 6, "..k/.kbk/kbkbk/kyyyk/kytyk/.kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(11 - i * 3 - Math.floor(pulse / 2), 2 + i * 3 + beat, i === 1 ? "yy/y.y" : "y/y", true);
		},
	}),
	character({
		name: "Wayra",
		trait: "Star navigation",
		personality: "Fearless",
		signature: "Wayra’s star drift",
		colors: "7263d2 433682 89fff2",
		face: 14,
		actions: "shake hop walk",
		tap: "excited",
		badge: ".c.c/.ccc",
		design: "Indigo stars crest with compass details",
		motion: "Glides under a floating star",
		gear: [
			[9, 7, "..k...k...k/.kyk.kwk.kyk/kyyykwwwkyyyk/.kyk.kwk.kyk/..k...k...k"],
			[5, 11, "..k/.kbk/kbruk/.kuk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), -beat);
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".h/yhy/.h");
			put(8 + Math.floor(x / 2), 9 - beat, "hh..h", true);
		},
	}),
];
