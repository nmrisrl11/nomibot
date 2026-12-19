import { character } from "../shared/character.js";
export const festivals = [
	character({
		name: "Rio",
		trait: "Feather costume parade",
		personality: "Sprightly",
		signature: "Rio’s confetti dance",
		colors: "fb7460 893f48 c3ff92",
		face: 8,
		actions: "dance wave hop",
		tap: "dance",
		badge: "y..y/oyyo",
		design: "Coral mask crest with fan details",
		motion: "Spins three confetti shapes around the crest",
		gear: [
			[
				10,
				4,
				"...kkkkkk/..kaaaaaak/.kaayyyyaak/kaaakkaakaak/kaawwaawwaak/.kaaayyaaak/..kaakkaak/...kk..kk",
			],
			[3, 8, ".k..k/kmkkmk/kugkguk/kgugugk/.kgugk/.kggk/..kgk/...k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.29)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.32 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), "p.y/.m");
			}
		},
	}),
	character({
		name: "Holi",
		trait: "Holi color play",
		personality: "Daring",
		signature: "Color toss",
		colors: "ff8cae 8b4b70 89fff2",
		face: 4,
		actions: "shake hop proud",
		tap: "excited",
		badge: ".yy./yyyo",
		design: "Pink bowl crest with plume details",
		motion: "Throws two crossing arcs of colored powder",
		gear: [
			[
				10,
				4,
				"....k..kk/..kkgkkrrkk/.kyyryyggyyk/kwaaaaaaaawk/.kawwwwwwak/..kaaaaaak/...kddddk/....kkkk",
			],
			[3, 8, ".k/kak/kaak/.kaak/kwwaak/.kwwaak/..kwwak/..kdddk/...kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 7; i++) {
				const t = (f + i * 2) % 24;
				put(4 + t, 10 - Math.round(7 * Math.sin(t * 0.13)) + (i % 3), i % 2 ? "p.v" : "y.g", true);
			}
		},
	}),
	character({
		name: "Loi",
		trait: "Loi Krathong",
		personality: "Dreamy",
		signature: "River offering",
		colors: "ffc745 8b693a ffdca1",
		face: 6,
		actions: "nap stretch yawn",
		tap: "shy",
		badge: "yoyo/oyoy",
		design: "Banana leaf float",
		motion: "Carries a flickering candle across rippling water",
		gear: [
			[12, 5, "....k/...kyk/.kkoyokk/kgkktkkgk/.kgggggk/..ktttk/...kkk"],
			[5, 10, "..k/.kpk/kpypk/.kpk/.kgk/..k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.floor(f * 0.4) - 7, beat);
			put(8 + Math.floor(f * 0.4), 3 + beat, "y/oy");
			put(5, 12, "uummuummuummuummuummuu");
		},
	}),
	character({
		name: "Sako",
		trait: "Cherry blossom viewing",
		personality: "Agile",
		signature: "Sako’s petal scatter",
		colors: "ff8cae 8b4b70 c3ff92",
		face: 2,
		actions: "hop stretch catch",
		tap: "dance",
		badge: "yyy./..yy",
		design: "Pink tree crest with petal details",
		motion: "Sends petal shapes over two splashing arcs",
		gear: [
			[10, 4, "....kkk/..kkgggkk/.kgggygggk/kgggggggggk/.kgggggggk/..kkttkkk/...kttk/....kk"],
			[5, 8, "..k/.kpk/kppwk/.kppk/..kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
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
					i === 1 ? "pp/.w" : "p",
					true,
				);
			}
		},
	}),
	character({
		name: "Pahi",
		trait: "Pahiyas harvest festival",
		personality: "Proud",
		signature: "Pahi’s fruit fan",
		colors: "a4d744 5d723a 89fff2",
		face: 2,
		actions: "proud wave stretch",
		tap: "wave",
		badge: "y..y/.yy.",
		design: "Lime house crest with leaf details",
		motion: "Fans out paired fruit shapes",
		gear: [
			[10, 4, ".....k/....krk/...krrrk/..krrrrrk/.krrrrrrrk/kttwtttwttk/ktttkkktttk/.kkk...kkk"],
			[4, 8, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? ".g/ror/.r" : "g/g",
					true,
				);
		},
	}),
	character({
		name: "Sino",
		trait: "Sinulog procession",
		personality: "Warm",
		signature: "Sino’s flag wave",
		colors: "ef5050 832d40 f8faff",
		face: 7,
		actions: "love dance wave",
		tap: "love",
		badge: "yyyy/y..y",
		design: "Red hat crest with plume details",
		motion: "Sends a wave of flag shapes across the crest",
		gear: [
			[9, 6, "...kkkkkk/..kaaaaaak/.kahaaaaaak/.kddddddddkk/kaaaaaaaaaaak/.kkkkkkkkkkk"],
			[3, 7, ".k/kak/kaak/.kaak/kwwaak/.kwwaak/..kwwak/..kdddk/...kkk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.34 + i * 0.8)), i % 3 ? "r/r" : "ryr/r/r");
		},
	}),
	character({
		name: "Song",
		trait: "Songkran",
		personality: "Swift",
		signature: "Songkran splash",
		colors: "34b9be 246278 ffdca1",
		face: 5,
		actions: "walk hop wink",
		tap: "excited",
		badge: ".yy./y..y",
		design: "Teal bucket crest with wave details",
		motion: "Sends drop shapes over two splashing arcs",
		gear: [
			[
				10,
				4,
				"...kkkkk/..kbbbbbk/.kbkkkkkbk/kaaaaaaaaak/kammummumak/.kaaaaaadk/.kdddddddk/..kkkkkkk",
			],
			[5, 11, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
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
		name: "Bunty",
		trait: "Bunting fair",
		personality: "Bold",
		signature: "Bunting fair flutter",
		colors: "ffa626 8b592a fff27c",
		face: 0,
		actions: "proud shake walk",
		tap: "excited",
		badge: "yy../..yy",
		design: "Amber flags crest with rope details",
		motion: "Flutters between two flag shapes",
		gear: [
			[
				9,
				5,
				".k....k...k/kykk.kyk.kyk/kaarkkmmkkyyk/kaak.kmk.kyk/ktk..ktk.ktk/ktk..ktk.ktk/.k....k...k",
			],
			[6, 6, ".kk/ktyk/kytk/ktyk/kytk/ktyk/.kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(1 + beat, 4 + Math.round(3 * Math.sin(f * 0.29)), "ryr/r/r", true);
			put(4 + beat, 11 + beat, "rr/.rr", true);
		},
	}),
	character({
		name: "Lantern",
		trait: "Pingxi sky lanterns",
		personality: "Helpful",
		signature: "Lantern’s star rise",
		colors: "d85b43 773239 c3ff92",
		face: 6,
		actions: "wave catch nod",
		tap: "wave",
		badge: "y.y./.y.y",
		design: "Sky lantern",
		motion: "Raises three star shapes in staggered columns",
		gear: [
			[12, 4, "...kkk/..krrrk/.krryrrk/krryryrrk/.kryyyrk/.krryrrk/..kyyyk/...kkk"],
			[6, 11, ".k/kyk/.kyk/kyk/.kyk/kyk/.k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 7) % 12), i === 1 ? ".h/yhy/.h" : "h/h");
		},
	}),
	character({
		name: "Gion",
		trait: "Gion Matsuri",
		personality: "Patient",
		signature: "Gion Matsuri glide",
		colors: "f3cd95 856d63 ffdca1",
		face: 1,
		actions: "look inspect sit",
		tap: "shy",
		badge: "yyy./.yyy",
		design: "Cream cart crest with fringe details",
		motion: "Glides under a floating bell",
		gear: [
			[
				10,
				4,
				"...kkkkkk/..kaaaaaak/.kayyyyyyak/kaaaaaaaaaak/krrryyyrrryk/kttttttttttk/.kbbkkkkbbk/..kk....kk",
			],
			[5, 7, ".kkk/kyyyk/kaaak/kayak/kakak/.kkak/...k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.13)), -Math.floor(pulse / 2));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".y/yyy/.t");
			put(8 + Math.floor(x / 2), 9 - beat, "yy..y", true);
		},
	}),
	character({
		name: "Sambi",
		trait: "Taiko drum festival",
		personality: "Playful",
		signature: "Taiko rhythm",
		colors: "36b68c 25615e ffdca1",
		face: 6,
		actions: "dance hop wink",
		tap: "dance",
		badge: ".y../yyy.",
		design: "Jade drums crest with plume details",
		motion: "Crosses two drumsticks above the drum for a syncopated beat",
		gear: [
			[10, 6, "..kkk..kkkk/.kaaakkyyyyk/.ktytkkatyak/.ktttkkaytak/.kyyykkttttk/..kkk..kkkk"],
			[3, 6, ".k/kak/kaak/.kaak/kwwaak/.kwwaak/..kwwak/..kdddk/...kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 7; i++) {
				put(10 + i, 2 + i + (f % 4), "ll");
				put(20 - i, 1 + i + ((f + 2) % 5), "tt");
			}
		},
	}),
	character({
		name: "Yuki",
		trait: "Sapporo snow festival",
		personality: "Gentle",
		signature: "Yuki’s flake shine",
		colors: "81d6ec 4b718f c3ff92",
		face: 10,
		actions: "love wave nod",
		tap: "love",
		badge: ".y.y/y.y.",
		design: "Ice castle crest with ice details",
		motion: "Lights four flake shapes in sequence",
		gear: [
			[10, 5, "..k.k..k.k/.kakakkakak/.kaaakkaaak/.kaaakkaaak/.kaaaaaaaak/.kaaayyaak/..kkkkkkk"],
			[5, 13, ".kkk/kwhwk/kmwmk/.kuk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? ".h/whw/.w" : t < 23 ? "h..h/.h" : "h");
			}
		},
	}),
	character({
		name: "Obon",
		trait: "Bon dance",
		personality: "Serene",
		signature: "Bon dance sway",
		colors: "9974da 573f86 c3ff92",
		face: 2,
		actions: "sit look love",
		tap: "love",
		badge: ".yy./.yy.",
		design: "Paper lantern",
		motion: "Sways beneath a drifting light",
		gear: [
			[11, 4, "...kkkk/..kttttk/.krwwwwrk/krwwrrwwrk/.krwwwwrk/..kttttk/...krkk/....k"],
			[3, 9, ".k..k/kmkkmk/kugkguk/kgugugk/.kgugk/.kggk/..kgk/...k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.12)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.29 + i)),
					1 + i * 3 + beat,
					i === 0 ? ".h/yhy/.h" : "h/h",
				);
		},
	}),
	character({
		name: "Masq",
		trait: "Venice Carnival",
		personality: "Determined",
		signature: "Masq’s star spin",
		colors: "537be8 33438d ffdca1",
		face: 2,
		actions: "walk proud nod",
		tap: "excited",
		badge: "y.y./yyyy",
		design: "Venetian mask",
		motion: "Traces a spiral with a star at its tip",
		gear: [
			[11, 5, "...k...k/.kkykkkykk/kvvyvyvyvvk/kvvwwywwvvk/.kvyyvyyvk/..kkkykkk/.....k"],
			[5, 10, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.33 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "h" : ".h/yhy/.h",
				);
			}
		},
	}),
	character({
		name: "Ballo",
		trait: "Balloon mass ascent",
		personality: "Observant",
		signature: "Ballo’s cloud rise",
		colors: "fe893c 8b4a36 fff27c",
		face: 0,
		actions: "look nod inspect",
		tap: "shy",
		badge: "y..y/yyyy",
		design: "Orange balloon crest with stripe details",
		motion: "Raises three cloud shapes in staggered columns",
		gear: [
			[11, 3, "...kkkk/..kaaaak/.kaywwyak/kaaywwyaak/kaaywwyaak/.kaywwyak/..kayyak/...kttk/....kk"],
			[5, 6, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 4) % 12), i === 1 ? ".ww/wwww" : "w/w");
		},
	}),
	character({
		name: "Kaday",
		trait: "Kadayawan flowers",
		personality: "Adventurous",
		signature: "Kaday’s bud bloom",
		colors: "b24d8b 642b5e fff27c",
		face: 6,
		actions: "hop walk look",
		tap: "wave",
		badge: "yy.y/y.yy",
		design: "Plum cluster crest with flower details",
		motion: "Bursts into a rotating ring of bud shapes",
		gear: [
			[11, 8, "....kkkk/..kkaaaak/.kaaayaak/..kkkkkk"],
			[5, 7, "..k/.kpk/kpypk/.kpk/.kgk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), beat);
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
		name: "Nebi",
		trait: "Nebuta float parade",
		personality: "Curious",
		signature: "Nebi’s lantern carry",
		colors: "ef5050 832d40 ffdca1",
		face: 14,
		actions: "inspect look nod",
		tap: "wink",
		badge: "yy../yyy.",
		design: "Red face crest with flame details",
		motion: "Tosses a lantern over the crest",
		gear: [
			[11, 8, "..kkkkkk/.kaaaaaak/kaykkkkk/.kk"],
			[5, 7, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.32)), -Math.floor(pulse / 2));
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), "rr/yy/rr");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "rr");
		},
	}),
	character({
		name: "Drummer",
		trait: "Dragon boat festival",
		personality: "Careful",
		signature: "Drummer’s wave rush",
		colors: "67bf52 3e6541 c3ff92",
		face: 4,
		actions: "inspect type look",
		tap: "shy",
		badge: ".yyy/..yy",
		design: "Dragon prow",
		motion: "Dashes through streaks of wave pixels",
		gear: [
			[
				9,
				6,
				".kkk.........k/kggrkk.k.k..kgk/.kggkykykykkgk/..kgggggggggk/...krrrrrrrk/....kkkkkkk",
			],
			[5, 7, ".kkk/kyyyk/katak/katak/kyyyk/.kkk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.2)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(22 - ((f * (i + 1) + 4 * i) % 22), 2 + i * 4 + beat, i ? "mm..m" : ".mm/uu");
		},
	}),
	character({
		name: "Falla",
		trait: "Las Fallas",
		personality: "Inventive",
		signature: "Las Fallas burst",
		colors: "ffc745 8b693a fff27c",
		face: 6,
		actions: "type debug inspect",
		tap: "wink",
		badge: "yyy./y.y.",
		design: "Gold tower crest with flower details",
		motion: "Bursts into a rotating ring of flame shapes",
		gear: [
			[11, 4, "...k.k.k/..kakakak/..kaaaaak/..kaawaak/..kaaaaak/.kaaawaaak/.kaaaaaaak/..kkkkkkk"],
			[5, 6, "..k/.kpk/kpypk/.kpk/.kgk/..k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 5; i++) {
				const a = f * 0.07 + 1.257 * i;
				put(
					14 + Math.round((3 + 2 * pulse) * Math.cos(a)),
					6 + Math.round((1 + pulse) * Math.sin(a)),
					".r/oyo/.y",
				);
			}
		},
	}),
	character({
		name: "Carpet",
		trait: "Flower carpet festival",
		personality: "Methodical",
		signature: "Carpet’s flower build",
		colors: "e65176 7e2d53 ffdca1",
		face: 11,
		actions: "debug nod type",
		tap: "wink",
		badge: ".y.y/.yyy",
		design: "Rose grid crest with petal details",
		motion: "Stacks flower shapes in two rows",
		gear: [
			[10, 5, ".kkkkkkkkk/kawawawawak/kaaaaaaaaak/kawawawawak/kaaaaaaaaak/kawawawawak/.kkkkkkkkk"],
			[5, 10, "..k/.kpk/kppwk/.kppk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), -Math.floor(pulse / 2));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, ".p/pyp/.p");
		},
	}),
];
