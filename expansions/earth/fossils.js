import { character } from "../shared/character.js";
export const fossils = [
	character({
		name: "Trilo",
		trait: "Trilobite",
		personality: "Witty",
		signature: "Trilobite curl",
		colors: "a76c47 5e3b3b ffdca1",
		face: 14,
		actions: "dance hop walk",
		tap: "dance",
		badge: "p..p/oppo",
		design: "Umber beetle crest with leg details",
		motion: "Traces a spiral with a stone at its tip",
		gear: [
			[12, 8, "...kkkk/..kaaaak/.kaayyak/..kkkkk"],
			[3, 6, "...k/..kak/..kak/.kakak/.kakkak/kak.kak/kak.kak/.k...k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.18)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.35 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "y" : "bb/bs",
				);
			}
		},
	}),
	character({
		name: "Imprint",
		trait: "Fern impression",
		personality: "Thoughtful",
		signature: "Imprint’s leaf shine",
		colors: "6eaa64 415b4a f8faff",
		face: 9,
		actions: "love wave proud",
		tap: "love",
		badge: ".pp./pppo",
		design: "Fern impression",
		motion: "Lights four leaf shapes in sequence",
		gear: [
			[12, 4, ".....k/...kkgkk/..kgkgkgk/.kgggggk/kggkgggk/.kgggkgk/..kkgkk/....k"],
			[5, 13, ".kkk/kbbbk/kabak/kabbk/kdaak/kddk/.kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? ".gg/gyg/gg" : t < 23 ? "g..g/.g" : "g");
			}
		},
	}),
	character({
		name: "Ammu",
		trait: "Ammonite",
		personality: "Acrobatic",
		signature: "Chamber growth",
		colors: "e7ba72 7f6351 fff27c",
		face: 4,
		actions: "hop stretch nod",
		tap: "dance",
		badge: "popo/opop",
		design: "Coiled shell",
		motion: "Traces a widening coil of shell chambers",
		gear: [
			[12, 3, "...kkkk/..kttttk/.ktlllytk/ktyttlytk/ktltllytk/ktlttttyk/.ktlllyk/..ktttk/...kkk"],
			[3, 9, "...kkk/..kaaak/.kayak/kaydak/kaddk/.kddk/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < f; i++) {
				const a = i * 0.34;
				put(
					15 + Math.round(i * 0.24 * Math.cos(a)),
					7 + Math.round(i * 0.145 * Math.sin(a)),
					i % 4 ? "l" : "ty/ty",
				);
			}
		},
	}),
	character({
		name: "Copri",
		trait: "Coprolite",
		personality: "Tireless",
		signature: "Coprolite split",
		colors: "af7752 624141 f8faff",
		face: 11,
		actions: "walk proud hop",
		tap: "excited",
		badge: "ppp./..pp",
		design: "Cocoa swirl crest with crack details",
		motion: "Breaks a clod of earth in half",
		gear: [
			[10, 4, ".....k/....kak/...kaaak/..kaaaydk/.kaaaayyyk/kaaayyyyddk/.kdddddddk/..kkkkkkk"],
			[4, 8, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			put(12 - pulse * 2, 8 - beat, "ttt/tyt/.t", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "yy", true);
		},
	}),
	character({
		name: "Mammo",
		trait: "Mammoth tusk",
		personality: "Mindful",
		signature: "Mammoth tusk sweep",
		colors: "f3cd95 856d63 c3ff92",
		face: 11,
		actions: "inspect type hop",
		tap: "shy",
		badge: "p..p/.pp.",
		design: "Curved tusk",
		motion: "Sweeps an ice along the rim",
		gear: [
			[11, 5, "........k/.......kwk/.k....kwlk/kwkkkkwwlk/kwwwwwllk/.klllllk/..kkkkk"],
			[3, 7, ".k/kak/kaakk/kapaak/kawpak/kaaadak/.kdddk/..kkk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.25)), Math.floor(pulse / 2));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, ".w/wuw/.w");
			put(12 + x, 11, "ww.w..w");
		},
	}),
	character({
		name: "Foot",
		trait: "Fossil trackway",
		personality: "Lively",
		signature: "Trackway",
		colors: "d85b43 773239 c3ff92",
		face: 14,
		actions: "dance wave walk",
		tap: "dance",
		badge: "pppp/p..p",
		design: "Brick print crest with claw details",
		motion: "Leaves alternating three toed tracks in soft sediment",
		gear: [
			[11, 5, "..k.k.k.k/.kwkwkwkwk/..kwwwk.k/..kwhhwk/.kwwwwwk/..kwwwwk/...kkkk"],
			[4, 8, "..kk/.kbbk/kykbk/kykbk/.kkbbk/...kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(beat, 0);
			for (let i = 0; i <= f / 6; i++) put(4 + i * 3, 6 + (i % 2) * 4, "t.t/.t/.t");
		},
	}),
	character({
		name: "Crino",
		trait: "Crinoid",
		personality: "Easygoing",
		signature: "Crinoid sway",
		colors: "ffc745 8b693a ffdca1",
		face: 11,
		actions: "sit look coffee",
		tap: "love",
		badge: ".pp./p..p",
		design: "Stalked sea lily",
		motion: "Sways beneath a drifting ring",
		gear: [
			[12, 3, ".k.k.k.k/kykykykyk/.kyylyyk/..klylk/...ktk/...klk/...ktk/..ktttk/...kkk"],
			[5, 9, "..k/.kgk/kggk/.kgk/.kggk/.kgk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.19)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.35 + i)),
					1 + i * 3 + beat,
					i === 0 ? ".y/y.y/.y" : "y/y",
				);
		},
	}),
	character({
		name: "Numm",
		trait: "Nummulite",
		personality: "Audacious",
		signature: "Nummulite roll",
		colors: "b5c6cc 65697f c3ff92",
		face: 7,
		actions: "shake hop love",
		tap: "excited",
		badge: "pp../..pp",
		design: "Fossil disk",
		motion: "Spins three disk shapes around the crest",
		gear: [
			[12, 5, "...kkk/..klllk/.klytylk/klylylylk/.klytylk/..klllk/...kkk"],
			[3, 13, "...kkk/..kaaak/.kayak/kaydak/kaddk/.kddk/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.24 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), "bbb/bwb");
			}
		},
	}),
	character({
		name: "Reefy",
		trait: "Fossil coral",
		personality: "Energetic",
		signature: "Polyp buds",
		colors: "fb7460 893f48 ffdca1",
		face: 5,
		actions: "walk hop stretch",
		tap: "excited",
		badge: "p.p./.p.p",
		design: "Coral branch crest with slab details",
		motion: "Tiny polyps branch from a fossil coral cup",
		gear: [
			[10, 4, "..k..kk..k/.kgkkggkkgk/.ktgkktkgtk/..ktkttktk/...kttttk/....kttk/....kttk/.....kk"],
			[5, 9, ".kkk/kbbbk/kabak/kabbk/kdaak/kddk/.kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(beat, 0);
			for (let i = 0; i <= f / 6; i++) put(6 + i * 3, 7 + Math.round(3 * Math.sin(i)), "p.p/.p/.l");
		},
	}),
	character({
		name: "Toothy",
		trait: "Megalodon tooth",
		personality: "Spirited",
		signature: "Toothy’s wave strike",
		colors: "dceaf4 797b93 ffdca1",
		face: 1,
		actions: "proud shake inspect",
		tap: "excited",
		badge: "ppp./.ppp",
		design: "Snow tooth crest with blade details",
		motion: "Strikes down with a wave and sends out sparks",
		gear: [
			[10, 5, ".kkkkkkkkk/kwwwwwwwwwk/.kwwwwwwwk/..kwwwwwk/...kwwwk/....kwk/.....k"],
			[3, 9, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			const y = Math.min(9, f % 17);
			put(14, y, ".mm/uu");
			if (y > 6) put(6 + beat, 10 - (f % 4), "m.m/..m", true);
		},
	}),
	character({
		name: "Ginko",
		trait: "Ginkgo compression",
		personality: "Exploratory",
		signature: "Ginko’s leaf flutter",
		colors: "91a85b 535a45 f8faff",
		face: 0,
		actions: "hop walk wink",
		tap: "wave",
		badge: ".p../ppp.",
		design: "Olive fan crest with slab details",
		motion: "Flutters between two leaf shapes",
		gear: [
			[10, 7, ".k...k...k/kak.kak.kak/kaakaaakaak/kyaaayakkk/.kkkkkk"],
			[5, 6, ".kkk/kbbbk/kabak/kabbk/kdaak/kddk/.kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			put(1 + beat, 4 + Math.round(3 * Math.sin(f * 0.34)), ".gg/gyg/gg", true);
			put(4 + beat, 11 + beat, "gg/.gg", true);
		},
	}),
	character({
		name: "Bone",
		trait: "Fossil vertebra",
		personality: "Commanding",
		signature: "Bone’s bone spin",
		colors: "f3cd95 856d63 c3ff92",
		face: 4,
		actions: "proud wave nod",
		tap: "wave",
		badge: ".p.p/p.p.",
		design: "Cream bone crest with spike details",
		motion: "Traces a spiral with a bone at its tip",
		gear: [
			[11, 5, ".kk....kk/kwwk..kwwk/kwwwkkwwwk/.kwwwwwwk/kwwwkkwwwk/kwwk..kwwk/.kk....kk"],
			[5, 8, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.18)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.31 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "w" : "w.w/.w/w.w",
				);
			}
		},
	}),
	character({
		name: "Tracy",
		trait: "Burrow cast",
		personality: "Studious",
		signature: "Burrow cast probe",
		colors: "c97848 70413c fff27c",
		face: 9,
		actions: "inspect look proud",
		tap: "wink",
		badge: ".pp./.pp.",
		design: "Sienna tubes crest with branch details",
		motion: "Follows a worm from side to side",
		gear: [
			[10, 5, "...kk...kk/.kkbbkkkbbk/kbkbbkbkbbk/kbbbbkbbbbk/kbkbbkbkbbk/.kkbbkkkbbk/...kk...kk"],
			[4, 10, ".k..k/ktkktk/ktktk/.kttk/..ktk/.ktttk/..kkk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.13)), beat);
			put(15 + Math.round(11 * Math.sin(f * 0.2)), 7 + beat, "p/.pp/..p");
			put(10, 10, "p".repeat(1 + pulse * 2));
		},
	}),
	character({
		name: "Coaly",
		trait: "Coal seam",
		personality: "Perceptive",
		signature: "Coal seam scan",
		colors: "545976 343153 f8faff",
		face: 2,
		actions: "look nod shake",
		tap: "shy",
		badge: "p.p./pppp",
		design: "Coal bands",
		motion: "Sweeps a beam across a spark",
		gear: [
			[11, 5, ".kkkkkkkkk/ktttttttttk/kbbbbbbbbbk/ksskkkssssk/kkkksssskkk/ktttttttttk/.kkkkkkkkk"],
			[4, 11, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.24)), Math.round(Math.sin(f * 0.38)));
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "h/h/h/h/h/h/h/h");
			put(x - 2, 5 + beat, "h.h/.y");
		},
	}),
	character({
		name: "Strom",
		trait: "Stromatolite",
		personality: "Supportive",
		signature: "Stromatolite rise",
		colors: "ffa626 8b592a c3ff92",
		face: 15,
		actions: "wave catch type",
		tap: "wave",
		badge: "p..p/pppp",
		design: "Amber mound crest with stripe details",
		motion: "Raises three bubble shapes in staggered columns",
		gear: [
			[10, 5, "....kkkk/...kwwwwk/..kwwhhhhk/.kwwahhhwwk/kwaaaahhwwwk/.kbbbbbbbbk/..kkkkkkkk"],
			[5, 12, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 7) % 12), i === 1 ? ".uu/uh.u/.uu" : "u/u");
		},
	}),
	character({
		name: "Petrie",
		trait: "Petrified wood",
		personality: "Friendly",
		signature: "Tree ring split",
		colors: "ef5050 832d40 ffdca1",
		face: 15,
		actions: "love dance type",
		tap: "love",
		badge: "pp.p/p.pp",
		design: "Mineralized log",
		motion: "Splits a stone log along the growth rings",
		gear: [
			[11, 5, "....kkkkk/..kktttttk/.ktylyltttk/ktyltlytttk/.ktylyltttk/..kktttttk/....kkkkk"],
			[4, 12, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, 0);
			put(11 - pulse, 5, ".ttl/tyll/tlyt/tyll/.ttl", true);
			put(15, 4 + (f % 9), "l/t");
		},
	}),
	character({
		name: "Belem",
		trait: "Belemnite",
		personality: "Unhurried",
		signature: "Belemnite dive",
		colors: "7792ac 464e6f fff27c",
		face: 1,
		actions: "look inspect nod",
		tap: "shy",
		badge: "pp../ppp.",
		design: "Slate spear crest with shell details",
		motion: "Ducks beneath a shower of fossil shapes",
		gear: [
			[11, 6, ".......kk/....kkkwwk/.kkkwwwbwk/kttwwbbwk/.kkwwkkk/...kk"],
			[3, 9, "...kkk/..kaaak/.kayak/kaydak/kaddk/.kddk/..kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 4) % 13, "ty/tt");
		},
	}),
	character({
		name: "Braki",
		trait: "Brachiopod",
		personality: "Mellow",
		signature: "Brachiopod open",
		colors: "cc9150 714e40 f8faff",
		face: 15,
		actions: "nap stretch wink",
		tap: "shy",
		badge: ".ppp/..pp",
		design: "Ribbed shell",
		motion: "Fans out paired pearl shapes",
		gear: [
			[11, 5, "..kkkkkkk/.ktttttttk/ktylylylytk/.klylylylk/..kyltlyk/...ktttk/....kkk"],
			[3, 10, "...kkk/..kaaak/.kayak/kaydak/kaddk/.kddk/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? ".h/whw/.w" : "h/h",
					true,
				);
		},
	}),
	character({
		name: "Eggi",
		trait: "Fossil egg clutch",
		personality: "Analytical",
		signature: "Eggi’s egg gather",
		colors: "e7ba72 7f6351 fff27c",
		face: 4,
		actions: "debug nod stretch",
		tap: "wink",
		badge: "ppp./p.p.",
		design: "Sand eggs crest with crack details",
		motion: "Pulls two egg shapes together",
		gear: [
			[10, 6, "..kk...kk/.kwwk.kyyk/kwwwwkyyyyk/kwpwwkyymyk/.kwwk.kyyk/..kk...kk"],
			[4, 10, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(2 + 2 * pulse, 6 + beat, ".w/ww/ww", true);
			if (pulse > 2) put(12, 3 + (f % 3), "w.w.w.w");
		},
	}),
	character({
		name: "Spira",
		trait: "Fossil brittle star",
		personality: "Resourceful",
		signature: "Spira’s shell drift",
		colors: "d889b8 774a75 89fff2",
		face: 11,
		actions: "type debug hop",
		tap: "wink",
		badge: ".p.p/.ppp",
		design: "Mauve star crest with scale details",
		motion: "Glides under a drifting shell",
		gear: [
			[10, 4, ".....k/....kyk/.kkkyyykkk/kyyyyyyyyyk/.kyyyyyyyk/..kyyyyyk/.kyykkkyyk/..kk...kk"],
			[5, 7, "..k/.kak/kayak/.kdak/kayak/.kdak/kayak/.kddk/..kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.13)), -beat);
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".yy/ltl/.t");
			put(8 + Math.floor(x / 2), 9 - beat, "yy..y", true);
		},
	}),
];
