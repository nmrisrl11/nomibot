import { character } from "../shared/character.js";
export const holidays = [
	character({
		name: "Noel",
		trait: "Christmas ornaments",
		personality: "Tranquil",
		signature: "Noel’s bell sway",
		colors: "ef5050 832d40 c3ff92",
		face: 8,
		actions: "sit look dance",
		tap: "love",
		badge: "c..c/occo",
		design: "Red bauble crest with pine details",
		motion: "Sways beneath a drifting bell",
		gear: [
			[11, 4, "....kk/...kyyk/..kaaaak/.kaaayaak/kayaaaayak/.kayyyyak/..kaaaak/...kkkk"],
			[5, 7, "..k/.kgk/kgggk/.kgk/kgggk/.ktk/..k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.14)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.32 + i)),
					1 + i * 3 + beat,
					i === 0 ? ".y/yyy/.t" : "y/y",
				);
		},
	}),
	character({
		name: "Solly",
		trait: "Winter solstice",
		personality: "Kind",
		signature: "Solly’s ray rise",
		colors: "525ba8 33326d 89fff2",
		face: 13,
		actions: "wave catch coffee",
		tap: "wave",
		badge: ".cc./ccco",
		design: "Navy sun crest with ice details",
		motion: "Raises three ray shapes in staggered columns",
		gear: [
			[
				10,
				3,
				".k...k...k/kyk.kyk.kyk/.kkkyyykkk/.kyyyyyyyk/kyyywhyyyyk/.kyyyyyyyk/.kkkyyykkk/kyk.kyk.kyk/.k...k...k",
			],
			[5, 10, ".kkk/kwhwk/kmwmk/.kuk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 5) % 12), i === 1 ? "y/.y/..h" : "y/y");
		},
	}),
	character({
		name: "Diya",
		trait: "Diwali lamps",
		personality: "Tender",
		signature: "Lamp glow",
		colors: "ffa626 8b592a 89fff2",
		face: 13,
		actions: "love wave coffee",
		tap: "love",
		badge: "coco/ococ",
		design: "Amber lamp crest with flower details",
		motion: "A flame grows from the wick and leans with the breeze",
		gear: [
			[10, 4, ".....k/....kyk/...kyoyk/.kkkkykkkk/kyaaaaaaayk/.kaaaaaaak/..kdddddk/...kkkkk"],
			[5, 7, "..k/.kpk/kpypk/.kpk/.kgk/..k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i <= pulse + 1; i++)
				put(15 + Math.round(i * 0.4 * Math.sin(f * 0.25)), 7 - i, "oy");
			put(9 - pulse, 4 + beat, "y/.y", true);
		},
	}),
	character({
		name: "Eidi",
		trait: "Eid al-Fitr",
		personality: "Calm",
		signature: "Eid al-Fitr shine",
		colors: "36b68c 25615e f8faff",
		face: 9,
		actions: "look inspect proud",
		tap: "shy",
		badge: "ccc./..cc",
		design: "Jade moon crest with gem details",
		motion: "Lights four star shapes in sequence",
		gear: [
			[11, 4, "....kk/..kkyyk/.kyykk/kyyk/kyyk...k/.kyykkkyk/..kyyyyk/...kkkk"],
			[5, 7, "..k/.kyk/kyhyk/.kyk/.kdk/..k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? ".h/yhy/.h" : t < 23 ? "h..h/.h" : "h");
			}
		},
	}),
	character({
		name: "Hanu",
		trait: "Hanukkah lights",
		personality: "Clever",
		signature: "Festival lamps",
		colors: "537be8 33438d 89fff2",
		face: 0,
		actions: "type debug wink",
		tap: "wink",
		badge: "c..c/.cc.",
		design: "Nine branch lamp",
		motion: "Kindles the center light and then the eight side lights",
		gear: [
			[
				11,
				3,
				".....k/.kkkkykkkk/kyyyytyyyyk/ktttttttttk/.ktttttttk/..kktttkk/...kktkk/..ktttttk/...kkkkk",
			],
			[4, 8, ".k..k/ktkktk/ktktk/.kttk/..ktk/.ktttk/..kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			put(15, 2 + beat, "y/o");
			for (let i = 0; i <= f / 5; i++) put(11 + i + Number(i >= 4), 4 + ((beat + i) % 2), "y/o");
		},
	}),
	character({
		name: "Kwan",
		trait: "Kwanzaa candles",
		personality: "Affectionate",
		signature: "Unity lights",
		colors: "67bf52 3e6541 89fff2",
		face: 9,
		actions: "love dance proud",
		tap: "love",
		badge: "cccc/c..c",
		design: "Seven candles",
		motion: "Illuminates the central candle followed by alternating red and green sides",
		gear: [
			[12, 4, "....k/.kkkykkk/kyyybyyyk/krrrkgggk/krrrkgggk/krrrkgggk/ktttttttk/.kkkkkkk"],
			[5, 8, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i <= f / 6; i++)
				put(15 + (i % 2 ? 1 : -1) * Math.floor((i + 1) / 2) * 2, 3 + ((beat + i) % 2), "y/oy");
		},
	}),
	character({
		name: "Lunar",
		trait: "Lunar New Year",
		personality: "Fearless",
		signature: "Lunar New Year toss",
		colors: "ef5050 832d40 f8faff",
		face: 6,
		actions: "shake hop sit",
		tap: "excited",
		badge: ".cc./c..c",
		design: "Red envelope crest with coin details",
		motion: "Tosses a coin over the crest",
		gear: [
			[
				10,
				4,
				".kkkkkkkkkk/kaaaaaaaaaak/kawwwwwwwwak/kwaawwwwaawk/kwwwaaaawwwk/kwwwwwwwwwwk/kaaaaaaaaaak/.kkkkkkkkkk",
			],
			[5, 9, "..kk/.kyyk/kyhyk/ktytk/.kyk/..k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.round(Math.sin(f * 0.38)));
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), ".y/yh/.y");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "yy");
		},
	}),
	character({
		name: "Newt",
		trait: "New Year countdown",
		personality: "Nimble",
		signature: "Newt’s spark burst",
		colors: "9974da 573f86 f8faff",
		face: 4,
		actions: "hop stretch nod",
		tap: "dance",
		badge: "cc../..cc",
		design: "Violet clock crest with star details",
		motion: "Bursts into a rotating ring of spark shapes",
		gear: [
			[12, 8, "...kkkk/..kaaaak/.kawwwwk/..kkkkk"],
			[4, 9, "...k/..kyk/.kyyyk/kyhyk/.kyk/..k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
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
					"h.h/.y",
				);
			}
		},
	}),
	character({
		name: "Valen",
		trait: "Valentine cards",
		personality: "Confident",
		signature: "Valen’s heart open",
		colors: "ff8cae 8b4b70 ffdca1",
		face: 10,
		actions: "proud wave catch",
		tap: "wave",
		badge: "c.c./.c.c",
		design: "Pink heart crest with fold details",
		motion: "Fans out paired heart shapes",
		gear: [
			[
				10,
				3,
				"..kk...kk/.kaak.kaak/kahaakaaaak/kahaaaaaaak/.kaaaaaaak/..kaaaaak/...kaaak/....kak/.....k",
			],
			[5, 11, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? "p.p/ppp/.p" : "p/p",
					true,
				);
		},
	}),
	character({
		name: "Spooky",
		trait: "Halloween jack-o’-lantern",
		personality: "Bouncy",
		signature: "Lantern wink",
		colors: "fe893c 8b4a36 fff27c",
		face: 11,
		actions: "dance wave coffee",
		tap: "dance",
		badge: "ccc./.ccc",
		design: "Orange pumpkin crest with leaf details",
		motion: "Winks one carved eye as the candle flickers inside",
		gear: [
			[10, 4, ".....k/....kgk/.kkktkkkkk/kaaayayaaak/kaooyayooak/kaooyayooak/.kaayayaak/..kkkkkkk"],
			[4, 10, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(12, 6, f % 16 < 5 ? "yy" : "yy/oy");
			put(18, 6, "yy/oy");
			put(13, 9, beat ? "yooyoy" : ".yoyy");
			put(14 + beat, 5 - (f % 4), "y/oy");
		},
	}),
	character({
		name: "Bunny",
		trait: "Easter egg hunt",
		personality: "Speedy",
		signature: "Egg hunt",
		colors: "d889b8 774a75 f8faff",
		face: 6,
		actions: "walk hop sit",
		tap: "excited",
		badge: ".c../ccc.",
		design: "Decorated eggs",
		motion: "Peeks out of grass as a painted egg hops over it",
		gear: [
			[11, 5, "...k...k/..kpk.kuk/.kpwpkuyuk/kppppuuuuk/kwwppyyuuk/.kppkkuuk/..kk..kk"],
			[5, 11, "..k/.kak/.kaak/kappk/kapak/kaddk/.kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(3 + Math.floor(f * 0.58), 10 - Math.round(7 * Math.abs(Math.sin(f * 0.16))), ".p/ypy/.p");
			put(6, 10, "g.g/gyg/ggg", true);
		},
	}),
	character({
		name: "Thanks",
		trait: "Thanksgiving cornucopia",
		personality: "Valiant",
		signature: "Thanks’s fruit spill",
		colors: "c97848 70413c ffdca1",
		face: 9,
		actions: "proud shake catch",
		tap: "excited",
		badge: ".c.c/c.c.",
		design: "Sienna horn crest with leaf details",
		motion: "Sends fruit shapes over two splashing arcs",
		gear: [
			[10, 5, ".......kkk/.....kkyyyk/.kkkkyyykyk/kyyyyyykkyk/kyyyyyyykyk/.kkkkkkyyyk/.......kkk"],
			[4, 8, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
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
					i === 1 ? ".g/ror/.r" : "g",
					true,
				);
			}
		},
	}),
	character({
		name: "Earthy",
		trait: "Earth Day",
		personality: "Impish",
		signature: "Earth Day bloom",
		colors: "61dabe 3a7378 89fff2",
		face: 15,
		actions: "dance hop type",
		tap: "dance",
		badge: ".cc./.cc.",
		design: "Mint globe crest with sprig details",
		motion: "Bursts into a rotating ring of leaf shapes",
		gear: [
			[
				11,
				3,
				"...kkkk/..kuuuuk/.kuuggguk/kuuggguuuk/kguuuggugk/kgguuugguk/.kuuuuguk/..kuuuuk/...kkkk",
			],
			[5, 12, "..k/.kgk/kgggk/.kgk/kgk/.k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 5; i++) {
				const a = f * 0.07 + 1.257 * i;
				put(
					14 + Math.round((3 + 2 * pulse) * Math.cos(a)),
					6 + Math.round((1 + pulse) * Math.sin(a)),
					".gg/gyg/gg",
				);
			}
		},
	}),
	character({
		name: "Peace",
		trait: "Peace Day",
		personality: "Sleepy",
		signature: "Peace Day glide",
		colors: "dceaf4 797b93 c3ff92",
		face: 14,
		actions: "nap stretch walk",
		tap: "shy",
		badge: "c.c./cccc",
		design: "Snow dove crest with branch details",
		motion: "Glides under a drifting leaf",
		gear: [
			[10, 5, "...kk...k/..kwwk.kwk/.kkwwwkwywk/kwwwwwwwkk/.kkwwwwk/...kttk/....kk"],
			[4, 7, ".k..k/ktkktk/ktktk/.kttk/..ktk/.ktttk/..kkk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.18)), Math.floor(pulse / 2));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".gg/gyg/gg");
			put(8 + Math.floor(x / 2), 9 - beat, "gg..g", true);
		},
	}),
	character({
		name: "Patty",
		trait: "St Patrick’s parade",
		personality: "Resolute",
		signature: "Patty’s coin scatter",
		colors: "67bf52 3e6541 fff27c",
		face: 8,
		actions: "walk proud dance",
		tap: "excited",
		badge: "c..c/cccc",
		design: "Buckled hat",
		motion: "Sends coin shapes over two splashing arcs",
		gear: [
			[10, 6, "...kkkkk/..kgggggk/..kgggggk/.kksyysskkk/kggggggggggk/.kkkkkkkkkk"],
			[4, 7, ".kkkk/kyyyyk/kykkyk/kyyayk/kyyyyk/.kkkk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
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
					i === 1 ? ".y/yh/.y" : "y",
					true,
				);
			}
		},
	}),
	character({
		name: "Bonny",
		trait: "Boxing Day gifts",
		personality: "Venturesome",
		signature: "Bonny’s ribbon split",
		colors: "537be8 33438d c3ff92",
		face: 12,
		actions: "hop walk wave",
		tap: "wave",
		badge: "cc.c/c.cc",
		design: "Blue gift crest with bow details",
		motion: "Breaks a ribbon into two halves",
		gear: [
			[
				10,
				4,
				"...k..k/..kykkyk/.kkyyyykkkk/kaaaayyaaaak/krrrryyrrrrk/kaaaayyaaaak/kaaaayyaaaak/.kkkkkkkkkk",
			],
			[4, 10, ".kk/kppkk/kpyppk/kppkk/.kkpk/...k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(12 - pulse * 2, 8 - beat, "rr/.r/rr", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "rr", true);
		},
	}),
	character({
		name: "Labby",
		trait: "Labor Day",
		personality: "Inquisitive",
		signature: "Labor Day tap",
		colors: "ffa626 8b592a fff27c",
		face: 4,
		actions: "inspect look stretch",
		tap: "wink",
		badge: "cc../ccc.",
		design: "Amber helmet crest with bolt details",
		motion: "Strikes down with a gear and sends out sparks",
		gear: [
			[9, 5, ".....kk/...kkaakk/..kaayyaak/.kaaayyaaak/.kaaayyaaakk/kaaaaaaaaaaak/.kkkkkkkkkkk"],
			[5, 8, ".kk/kyyk/.kyk/kyyyk/kykk/.k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), beat);
			const y = Math.min(9, f % 17);
			put(14, y, "b.b/.y/b.b");
			if (y > 6) put(6 + beat, 10 - (f % 4), "y.y/..y", true);
		},
	}),
	character({
		name: "Ves",
		trait: "Vesak lotus lights",
		personality: "Watchful",
		signature: "Ves’s light drift",
		colors: "f3cd95 856d63 ffdca1",
		face: 4,
		actions: "look nod stretch",
		tap: "shy",
		badge: ".ccc/..cc",
		design: "Cream lotus crest with flame details",
		motion: "Glides under a floating light",
		gear: [
			[10, 5, ".....k/..k.kpk.k/.kpkpppkpk/kpppppppppk/.kpwwywwpk/..kgggggk/...kkkkk"],
			[5, 12, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.14)), -Math.floor(pulse / 2));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".h/yhy/.h");
			put(8 + Math.floor(x / 2), 9 - beat, "hh..h", true);
		},
	}),
	character({
		name: "Mid",
		trait: "Mid-Autumn mooncakes",
		personality: "Attentive",
		signature: "Mid’s moon spin",
		colors: "e7ba72 7f6351 ffdca1",
		face: 8,
		actions: "inspect type dance",
		tap: "shy",
		badge: "ccc./c.c.",
		design: "Mooncake stamp",
		motion: "Traces a spiral with a moon at its tip",
		gear: [
			[11, 5, "...kkkkk/..kytttyk/.kytlyltyk/ktyltyllytk/.kttttttkk/..kyyyyyk/...kkkkk"],
			[6, 6, "..k/.kyk/kyk/kyk/kyyk/.kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.23 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "y" : ".y/y/y/.y",
				);
			}
		},
	}),
	character({
		name: "Yalda",
		trait: "Yalda Night fruit",
		personality: "Precise",
		signature: "Yalda’s ruby scatter",
		colors: "ef5050 832d40 89fff2",
		face: 1,
		actions: "debug nod inspect",
		tap: "wink",
		badge: ".c.c/.ccc",
		design: "Red half crest with star details",
		motion: "Sends ruby shapes over two splashing arcs",
		gear: [
			[
				10,
				4,
				"...kkkkk/..kaaaaak/.kawwttwak/kawtttttwak/kawtttttwak/.kawwwwwak/..kaaaaak/...kkkkk",
			],
			[4, 13, "...k/..kyk/.kyyyk/kyhyk/.kyk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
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
					i === 1 ? ".r/rpr/.r" : "r",
					true,
				);
			}
		},
	}),
];
