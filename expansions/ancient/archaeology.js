import { character } from "../shared/character.js";
export const archaeology = [
	character({
		name: "Shardy",
		trait: "Pottery refitting",
		personality: "Kind",
		signature: "Shardy’s shard in",
		colors: "fe893c 8b4a36 f8faff",
		face: 11,
		actions: "wave catch hop",
		tap: "wave",
		badge: "c..c/occo",
		design: "Broken pot",
		motion: "Pulls two shard shapes together",
		gear: [
			[11, 5, "..kk..kk/.kttkkltk/.ktllkttk/ktlyktlltk/ktlktllltk/.kttklllk/..kk.kkk"],
			[4, 7, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), Math.round(Math.sin(f * 0.38)));
			put(2 + 2 * pulse, 6 + beat, ".m/mu/m", true);
			if (pulse > 2) put(12, 3 + (f % 3), "m.m.m.m");
		},
	}),
	character({
		name: "Flinty",
		trait: "Knapped flint tools",
		personality: "Valiant",
		signature: "Flinty’s chip strike",
		colors: "9e9eaa 5a556e fff27c",
		face: 0,
		actions: "proud shake wink",
		tap: "excited",
		badge: ".cc./ccco",
		design: "Knapped edge",
		motion: "Strikes down with a chip and sends out sparks",
		gear: [
			[12, 4, ".....k/....ksk/...ksbbk/..kssbsk/.ksbbssk/kbbssbk/.kbbsk/..kkk"],
			[5, 6, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			const y = Math.min(9, f % 17);
			put(14, y, "t..l/..tt");
			if (y > 6) put(6 + beat, 10 - (f % 4), "y.y/..y", true);
		},
	}),
	character({
		name: "Sift",
		trait: "Soil flotation",
		personality: "Calm",
		signature: "Soil flotation rise",
		colors: "91a85b 535a45 89fff2",
		face: 4,
		actions: "look inspect nod",
		tap: "shy",
		badge: "coco/ococ",
		design: "Floating seeds",
		motion: "Raises three seed shapes in staggered columns",
		gear: [
			[11, 5, "...kk..k.k/.kkbgkkgkbk/kbbbbbbbbbk/kbuuuuuuubk/.kbuuuuubk/..kbbbbbk/...kkkkk"],
			[3, 13, "...kk/..kwwk/.kwhbwk/kwbbwbk/kwwbbwk/.kwwwk/..kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), -beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 5) % 12), i === 1 ? "y.y/.t" : "y/y");
		},
	}),
	character({
		name: "Corda",
		trait: "Excavation string grid",
		personality: "Attentive",
		signature: "Corda’s line sweep",
		colors: "e7ba72 7f6351 f8faff",
		face: 3,
		actions: "inspect type nod",
		tap: "shy",
		badge: "ccc./..cc",
		design: "Staked string grid",
		motion: "Sweeps a line along the rim",
		gear: [
			[12, 4, ".k..k..k/ktkktkktk/ktyyyyytk/kykkykkyk/ktyyyyytk/kykkykkyk/ktyyyyytk/.kkkkkkk"],
			[4, 6, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), Math.round(Math.sin(f * 0.38)));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "mmm");
			put(12 + x, 11, "mm.m..m");
		},
	}),
	character({
		name: "Dendra",
		trait: "Tree ring dating",
		personality: "Watchful",
		signature: "Annual rings",
		colors: "a76c47 5e3b3b fff27c",
		face: 6,
		actions: "look nod sit",
		tap: "shy",
		badge: "c..c/.cc.",
		design: "Umber rings crest with branch details",
		motion: "Traces growth rings outward from the center",
		gear: [
			[
				10,
				4,
				"...kkkkkk/..kaaaaaak/.kayyyyyak/kaywaaawyak/kaywaaawyak/.kayyyyyak/..kaaaaaak/...kkkkkk",
			],
			[4, 8, ".k..k/ktkktk/ktktk/.kttk/..ktk/.ktttk/..kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			for (let i = 0; i < f; i++) {
				const a = i * 0.6;
				put(16 + Math.round(i * 0.21 * Math.sin(a)), 7 + Math.round(i * 0.14 * Math.cos(a)), "yt");
			}
		},
	}),
	character({
		name: "Strata",
		trait: "Soil stratigraphy",
		personality: "Precise",
		signature: "Strata’s soil fall",
		colors: "af7752 624141 c3ff92",
		face: 13,
		actions: "debug nod coffee",
		tap: "wink",
		badge: "cccc/c..c",
		design: "Tilted strata",
		motion: "Ducks beneath a shower of soil shapes",
		gear: [
			[11, 5, ".kkkkkkkkk/kggtttggggk/ktttttttllk/kllllllbbbk/kllbbbbsssk/kbssssttttk/.kkkkkkkkk"],
			[4, 9, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 7) % 13, "ttt/tyt/.t");
		},
	}),
	character({
		name: "Papy",
		trait: "Papyrus roll",
		personality: "Confident",
		signature: "Papyrus roll open",
		colors: "f3cd95 856d63 fff27c",
		face: 10,
		actions: "proud wave catch",
		tap: "wave",
		badge: ".cc./c..c",
		design: "Papyrus and ink",
		motion: "Fans out paired letter shapes",
		gear: [
			[
				10,
				5,
				"..kkkkkkkkk/.ktllllllltk/kllttttttllk/kllltlltlllk/kllttttltllk/.ktllllllltk/..kkkkkkkkk",
			],
			[5, 13, "...k/.kkgk/kgkgk/kgkyk/kgkyk/.kgk/..k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? "www/wrw" : "w/w",
					true,
				);
		},
	}),
	character({
		name: "Tess",
		trait: "Roman mosaic tile",
		personality: "Bouncy",
		signature: "Tess’s tile scatter",
		colors: "34b9be 246278 fff27c",
		face: 1,
		actions: "dance wave inspect",
		tap: "dance",
		badge: "cc../..cc",
		design: "Mosaic flower",
		motion: "Sends tile shapes over two splashing arcs",
		gear: [
			[12, 5, ".kkkkkkk/kuwwuwwuk/kwuyyyuwk/kwyuruywk/kwuyyyuwk/kuwwuwwuk/.kkkkkkk"],
			[5, 8, "..k/.kyk/kyhyk/.kyk/.kdk/..k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), beat);
			for (let i = 0; i < 3; i++) {
				const t = (f + 4 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "ww/wu" : "w",
					true,
				);
			}
		},
	}),
	character({
		name: "Rosetta",
		trait: "Multilingual inscription",
		personality: "Clever",
		signature: "Rosetta’s glyph scan",
		colors: "545976 343153 89fff2",
		face: 2,
		actions: "type debug shake",
		tap: "wink",
		badge: "c.c./.c.c",
		design: "Inscribed slab",
		motion: "Sweeps a beam across a glyph",
		gear: [
			[
				11,
				3,
				"...kkkk/..kssssk/.ksbbsbsk/kssbbbsssk/ksbsbbsbsk/ksssbbbssk/ksbbssbbsk/kssssssssk/.kkkkkkkk",
			],
			[4, 5, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.14)), -beat);
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "y/y/y/y/y/y/y/y");
			put(x - 2, 5 + beat, "y.y/yy/y");
		},
	}),
	character({
		name: "Ampho",
		trait: "Amphora reconstruction",
		personality: "Inquisitive",
		signature: "Ampho’s shard build",
		colors: "d85b43 773239 89fff2",
		face: 11,
		actions: "inspect look hop",
		tap: "wink",
		badge: "ccc./.ccc",
		design: "Pointed amphora",
		motion: "Stacks shard shapes in two rows",
		gear: [
			[
				11,
				3,
				"...kkkkk/.kktllltkk/ktttttttttk/ktkttltlktk/kttlllllttk/.kktlrltkk/...ktltk/...ktttk/....kkk",
			],
			[4, 11, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, ".m/mu/m");
		},
	}),
	character({
		name: "Patina",
		trait: "Corroded bronze",
		personality: "Tender",
		signature: "Patina’s gold shine",
		colors: "61dabe 3a7378 fff27c",
		face: 9,
		actions: "love wave proud",
		tap: "love",
		badge: ".c../ccc.",
		design: "Patinated bronze",
		motion: "Lights four gold shapes in sequence",
		gear: [
			[12, 4, "...kkkk/..kggggk/.kgytyygk/kgggyytgk/kgygtgggk/.kttgggk/..kgggk/...kkk"],
			[4, 7, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "yy/yh" : t < 23 ? "y..y/.y" : "y");
			}
		},
	}),
	character({
		name: "Sigil",
		trait: "Clay cylinder seal",
		personality: "Nimble",
		signature: "Sigil’s glyph roll",
		colors: "c97848 70413c f8faff",
		face: 4,
		actions: "hop stretch nod",
		tap: "dance",
		badge: ".c.c/c.c.",
		design: "Horizontal seal",
		motion: "Spins three glyph shapes around the crest",
		gear: [
			[11, 5, "..kkkkkkk/.klllllllk/ktytlytltk/klttltlltk/ktytlytltk/.klllllllk/..kkkkkkk"],
			[5, 12, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.33 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), "y.y/yy/y");
			}
		},
	}),
	character({
		name: "Midden",
		trait: "Ancient refuse layer",
		personality: "Tranquil",
		signature: "Midden’s shell probe",
		colors: "7792ac 464e6f c3ff92",
		face: 5,
		actions: "sit look stretch",
		tap: "love",
		badge: ".cc./.cc.",
		design: "Buried shells",
		motion: "Follows a shell from side to side",
		gear: [
			[11, 5, "...k..kk/.kklkkwwk/kttlltwttk/.kttbttbtk/ktbtttttttk/ktttttttttk/.kkkkkkkkk"],
			[3, 9, "...kkk/..kaaak/.kayak/kaydak/kaddk/.kddk/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.21)), Math.floor(pulse / 2));
			put(15 + Math.round(11 * Math.sin(f * 0.26)), 7 + beat, ".yy/ltl/.t");
			put(10, 10, "y".repeat(1 + pulse * 2));
		},
	}),
	character({
		name: "Lith",
		trait: "Stone tool flake",
		personality: "Resolute",
		signature: "Lith’s chip split",
		colors: "95aec3 555d7a 89fff2",
		face: 1,
		actions: "walk proud inspect",
		tap: "excited",
		badge: "c.c./cccc",
		design: "Thin flake",
		motion: "Breaks a chip into two halves",
		gear: [
			[12, 5, "....k/...kbk/..kbblk/.kbbsslk/kbbsssk/ksskkk/.kk"],
			[5, 9, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			put(12 - pulse * 2, 8 - beat, "t..l/..tt", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "yy", true);
		},
	}),
	character({
		name: "Fibre",
		trait: "Preserved woven cord",
		personality: "Impish",
		signature: "Fibre’s thread spin",
		colors: "ffa626 8b592a c3ff92",
		face: 2,
		actions: "dance hop shake",
		tap: "dance",
		badge: "c..c/cccc",
		design: "Frayed strands",
		motion: "Traces a spiral with a thread at its tip",
		gear: [
			[12, 5, ".kkk.kkk/kltlktltk/.ktltltk/..kltlk/.ktltltk/kltlktltk/.kkk.kkk"],
			[3, 7, ".k.k.k/kwkwkwk/kwkwkwk/kwwwwk/.kkaaak/.kdddk/..kkk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.14)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.26 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "v" : "v.w/.v/w.v",
				);
			}
		},
	}),
	character({
		name: "Sherdy",
		trait: "Archaeological sieve",
		personality: "Sleepy",
		signature: "Sherdy’s sand shake",
		colors: "cc9150 714e40 c3ff92",
		face: 7,
		actions: "nap stretch love",
		tap: "shy",
		badge: "cc.c/c.cc",
		design: "Wire sieve",
		motion: "Puffs out two sand shapes",
		gear: [
			[10, 6, ".kkkkkkkkkkk/ktttttttttttk/ktkbkbkbkbktk/ktbkbkbkbkbtk/.ktttttttttk/..kkkkkkkkk"],
			[5, 14, ".kk/kaak/kapak/.kaak/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, "t.y/.l", true);
			put(6 - pulse, 7 - pulse - beat, "y.y/.y", true);
		},
	}),
	character({
		name: "Oxen",
		trait: "Ancient yoke",
		personality: "Affectionate",
		signature: "Ancient yoke sway",
		colors: "a76c47 5e3b3b fff27c",
		face: 2,
		actions: "love dance shake",
		tap: "love",
		badge: "cc../ccc.",
		design: "Double yoke",
		motion: "Sways beneath a drifting rope",
		gear: [
			[
				10,
				5,
				".k.........k/ktkkkkkkkkktk/ktttttttttttk/.ktktkkktktk/.ktktk.ktktk/..ktk...ktk/...k.....k",
			],
			[4, 7, ".k..k/kakkak/kakkak/kaaaak/.kaak/.kaak/..kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.12)), beat);
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.37 + i)),
					1 + i * 3 + beat,
					i === 0 ? "ty/yt" : "y/y",
				);
		},
	}),
	character({
		name: "Cairna",
		trait: "Burial mound",
		personality: "Venturesome",
		signature: "Burial mound close",
		colors: "6eaa64 415b4a fff27c",
		face: 10,
		actions: "hop walk catch",
		tap: "wave",
		badge: ".ccc/..cc",
		design: "Burial mound",
		motion: "Closes in from both sides with stone marks",
		gear: [
			[11, 5, ".....k/....kgk/...kgggk/..kgtttgk/.kgttbttgk/kgtbbbbbtgk/.kkkkkkkkk"],
			[5, 6, ".kkk/kyyyk/kbwbk/kbwbk/kbwbk/kyyyk/.kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(3 + pulse, 3 + beat, "bb/bs", true);
			for (let i = 0; i < pulse; i++) put(4 + i * 2, 8 + beat, "yy/yy/yy", true);
		},
	}),
	character({
		name: "Pila",
		trait: "Ancient column fragment",
		personality: "Speedy",
		signature: "Pila’s stone lift",
		colors: "dceaf4 797b93 fff27c",
		face: 14,
		actions: "walk hop type",
		tap: "excited",
		badge: "ccc./c.c.",
		design: "Snow pillar crest with crack details",
		motion: "Raises three stone shapes in staggered columns",
		gear: [
			[
				11,
				3,
				".kkkkkkkk/kyyyyyyyyk/.kbbbbbbk/..kwbbwk/..kwbbwk/..kwbbwk/.kbbbbbbk/kyyyyyyyyk/.kkkkkkkk",
			],
			[4, 11, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 4) % 12), i === 1 ? "bb/bs" : "y/y");
		},
	}),
	character({
		name: "Lidar",
		trait: "Terrain mapping laser",
		personality: "Fearless",
		signature: "Terrain returns",
		colors: "a4d744 5d723a ffdca1",
		face: 8,
		actions: "shake hop dance",
		tap: "excited",
		badge: ".c.c/.ccc",
		design: "Survey tripod",
		motion: "Scans a hillside with a fan of laser pulses",
		gear: [
			[11, 3, "....kk/...kyyk/..kbbbbk/..kbmmbk/...kssk/..kskksk/.ksk..ksk/ksk....ksk/.k......k"],
			[3, 9, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			const x = f % 24;
			for (let i = 0; i < 8; i++) put(15 + Math.round(((x - 12) * i) / 8), 5 + i, "m");
			put(3 + x, 12, "ww/gg");
		},
	}),
];
