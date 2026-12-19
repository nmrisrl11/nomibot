import { character } from "../shared/character.js";
export const cuisine = [
	character({
		name: "Pho",
		trait: "Vietnamese pho",
		personality: "Helpful",
		signature: "Chopstick tangle",
		colors: "ffa626 8b592a fff27c",
		face: 7,
		actions: "wave catch nod",
		tap: "wave",
		badge: "y..y/oyyo",
		design: "Noodles and herbs",
		motion: "Pulls two curling noodles from the broth with chopsticks",
		gear: [
			[11, 5, "..k..k..k/.kgkkgkkgk/kttwywywttk/kwwwwwwwwwk/.kuwwwwwuk/..kuuuuuk/...kkkkk"],
			[5, 11, "...k/.kkgk/kgkgk/kgkyk/kgkyk/.kgk/..k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(12, 8 - pulse, "tttttttttt/tttttttttt");
			for (let i = 0; i <= pulse; i++) put(13 + ((i + beat) % 2), 9 - pulse + i, "w.w");
		},
	}),
	character({
		name: "Paella",
		trait: "Spanish paella",
		personality: "Sprightly",
		signature: "Spanish paella scatter",
		colors: "ffc745 8b693a 89fff2",
		face: 13,
		actions: "dance wave hop",
		tap: "dance",
		badge: ".yy./yyyo",
		design: "Gold pan crest with shell details",
		motion: "Sends shrimp shapes over two splashing arcs",
		gear: [
			[8, 7, "..kkkkkkkk/.krggyrrygkkkk/kayaaaaaaaytttk/.kddddddddkkkk/..kkkkkkkk"],
			[3, 13, "...kkk/..kaaak/.kayak/kaydak/kaddk/.kddk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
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
					i === 1 ? ".pp/p..p/.p" : "p",
					true,
				);
			}
		},
	}),
	character({
		name: "Adobo",
		trait: "Filipino adobo",
		personality: "Patient",
		signature: "Simmering sauce",
		colors: "a76c47 5e3b3b fff27c",
		face: 9,
		actions: "look inspect sit",
		tap: "shy",
		badge: "yoyo/oyoy",
		design: "Garlic braise",
		motion: "Pops bubbles of sauce around a floating garlic clove",
		gear: [
			[10, 6, ".kk..kkk..kk/kttkktttkkttk/.ktttttttttk/.kttltlltttk/..ktttttttk/...kkkkkkk"],
			[4, 12, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(beat, 0);
			put(12 + pulse, 5, ".w/ww/.w");
			for (let i = 0; i < 4; i++) put(8 + i * 5, 9 - ((f + 3 * i) % 7), beat ? "tl/lt" : "l");
		},
	}),
	character({
		name: "Bibim",
		trait: "Korean bibimbap",
		personality: "Playful",
		signature: "Rice bowl mix",
		colors: "ef5050 832d40 c3ff92",
		face: 15,
		actions: "dance hop wink",
		tap: "dance",
		badge: "yyy./..yy",
		design: "Egg and greens",
		motion: "Stirs greens and pepper paste through the rice",
		gear: [
			[11, 5, "..kkkkkkk/.kggyyrrrk/kggrwwwyygk/krrwwywwggk/ksssssssssk/.ksssssssk/..kkkkkkk"],
			[5, 11, "..k/.kwk/kwywk/kwwwk/.kkk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			const x = Math.round(5 * Math.sin(f * 0.32));
			put(15 + x, 2, "t/t/t/t/ll/ll");
			put(14 - x, 7 + Math.round(2 * Math.cos(f * 0.32)), "grg/ywr");
		},
	}),
	character({
		name: "Falafel",
		trait: "Levantine falafel",
		personality: "Daring",
		signature: "Falafel’s herb toss",
		colors: "91a85b 535a45 c3ff92",
		face: 13,
		actions: "shake hop proud",
		tap: "excited",
		badge: "y..y/.yy.",
		design: "Herb fritters",
		motion: "Tosses an herb over the crest",
		gear: [
			[11, 5, "...kkk/..ktgtk/.ktytttkk/ktttggtttk/ktyttgtytk/.kttkkttk/..kk..kk"],
			[4, 12, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), "g.g/gg");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "gg");
		},
	}),
	character({
		name: "Roti",
		trait: "Indian roti",
		personality: "Agile",
		signature: "Skillet flip",
		colors: "e7ba72 7f6351 f8faff",
		face: 2,
		actions: "hop stretch catch",
		tap: "dance",
		badge: "yyyy/y..y",
		design: "Blistered flatbread",
		motion: "Flips a flatbread edge on above a hot pan",
		gear: [
			[10, 5, "...kkkkkk/..kllllllk/.klltllyllk/kllltllltllk/.kllyllltlk/..kllllllk/...kkkkkk"],
			[5, 12, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ pulse, beat, put, part }) {
			part(0, 1);
			put(9, 10, "ssssssssssssssss");
			put(11, 9 - 2 * pulse, pulse === 4 ? "yyyyyyyyyy" : "ylltllltly/.yyytyyyy");
			put(7, 11 + beat, "oy", true);
		},
	}),
	character({
		name: "Pierogi",
		trait: "Polish pierogi",
		personality: "Gentle",
		signature: "Polish pierogi puff",
		colors: "f3cd95 856d63 ffdca1",
		face: 11,
		actions: "love wave nod",
		tap: "love",
		badge: ".yy./y..y",
		design: "Cream crescent crest with fold details",
		motion: "Puffs out two steam shapes",
		gear: [
			[11, 5, "...kkkk/..kaaaakk/.kaakkkaak/kaak..kkak/kaaakkaak/.kaaaaak/..kkkkk"],
			[5, 11, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, "w/.w/w", true);
			put(6 - pulse, 7 - pulse - beat, "w.w/.w", true);
		},
	}),
	character({
		name: "Gyo",
		trait: "Japanese gyoza",
		personality: "Observant",
		signature: "Japanese gyoza close",
		colors: "ffa626 8b592a c3ff92",
		face: 13,
		actions: "look nod inspect",
		tap: "shy",
		badge: "yy../..yy",
		design: "Amber folds crest with stripe details",
		motion: "Closes in from both sides with steam marks",
		gear: [
			[10, 6, "...k..k..k/..kwkkwkkwk/.kwllwllwlk/kwllwllwllwk/kttttttttttk/.kkkkkkkkkk"],
			[5, 12, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(3 + pulse, 3 + beat, "w/.w/w", true);
			for (let i = 0; i < pulse; i++) put(4 + i * 2, 8 + beat, "ww/ww/ww", true);
		},
	}),
	character({
		name: "Tagi",
		trait: "Moroccan tagine",
		personality: "Careful",
		signature: "Tagi’s spice rise",
		colors: "c97848 70413c f8faff",
		face: 15,
		actions: "inspect type look",
		tap: "shy",
		badge: "y.y./.y.y",
		design: "Sienna cone crest with curl details",
		motion: "Raises three spice shapes in staggered columns",
		gear: [
			[
				10,
				4,
				".....kk/....kaak/...kaaaak/..kwwwwwwk/..kaaaaaak/.kaaaaaaaak/kbbbbbbbbbbk/.kkkkkkkkkk",
			],
			[4, 5, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 8) % 12), i === 1 ? "o.r/.y" : "o/o");
		},
	}),
	character({
		name: "Curry",
		trait: "Thai green curry",
		personality: "Warm",
		signature: "Curry’s chili pulse",
		colors: "67bf52 3e6541 c3ff92",
		face: 7,
		actions: "love dance wave",
		tap: "love",
		badge: "yyy./.yyy",
		design: "Clay curry pot",
		motion: "Sends a wave of chili shapes across the crest",
		gear: [
			[11, 6, "...kkkkk/.kkggrggkk/kggyllgyrgk/ktggggyggtk/.ktttttttk/..kkkkkkk"],
			[5, 7, "...k/.kkgk/kgkgk/kgkyk/kgkyk/.kgk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.37 + i * 0.8)), i % 3 ? "g/g" : "gr/rr/r");
		},
	}),
	character({
		name: "Kebab",
		trait: "Turkish kebab",
		personality: "Swift",
		signature: "Turkish kebab spin",
		colors: "d85b43 773239 f8faff",
		face: 9,
		actions: "walk hop wink",
		tap: "excited",
		badge: ".y../yyy.",
		design: "Brick skewer crest with flame details",
		motion: "Traces a spiral with a pinch of spice at its tip",
		gear: [
			[10, 7, ".k..k..k..k/kakkgkkakkrk/ktyytyytyytk/.krrkaakrrk/..kk.kk.kk"],
			[5, 7, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.19)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.29 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "o" : "o.r/.y",
				);
			}
		},
	}),
	character({
		name: "Pasta",
		trait: "Italian spaghetti",
		personality: "Bold",
		signature: "Fork twirl",
		colors: "ffc745 8b693a fff27c",
		face: 15,
		actions: "proud shake walk",
		tap: "excited",
		badge: ".y.y/y.y.",
		design: "Gold nest crest with fork details",
		motion: "Wraps long noodles around a turning fork",
		gear: [
			[10, 5, "..kk..kk/.kyykkyykk/kytyyytyyyk/.ktytytytk/.kytyyytyk/..ktttttk/...kkkkk"],
			[4, 6, ".k..k/ktkktk/ktktk/ktktk/.kttk/..ktk/..ktk/..kaak/...kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(14, 1, ".b/.b/.b/bbb/bbb/b.b");
			for (let i = 0; i <= pulse; i++) put(11 + ((f + i) % 3), 9 - i, "yyyyyw");
		},
	}),
	character({
		name: "Poutine",
		trait: "Canadian poutine",
		personality: "Methodical",
		signature: "Cheese stretch",
		colors: "cc9150 714e40 c3ff92",
		face: 2,
		actions: "debug nod type",
		tap: "wink",
		badge: ".yy./.yy.",
		design: "Bronze carton crest with stripe details",
		motion: "Lifts a curd on a long strand of melted cheese",
		gear: [
			[10, 6, "..k.kk..kk/.kykyykkyyk/.kyyyyyyyyk/kawaaaaaaawk/.kaaawaaakk/..kkkkkkk"],
			[5, 6, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(beat, 0);
			put(15, 9 - pulse * 2, "w/".repeat(2 * pulse + 1));
			put(13, 8 - pulse * 2, "www/wwww");
		},
	}),
	character({
		name: "Borsh",
		trait: "Ukrainian borscht",
		personality: "Determined",
		signature: "Borsh’s cream swirl",
		colors: "e65176 7e2d53 fff27c",
		face: 10,
		actions: "walk proud nod",
		tap: "excited",
		badge: "y.y./yyyy",
		design: "Cream swirl",
		motion: "Traces a spiral with a swirl of cream at its tip",
		gear: [
			[11, 5, "..kkkkkk/.krrrrrrk/krrrwwwrrk/krrwwrrwrk/kwrrrrrrwk/.kwwwwwwk/..kkkkkk"],
			[4, 7, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.16)), beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.31 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "w" : ".w/whw",
				);
			}
		},
	}),
	character({
		name: "Satay",
		trait: "Indonesian satay",
		personality: "Proud",
		signature: "Satay’s sauce spread",
		colors: "fe893c 8b4a36 f8faff",
		face: 14,
		actions: "proud wave stretch",
		tap: "wave",
		badge: "y..y/yyyy",
		design: "Orange skewers crest with bead details",
		motion: "Fans out paired sauce shapes",
		gear: [
			[
				10,
				4,
				"...k..k..k/..kakkakkak/.kygkygkygk/.kaakaakaak/.kttkttkttk/.krrkrrkrrk/.ktkktkktk/..k..k..k",
			],
			[5, 7, "..k/.kyk/kayak/.kyk/.kak/..k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(11 - i * 3 - Math.floor(pulse / 2), 2 + i * 3 + beat, i === 1 ? "r/ro" : "r/r", true);
		},
	}),
	character({
		name: "Ceviche",
		trait: "Peruvian ceviche",
		personality: "Adventurous",
		signature: "Ceviche’s lime splash",
		colors: "61dabe 3a7378 89fff2",
		face: 11,
		actions: "hop walk look",
		tap: "wave",
		badge: "yy.y/y.yy",
		design: "Lime and fish",
		motion: "Sends lime shapes over two splashing arcs",
		gear: [
			[11, 5, "....kkk/..kkgggk/.kwpglgwk/kpwwwppwwk/kuuuuuuuuk/.kummmmuk/..kkkkkk"],
			[3, 13, "..k/.kak/kaak/kaaak/kaadak/.kaddak/..kkkk", true],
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
					i === 1 ? "gg/gm" : "g",
					true,
				);
			}
		},
	}),
	character({
		name: "Jollof",
		trait: "Nigerian jollof rice",
		personality: "Curious",
		signature: "Jollof’s rice scatter",
		colors: "fb7460 893f48 f8faff",
		face: 12,
		actions: "inspect look nod",
		tap: "wink",
		badge: "yy../yyy.",
		design: "Pepper rice",
		motion: "Sends rice shapes over two splashing arcs",
		gear: [
			[10, 5, ".....k/...kkokk/..kooyookk/.koyooroork/korooyoyoook/kwwwwwwwwwwk/.kkkkkkkkkk"],
			[5, 6, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++) {
				const t = (f + 8 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "w.w/.w" : "w",
					true,
				);
			}
		},
	}),
	character({
		name: "Laksa",
		trait: "Malaysian laksa",
		personality: "Inventive",
		signature: "Laksa’s shrimp wave",
		colors: "fe893c 8b4a36 ffdca1",
		face: 4,
		actions: "type debug inspect",
		tap: "wink",
		badge: ".yyy/..yy",
		design: "Prawn noodles",
		motion: "Sends a wave of shrimp shapes across the crest",
		gear: [
			[
				10,
				4,
				"..kkkkk..k/.koowwokkgk/kroolwlooogk/kooowwwoooyk/kwwwwwwwwwwk/.krwrrrwrrk/..kwwwwwwk/...kkkkkk",
			],
			[3, 7, "..k/.kak/kaak/kaaak/kaadak/.kaddak/..kkkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(
					4 + 3 * i,
					6 + Math.round(4 * Math.sin(f * 0.31 + i * 0.8)),
					i % 3 ? "p/p" : ".pp/p..p/.p",
				);
		},
	}),
	character({
		name: "Arepa",
		trait: "Venezuelan arepa",
		personality: "Dreamy",
		signature: "Arepa’s cheese open",
		colors: "f3cd95 856d63 f8faff",
		face: 5,
		actions: "nap stretch yawn",
		tap: "shy",
		badge: "yyy./y.y.",
		design: "Cream bun crest with fringe details",
		motion: "Fans out paired cheese shapes",
		gear: [
			[10, 5, "....kkkk/..kkaaaakk/.kaykwkyaak/kaaaaaaaadk/kttgggrrrtk/.kaaaaaaak/..kkkkkkk"],
			[5, 10, ".kkk/kyyyk/kaaak/kayak/kakak/.kkak/...k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(11 - i * 3 - Math.floor(pulse / 2), 2 + i * 3 + beat, i === 1 ? "yy/yoy" : "y/y", true);
		},
	}),
	character({
		name: "Samosa",
		trait: "Indian samosa",
		personality: "Serene",
		signature: "Indian samosa tumble",
		colors: "ffc745 8b693a ffdca1",
		face: 14,
		actions: "sit look love",
		tap: "love",
		badge: ".y.y/.yyy",
		design: "Crimped pastry",
		motion: "Spins three pea shapes around the crest",
		gear: [
			[11, 5, "....k/...kyk/..kyoyk/.kyotoyk/kyytttoyk/koyoyoyoyk/.kkkkkkkk"],
			[5, 9, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.38 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), "gg/gw");
			}
		},
	}),
];
