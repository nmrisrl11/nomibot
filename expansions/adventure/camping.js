import { character } from "../shared/character.js";
export const camping = [
	character({
		name: "Tenty",
		trait: "Pitching a tent",
		personality: "Proud",
		signature: "Tent pitch",
		colors: "fe893c 8b4a36 ffdca1",
		face: 2,
		actions: "proud wave stretch",
		tap: "wave",
		badge: "y..y/oyyo",
		design: "Orange tent crest with rope details",
		motion: "Raises a ridge pole and draws two guy lines taut",
		gear: [
			[
				10,
				4,
				".....kk/....kaak/...kayaak/..kayayaak/.kayakyyaak/kayakkkyyaak/kttttttttttk/.kkkkkkkkkk",
			],
			[6, 11, ".kk/ktyk/kytk/ktyk/kytk/ktyk/.kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 9; i++) put(13 - i, 4 + Math.round(i * (0.55 + pulse * 0.12)), "l", true);
			put(3, 11 + beat, "bb/.b", true);
		},
	}),
	character({
		name: "Coal",
		trait: "Campfire cooking",
		personality: "Helpful",
		signature: "Coal’s marshmallow rise",
		colors: "ffc745 8b693a c3ff92",
		face: 7,
		actions: "wave catch nod",
		tap: "wave",
		badge: ".yy./yyyo",
		design: "Gold flame crest with log details",
		motion: "Raises three marshmallow shapes in staggered columns",
		gear: [
			[11, 4, ".....k/...kkok/..krkook/.korroyk/.koyyyrok/krooyyyok/.kroooyk/..kkkkk"],
			[5, 12, "..kk/.kttk/ktytk/ktttk/.kttk/..kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 7) % 12), i === 1 ? "ww/wh" : "w/w");
		},
	}),
	character({
		name: "Hamm",
		trait: "Hammock lounging",
		personality: "Serene",
		signature: "Hammock swing",
		colors: "36b68c 25615e ffdca1",
		face: 9,
		actions: "sit look love",
		tap: "love",
		badge: "yoyo/oyoy",
		design: "Jade sling crest with thread details",
		motion: "Swings between fixed trees as a leaf drifts down",
		gear: [
			[10, 6, ".k........k/ktkk....kktk/kaaakkkkaaak/.kaaaaaaaak/..kaaaaaak/...kkkkkk"],
			[6, 7, ".k/kyk/.kyk/kyk/.kyk/kyk/.k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(4 * Math.sin(f * 0.16)), beat);
			put(4, 5, "t/t/t/t/t/t/t", true);
			put(7 + Math.floor(f / 3), 2 + Math.floor(f / 4), ".g/gg");
		},
	}),
	character({
		name: "Lan",
		trait: "Camp lantern",
		personality: "Gentle",
		signature: "Camp lantern glow",
		colors: "ffa626 8b592a c3ff92",
		face: 9,
		actions: "love wave nod",
		tap: "love",
		badge: "yyy./..yy",
		design: "Camp lantern",
		motion: "Lights four spark shapes in sequence",
		gear: [
			[12, 3, "...kkk/..kbbbk/.kbkkkbk/.ksssssk/.kbyyybk/.kbywybk/.kbyyybk/ksssssssk/.kkkkkkk"],
			[5, 11, "..kk/.kttk/ktktk/ktktk/.kttk/..kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "h.h/.y" : t < 23 ? "h..h/.h" : "h");
			}
		},
	}),
	character({
		name: "Pax",
		trait: "Backpack packing",
		personality: "Patient",
		signature: "Pax’s bottle stash",
		colors: "6eaa64 415b4a ffdca1",
		face: 7,
		actions: "look inspect sit",
		tap: "shy",
		badge: "y..y/.yy.",
		design: "Moss pack crest with strap details",
		motion: "Pulls two bottle shapes together",
		gear: [
			[
				10,
				4,
				"...kkkkkk/..kttttttk/.kaaaaaaaak/.kattttttak/ktaayyyyaatk/ktaattaaaatk/.kddddddddk/..kkkkkkkk",
			],
			[6, 8, ".kk/kttk/ktyk/kttk/ktyk/kttk/.kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(2 + 2 * pulse, 6 + beat, ".u/uuu/umu", true);
			if (pulse > 2) put(12, 3 + (f % 3), "u.u.u.u");
		},
	}),
	character({
		name: "Fleece",
		trait: "Sleeping bag",
		personality: "Playful",
		signature: "Sleeping bag curl",
		colors: "7263d2 433682 fff27c",
		face: 8,
		actions: "dance hop wink",
		tap: "dance",
		badge: "yyyy/y..y",
		design: "Indigo roll crest with zip details",
		motion: "Traces a spiral with a moon at its tip",
		gear: [
			[
				10,
				4,
				"...kkkkkk/..kaaaaaak/.kawaaaaaak/kawaaddddak/kawadddddak/.kawaaaaaak/..kaaaaaak/...kkkkkk",
			],
			[6, 9, ".kk/kbbk/kybk/kbyk/kybk/kbyk/.kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.12)), beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.25 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "y" : ".y/y/y/.y",
				);
			}
		},
	}),
	character({
		name: "Tarp",
		trait: "Rain tarp",
		personality: "Sprightly",
		signature: "Rain tarp spill",
		colors: "537be8 33438d ffdca1",
		face: 11,
		actions: "dance wave hop",
		tap: "dance",
		badge: ".yy./y..y",
		design: "Blue roof crest with rope details",
		motion: "Sends drop shapes over two splashing arcs",
		gear: [
			[10, 5, ".....kk/....kttk/...ktaatk/..ktaaaatk/.ktaaaaaatk/kttttttttttk/.kkkkkkkkkk"],
			[6, 12, ".kk/ktyk/kytk/ktyk/kytk/ktyk/.kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const t = (f + 6 * i) % 16;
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
		name: "Stake",
		trait: "Tent stakes",
		personality: "Bold",
		signature: "Tent stakes hit",
		colors: "95aec3 555d7a f8faff",
		face: 10,
		actions: "proud shake walk",
		tap: "excited",
		badge: "yy../..yy",
		design: "Steel pins crest with mallet details",
		motion: "Strikes down with a peg and sends out sparks",
		gear: [
			[
				10,
				5,
				".kk..kk..kk/kyykkrrkkmmk/kbk..kbk.kbk/.kbk.kbk.kbk/..kbkkbkkbk/...kbkbkbk/....k.k.k",
			],
			[4, 11, ".kkkk/kbbbbk/kbbbbk/.kktk/..ktk/..ktk/...k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			const y = Math.min(9, f % 17);
			put(14, y, "y/b/b");
			if (y > 6) put(6 + beat, 10 - (f % 4), "y.y/..y", true);
		},
	}),
	character({
		name: "Spork",
		trait: "Camp utensils",
		personality: "Daring",
		signature: "Camp utensils toss",
		colors: "b5c6cc 65697f ffdca1",
		face: 11,
		actions: "shake hop proud",
		tap: "excited",
		badge: "y.y./.y.y",
		design: "Silver fork crest with bowl details",
		motion: "Tosses a bean over the crest",
		gear: [
			[12, 4, ".k.k.k/kwkwkwk/kwkwkwk/kwwwwwk/.kkwkk/..kwk/..kwk/...k"],
			[5, 12, ".kkk/kwwwk/kayak/.kak/..k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), "g/gm");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "gg");
		},
	}),
	character({
		name: "Brewster",
		trait: "Camp coffee press",
		personality: "Observant",
		signature: "Plunger press",
		colors: "cc9150 714e40 f8faff",
		face: 0,
		actions: "look nod inspect",
		tap: "shy",
		badge: "yyy./.yyy",
		design: "Coffee press",
		motion: "Presses the filter down through a darkening coffee pot",
		gear: [
			[12, 4, "....k/..kkskk/.kbbbbbk/..kwwwbbk/..ktttkbk/..ktttbbk/.ksssssk/..kkkkk"],
			[5, 9, "..kk/.kttk/ktktk/ktktk/.kttk/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			const y = Math.floor(f / 6);
			put(13, 2 + y, "bbbbbb");
			put(15, 2, "b/".repeat(y + 1));
			put(8, 9 - (f % 7), "w/.w");
		},
	}),
	character({
		name: "Mat",
		trait: "Sleeping pad",
		personality: "Agile",
		signature: "Sleeping pad open",
		colors: "61dabe 3a7378 fff27c",
		face: 0,
		actions: "hop stretch catch",
		tap: "dance",
		badge: ".y../yyy.",
		design: "Partly rolled pad",
		motion: "Fans out paired air shapes",
		gear: [
			[10, 6, "...kk/..kmmkk/.kmumuukkkk/kumuummmmmmk/.kuuuummmmmk/..kkkkkkkkk"],
			[6, 11, ".kk/kttk/ktyk/kttk/ktyk/kttk/.kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? "mmm/..m" : "m/m",
					true,
				);
		},
	}),
	character({
		name: "Butane",
		trait: "Camp stove",
		personality: "Warm",
		signature: "Camp stove pulse",
		colors: "428de2 2b4c8a ffdca1",
		face: 7,
		actions: "love dance wave",
		tap: "love",
		badge: ".y.y/y.y.",
		design: "Azure stove crest with flame details",
		motion: "Sends a wave of heat shapes across the crest",
		gear: [
			[10, 5, "....kk/...koyk/..kkyoykkk/.kbbbbbbbbk/..kaaayaak/..kaaaaaak/...kkkkkk"],
			[5, 13, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.32)), -Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.34 + i * 0.8)), i % 3 ? "o/o" : "o/.y/o");
		},
	}),
	character({
		name: "Marsh",
		trait: "Roasting marshmallows",
		personality: "Swift",
		signature: "Toasted sugar",
		colors: "f3cd95 856d63 ffdca1",
		face: 3,
		actions: "walk hop wink",
		tap: "excited",
		badge: ".yy./.yy.",
		design: "Cream sticks crest with flame details",
		motion: "Turns a marshmallow above the fire until it browns",
		gear: [
			[10, 5, "...k..k/..kakkakkk/.kaakaakaak/.kaayaayaak/.kaakaakaak/.kaakaakaak/..kk.kk.kk"],
			[5, 6, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(17, 3 + Math.floor(pulse / 2), "tttttttttt");
			put(13, 2 + Math.floor(pulse / 2), f < 21 ? "wwww/wwww/wwww" : "ltll/lytl/tttl");
			put(13, 8 + beat, ".y/ooy/rrro");
		},
	}),
	character({
		name: "Cooler",
		trait: "Ice chest",
		personality: "Determined",
		signature: "Ice chest open",
		colors: "34b9be 246278 ffdca1",
		face: 6,
		actions: "walk proud nod",
		tap: "excited",
		badge: "y.y./yyyy",
		design: "Teal box crest with handle details",
		motion: "Fans out paired ice shapes",
		gear: [
			[
				10,
				5,
				".kkkkkkkkkk/kyyyyyyyyyyk/kaaaattaaaak/kaaaattaaaak/kaaaattaaaak/kddddttddddk/.kkkkkkkkkk",
			],
			[5, 13, "..kk/.kttk/ktktk/ktktk/.kttk/..kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? ".w/wuw/.w" : "w/w",
					true,
				);
		},
	}),
	character({
		name: "Logan",
		trait: "Firewood stack",
		personality: "Inventive",
		signature: "Firewood stack build",
		colors: "a76c47 5e3b3b ffdca1",
		face: 1,
		actions: "type debug inspect",
		tap: "wink",
		badge: "y..y/yyyy",
		design: "Umber logs crest with rope details",
		motion: "Stacks log shapes in two rows",
		gear: [
			[10, 5, "..kkk.kkk/.ktttktttk/.ktytktytk/ktttttttttk/ktlttlttltk/ktttttttttk/.kkkkkkkkk"],
			[6, 7, ".kk/ktyk/kytk/ktyk/kytk/ktyk/.kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, ".tt/tll/.tt");
		},
	}),
	character({
		name: "Perch",
		trait: "Folding camp stool",
		personality: "Dreamy",
		signature: "Folding seat",
		colors: "e7ba72 7f6351 c3ff92",
		face: 2,
		actions: "nap stretch yawn",
		tap: "shy",
		badge: "yy.y/y.yy",
		design: "Sand chair crest with fold details",
		motion: "Extends crossed chair legs beneath a canvas seat",
		gear: [
			[11, 5, ".kk..kk/kttkkttk/kttkkttkk/kttttttttk/.ktkkkktk/ktk....ktk/.k......k"],
			[5, 6, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 6; i++) put(15 - Math.round(((i - 2) * pulse) / 3), 8 + i, "bb", true);
			put(10, 7, "oooooooooooo");
		},
	}),
	character({
		name: "Lace",
		trait: "Hiking boots",
		personality: "Adventurous",
		signature: "Trail ascent",
		colors: "af7752 624141 c3ff92",
		face: 7,
		actions: "hop walk look",
		tap: "wave",
		badge: "yy../yyy.",
		design: "Cocoa boots crest with hook details",
		motion: "Leaves alternating boot prints up a sloping trail",
		gear: [
			[10, 4, ".kk..kk/kaakkaak/kawkkawk/kaykkayk/kaaakaaakk/kaaaykaaayk/kbbbbkbbbbk/.kkkk.kkkk"],
			[3, 8, ".k.k.k/kwkwkwk/kwkwkwk/kwwwwk/.kkaaak/.kdddk/..kkk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(beat, -Math.floor(pulse / 2));
			for (let i = 0; i <= f / 6; i++) put(4 + 3 * i, 11 - i + (i % 2), "tt/ss/./ss");
		},
	}),
	character({
		name: "Glowstick",
		trait: "Glow stick",
		personality: "Careful",
		signature: "Glow stick shake",
		colors: "a4d744 5d723a ffdca1",
		face: 3,
		actions: "inspect type look",
		tap: "shy",
		badge: ".yyy/..yy",
		design: "Lime rod crest with strap details",
		motion: "Puffs out two light shapes",
		gear: [
			[12, 4, "....kk/...kbbk/...kbbk/...kwwk/...kaak/...kaak/..kaaaak/...kkkk"],
			[6, 10, ".kk/kttk/ktyk/kttk/ktyk/kttk/.kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, ".h/yhy/.h", true);
			put(6 - pulse, 7 - pulse - beat, "h.h/.h", true);
		},
	}),
	character({
		name: "Bivy",
		trait: "Bivouac shelter",
		personality: "Methodical",
		signature: "Shelter tuck",
		colors: "91a85b 535a45 fff27c",
		face: 10,
		actions: "debug nod type",
		tap: "wink",
		badge: "yyy./y.y.",
		design: "Low bivouac",
		motion: "Pulls a low cover shut under a drifting crescent moon",
		gear: [
			[10, 6, ".....kk/...kkuukk/..kuummuukk/.kussuummuuk/kussuuuuuuuuk/.kkkkkkkkkkk"],
			[4, 10, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(7, 8, "u".repeat(4 + 3 * pulse) + "/mmm");
			put(3 + Math.floor(f / 2), 2 + beat, "yy/y/yy");
		},
	}),
	character({
		name: "Canteen",
		trait: "Camp canteen",
		personality: "Curious",
		signature: "Camp canteen pour",
		colors: "525ba8 33326d c3ff92",
		face: 10,
		actions: "inspect look nod",
		tap: "wink",
		badge: ".y.y/.yyy",
		design: "Navy flask crest with strap details",
		motion: "Ducks beneath a shower of drop shapes",
		gear: [
			[12, 4, "...kk/..kbbk/..kaak/.kaaaak/kaaawaak/kaaayaak/.kddddk/..kkkk"],
			[6, 8, ".kk/kttk/ktyk/kttk/ktyk/kttk/.kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 7) % 13, ".u/mhm/.u");
		},
	}),
];
