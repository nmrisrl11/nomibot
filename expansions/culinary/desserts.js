import { character } from "../shared/character.js";
export const desserts = [
	character({
		name: "Brule",
		trait: "Burnt sugar custard",
		personality: "Tender",
		signature: "Caramel torch",
		colors: "f3cd95 856d63 89fff2",
		face: 14,
		actions: "love wave walk",
		tap: "love",
		badge: "c..c/occo",
		design: "Caramel crust",
		motion: "Sweeps a blue torch over a darkening sugar crust",
		gear: [
			[11, 6, "..kkkkkk/.kyyyyyyk/ktytooytyk/kwyyyyyywk/.kwwwwwwk/..kkkkkk"],
			[5, 6, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			const x = Math.floor(f / 3);
			put(9 + x, 1 + beat, "ss/bb/uu/.y");
			put(9, 6, "t".repeat(x + 1));
		},
	}),
	character({
		name: "Churro",
		trait: "Churros",
		personality: "Calm",
		signature: "Chocolate dip",
		colors: "c97848 70413c ffdca1",
		face: 15,
		actions: "look inspect type",
		tap: "shy",
		badge: ".cc./ccco",
		design: "Ridged dough",
		motion: "Dips a ridged stick into chocolate and lifts it dripping",
		gear: [
			[12, 4, ".....k.k/...kktktk/.kktkyoyk/ktkyoyoyk/koyoyoyk/kyoyoyk/kyokyk/.kk.k"],
			[5, 13, ".k.k/kwkhk/.kwk/kwkwk/.k.k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, pulse - 2);
			put(10, 10, "tttttttttttt/.wwwwwwwwww");
			if (f > 19) put(13 + beat, 8 + (f % 4), "t/t");
		},
	}),
	character({
		name: "Haloha",
		trait: "Halo-halo",
		personality: "Clever",
		signature: "Halo-halo build",
		colors: "9974da 573f86 f8faff",
		face: 5,
		actions: "type debug stretch",
		tap: "wink",
		badge: "coco/ococ",
		design: "Violet glass crest with ice details",
		motion: "Stacks fruit shapes in two rows",
		gear: [
			[
				10,
				4,
				"..kkkkkkkk/.kwwwwwwwwk/.kaaaaaaaak/..kyyyyyyk/...kaaaak/....kwwk/...kwwwwk/....kkkk",
			],
			[5, 8, ".kkk/kwhwk/kmwmk/.kuk/..k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, ".g/ror/.r");
		},
	}),
	character({
		name: "Macaroon",
		trait: "French macaron",
		personality: "Watchful",
		signature: "French macaron puff",
		colors: "ff8cae 8b4b70 c3ff92",
		face: 14,
		actions: "look nod walk",
		tap: "shy",
		badge: "ccc./..cc",
		design: "Pink sandwich crest with ribbon details",
		motion: "Puffs out two heart shapes",
		gear: [
			[
				10,
				4,
				"...kkkkkk/..kaaaaaak/.kahaaaaaak/kaaaaaaaaaak/kwwwwwwwwwwk/kddddddddddk/.kaaaaaaaak/..kkkkkkkk",
			],
			[5, 9, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, "p.p/ppp/.p", true);
			put(6 - pulse, 7 - pulse - beat, "p.p/.p", true);
		},
	}),
	character({
		name: "Pavvy",
		trait: "Pavlova",
		personality: "Attentive",
		signature: "Pavlova glow",
		colors: "dceaf4 797b93 f8faff",
		face: 8,
		actions: "inspect type dance",
		tap: "shy",
		badge: "c..c/.cc.",
		design: "Snow cloud crest with berry details",
		motion: "Lights four berry shapes in sequence",
		gear: [
			[10, 6, "....kkkk/..kkwwwwk/.kwwwhwwwk/kwwwwwwwwwk/.kbbbbbbbk/..kkkkkkk"],
			[5, 7, ".k.k/kgkgk/kprpk/krrk/.kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? ".g/rr/rp" : t < 23 ? "g..g/.g" : "g");
			}
		},
	}),
	character({
		name: "Tira",
		trait: "Tiramisu",
		personality: "Precise",
		signature: "Cocoa sieve",
		colors: "af7752 624141 fff27c",
		face: 4,
		actions: "debug nod stretch",
		tap: "wink",
		badge: "cccc/c..c",
		design: "Cocoa cake crest with stripe details",
		motion: "Sifts a dusting of cocoa across the cream",
		gear: [
			[
				10,
				4,
				"....k/..kkgkkkkk/.kwrwwwrwwk/kwaaaaaaaawk/kaaaaaaaaaak/kwwwwwwwwwwk/kddddddddddk/.kkkkkkkkkk",
			],
			[5, 12, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			const x = Math.floor(f / 3);
			put(7 + x, 2 + beat, "bbbbbb/.b.b");
			put(9 + x, 4 + (f % 4), "t.t");
			put(9, 7, "t".repeat(x + 1));
		},
	}),
	character({
		name: "Trifle",
		trait: "English trifle",
		personality: "Kind",
		signature: "English trifle rise",
		colors: "ef5050 832d40 f8faff",
		face: 4,
		actions: "wave catch stretch",
		tap: "wave",
		badge: ".cc./c..c",
		design: "Fruit layers",
		motion: "Raises three cream shapes in staggered columns",
		gear: [
			[12, 3, ".kkkkkkk/kwwpwpwwk/kwrrwrrwk/kwyyyyywk/kwpppppwk/.kwwwwwk/..kkwkk/..kwwwk/...kkk"],
			[5, 9, "..k/.kyk/kayak/.kyk/.kak/..k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 8) % 12), i === 1 ? ".w/whw" : "w/w");
		},
	}),
	character({
		name: "Panna",
		trait: "Panna cotta",
		personality: "Tranquil",
		signature: "Panna cotta sway",
		colors: "f3cd95 856d63 f8faff",
		face: 0,
		actions: "sit look wink",
		tap: "love",
		badge: "cc../..cc",
		design: "Berry glaze",
		motion: "Sways beneath a drifting berry",
		gear: [
			[12, 5, "...kkkk/..krrrrk/.krprrprk/.kwwwwwk/.kwwwwwk/kwwwwwwwk/.kkkkkkk"],
			[5, 10, ".k.k/kgkgk/kprpk/krrk/.kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.14)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.32 + i)),
					1 + i * 3 + beat,
					i === 0 ? ".g/rr/rp" : "g/g",
				);
		},
	}),
	character({
		name: "Bakla",
		trait: "Baklava",
		personality: "Inquisitive",
		signature: "Baklava pour",
		colors: "ffa626 8b592a fff27c",
		face: 1,
		actions: "inspect look shake",
		tap: "wink",
		badge: "c.c./.c.c",
		design: "Pistachio layers",
		motion: "Ducks beneath a shower of honey shapes",
		gear: [
			[11, 5, "...kkkk/.kkggggkk/kyytttyyyk/kylylylylk/kttttttttk/kyllyllylk/.kkkkkkkk"],
			[5, 8, "..k/.ktk/ktytk/.kttk/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), beat);
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 4) % 13, "y/yo");
		},
	}),
	character({
		name: "Jalebi",
		trait: "Jalebi",
		personality: "Impish",
		signature: "Jalebi spin",
		colors: "fe893c 8b4a36 c3ff92",
		face: 7,
		actions: "dance hop love",
		tap: "dance",
		badge: "ccc./.ccc",
		design: "Orange spiral crest with drip details",
		motion: "Traces a spiral with a drop of syrup at its tip",
		gear: [
			[
				10,
				3,
				"...kkkkkk/..kaaaaaak/.kaakkkkaak/kaakkaakkak/kaakakkakak/kaakkaaakak/.kaakkkkaak/..kaaaaaak/...kkkkkk",
			],
			[4, 11, ".kkk/koook/.kokok/.kokk/..kok/...k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.17)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.22 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "y" : "y/oy",
				);
			}
		},
	}),
	character({
		name: "Cannoli",
		trait: "Cannoli",
		personality: "Confident",
		signature: "Cannoli open",
		colors: "e7ba72 7f6351 f8faff",
		face: 14,
		actions: "proud wave walk",
		tap: "wave",
		badge: ".c../ccc.",
		design: "Cream roll",
		motion: "Fans out paired chip shapes",
		gear: [
			[11, 5, "...kkkkk/..kwttttk/.kwttlltwk/kwtwllttwk/kwttttwwk/.kkwwkkk/...kk"],
			[4, 8, "..k/.kwk/kwhwk/khwwwk/.kwwk/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? "t..l/..tt" : "y/y",
					true,
				);
		},
	}),
	character({
		name: "Bingsu",
		trait: "Korean shaved ice",
		personality: "Bouncy",
		signature: "Bingsu’s ice scatter",
		colors: "81d6ec 4b718f 89fff2",
		face: 2,
		actions: "dance wave shake",
		tap: "dance",
		badge: ".c.c/c.c.",
		design: "Shaved ice",
		motion: "Sends ice shapes over two splashing arcs",
		gear: [
			[11, 4, "....kk/...krrk/..kwwpwk/.kwuwuwwk/kwwwuwwwwk/kppppppppk/.kppppppk/..kkkkkk"],
			[5, 10, ".k.k/kgkgk/kprpk/krrk/.kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), -beat);
			for (let i = 0; i < 3; i++) {
				const t = (f + 5 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? ".w/wuw/.w" : "w",
					true,
				);
			}
		},
	}),
	character({
		name: "Kulfi",
		trait: "Pistachio kulfi",
		personality: "Sleepy",
		signature: "Kulfi’s milk drip",
		colors: "91a85b 535a45 ffdca1",
		face: 5,
		actions: "nap stretch sit",
		tap: "shy",
		badge: ".cc./.cc.",
		design: "Olive pop crest with nut details",
		motion: "Ducks beneath a shower of milk shapes",
		gear: [
			[12, 3, "...kkk/..kaaak/.kahaaak/.kahaaak/.kahaaak/.kaaaaak/..kktkk/...ktk/....k"],
			[5, 8, "..k/.ktk/ktytk/.kttk/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 6) % 13, "w/ww");
		},
	}),
	character({
		name: "Putu",
		trait: "Putu bambu",
		personality: "Affectionate",
		signature: "Putu bambu puff",
		colors: "61dabe 3a7378 fff27c",
		face: 6,
		actions: "love dance sit",
		tap: "love",
		badge: "c.c./cccc",
		design: "Bamboo tube",
		motion: "Puffs out two coconut shapes",
		gear: [
			[11, 5, "....kk/..kkwwkk/.kgwwwggk/kggggggggk/kglttyylgk/kggggggggk/.kkkkkkkk"],
			[4, 10, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), beat);
			put(11 - pulse * 2, 11 - pulse + beat, "ww/.w", true);
			put(6 - pulse, 7 - pulse - beat, "w.w/.w", true);
		},
	}),
	character({
		name: "Eclair",
		trait: "Chocolate éclair",
		personality: "Valiant",
		signature: "Icing line",
		colors: "af7752 624141 ffdca1",
		face: 12,
		actions: "proud shake wave",
		tap: "excited",
		badge: "c..c/cccc",
		design: "Chocolate icing",
		motion: "Pipes a zigzag of chocolate along the pastry",
		gear: [
			[
				10,
				5,
				"...kkkkkkk/..ktttttttk/.ktttttttttk/klyyyyyyyyylk/.kwwwwwwwwwk/..kyyyyyyyk/...kkkkkkk",
			],
			[4, 10, ".kkk/koook/.kokok/.kokk/..kok/...k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i <= f / 3; i++) put(9 + i, 7 + (i % 2), "t/t");
			put(9 + Math.floor(f / 3), 3 + beat, "ll/t/t");
		},
	}),
	character({
		name: "Pichi",
		trait: "Pichi-pichi",
		personality: "Nimble",
		signature: "Pichi-pichi roll",
		colors: "ffc745 8b693a c3ff92",
		face: 11,
		actions: "hop stretch wave",
		tap: "dance",
		badge: "cc.c/c.cc",
		design: "Coconut flakes",
		motion: "Spins three coconut shapes around the crest",
		gear: [
			[11, 5, "...kkk/..kywwk/.kwyyywkk/kwywwywwyk/kyywwyyyyk/.kwwkkwwk/..kk..kk"],
			[5, 14, ".k.k/kwkhk/.kwk/kwkwk/.k.k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.29 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), "ww/.w");
			}
		},
	}),
	character({
		name: "Souffle",
		trait: "Soufflé",
		personality: "Venturesome",
		signature: "Ramekin rise",
		colors: "f3cd95 856d63 ffdca1",
		face: 2,
		actions: "hop walk shake",
		tap: "wave",
		badge: "cc../ccc.",
		design: "Tall ramekin",
		motion: "A golden dome rises slowly above the ramekin",
		gear: [
			[11, 5, "....kkk/..kkyyykk/.kyyyyylyk/kyylyyyyyyk/kwuwuwuwuwk/.kuwuwuwuk/..kkkkkkk"],
			[5, 10, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < pulse; i++) put(12, 7 - i, "yylyyyyl");
			put(7, 9 - (f % 8), "w/.w", true);
		},
	}),
	character({
		name: "Pandan",
		trait: "Pandan cake",
		personality: "Fearless",
		signature: "Pandan cake spring",
		colors: "36b68c 25615e f8faff",
		face: 4,
		actions: "shake hop nod",
		tap: "excited",
		badge: ".ccc/..cc",
		design: "Pandan sponge",
		motion: "Bounces alongside a bouncing crumb",
		gear: [
			[11, 5, "...kkkkk/..kgggggk/.kgwgwgwgk/kgggggggggk/kwwwwwwwwwk/kgggggggggk/.kkkkkkkkk"],
			[4, 12, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			put(3 + Math.floor(f * 0.6), 11 - Math.round(10 * Math.abs(Math.sin(f * 0.16))), "t.l/.y");
			put(3 + (f % 6), 13 - beat, "y..y", true);
		},
	}),
	character({
		name: "Loukoum",
		trait: "Turkish delight",
		personality: "Speedy",
		signature: "Loukoum’s rose shine",
		colors: "e65176 7e2d53 ffdca1",
		face: 14,
		actions: "walk hop type",
		tap: "excited",
		badge: "ccc./c.c.",
		design: "Rose cube crest with sugar details",
		motion: "Lights four rose shapes in sequence",
		gear: [
			[12, 8, "....kkk/..kkaaak/.kaahhhk/..kkkkk"],
			[5, 11, ".k.k/kwkhk/.kwk/kwkwk/.k.k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "rp/pr" : t < 23 ? "r..r/.r" : "r");
			}
		},
	}),
	character({
		name: "Alfie",
		trait: "Alfajor",
		personality: "Resolute",
		signature: "Alfajor split",
		colors: "cc9150 714e40 89fff2",
		face: 7,
		actions: "walk proud love",
		tap: "excited",
		badge: ".c.c/.ccc",
		design: "Caramel sandwich",
		motion: "Breaks a caramel filling into two halves",
		gear: [
			[9, 5, "..kkkkk/.kwwwwk/kylyylk/ktttttk/kyyyylk/.kllllk/..kkkkk", true],
			[4, 13, "..k/.kwk/kwhwk/khwwwk/.kwwk/..kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(-pulse, 0);
			if (pulse < 4) put(15 - pulse, 8, "o".repeat(pulse + 1), true);
			else put(11, 8, "oo/.o", true);
			put(14 - pulse, 9 + pulse + beat, "y", true);
		},
	}),
];
