import { character } from "../shared/character.js";
export const minerals = [
	character({
		name: "Quartz",
		trait: "Quartz prism",
		personality: "Gentle",
		signature: "Prism spectrum",
		colors: "dceaf4 797b93 ffdca1",
		face: 11,
		actions: "love wave nod",
		tap: "love",
		badge: "y..y/oyyo",
		design: "Snow crystal crest with gem details",
		motion: "Separates a white beam into a colored fan",
		gear: [
			[12, 3, "....k/...kak/..kahak/.kawahak/.kawahdk/.kawahdk/.kaaaddk/.kddddk/..kkkk"],
			[5, 8, "..k/.kyk/kyhyk/.kyk/.kdk/..k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(6, 7, "wwwwwwwww");
			for (let i = 0; i <= pulse * 3; i++) {
				const h = Math.floor(i / 3);
				put(16 + i, 7 - h, "r");
				put(16 + i, 7, "y");
				put(16 + i, 7 + h, "u");
			}
		},
	}),
	character({
		name: "Ameth",
		trait: "Amethyst",
		personality: "Warm",
		signature: "Amethyst pulse",
		colors: "9974da 573f86 fff27c",
		face: 13,
		actions: "love dance wave",
		tap: "love",
		badge: ".yy./yyyo",
		design: "Violet geode",
		motion: "Sends a wave of shard shapes across the crest",
		gear: [
			[
				11,
				4,
				"....k...k/..kkvk.kvk/.kvkuvkvvk/kuvvuuvvvk/kuvvuuvvvk/kvvvuvvvvk/kssssssssk/.kkkkkkkk",
			],
			[5, 13, "..k/.kyk/kyhyk/.kyk/.kdk/..k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.28 + i * 0.8)), i % 3 ? "m/m" : ".m/mu/m");
		},
	}),
	character({
		name: "Pyra",
		trait: "Pyrite",
		personality: "Playful",
		signature: "Pyrite spin",
		colors: "ffc745 8b693a ffdca1",
		face: 8,
		actions: "dance hop wink",
		tap: "dance",
		badge: "yoyo/oyoy",
		design: "Gold cubes crest with spike details",
		motion: "Traces a spiral with a cube at its tip",
		gear: [
			[
				10,
				4,
				".....kkk/....kaaak/.kkkkayak/kaaakaaakk/kayakkkaaak/kaaak.kayak/.kkk..kaaak/.......kkk",
			],
			[5, 5, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.18)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.38 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "m" : "mm/uu",
				);
			}
		},
	}),
	character({
		name: "Mal",
		trait: "Malachite",
		personality: "Sprightly",
		signature: "Malachite roll",
		colors: "36b68c 25615e ffdca1",
		face: 8,
		actions: "dance wave hop",
		tap: "dance",
		badge: "yyy./..yy",
		design: "Green bands",
		motion: "Spins three band shapes around the crest",
		gear: [
			[11, 4, "...kkkk/..kggggk/.kgyyyggk/kgygggyggk/kgygygyggk/kgygggyggk/.kgyyyggk/..kkkkkk"],
			[3, 10, "...kkk/..kaaak/.kayak/kaydak/kaddk/.kddk/..kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.3 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), "mym");
			}
		},
	}),
	character({
		name: "Lapi",
		trait: "Lapis lazuli",
		personality: "Patient",
		signature: "Lapis lazuli shine",
		colors: "525ba8 33326d fff27c",
		face: 14,
		actions: "look inspect sit",
		tap: "shy",
		badge: "y..y/.yy.",
		design: "Navy stone crest with gem details",
		motion: "Lights four gold shapes in sequence",
		gear: [
			[10, 5, "....kkk/..kkaaakk/.kaaaaaadk/kahaaaaaadk/kdaaaaaaddk/.kdddddddk/..kkkkkkk"],
			[5, 7, "..k/.kyk/kyhyk/.kyk/.kdk/..k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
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
		name: "Galen",
		trait: "Galena",
		personality: "Determined",
		signature: "Galena split",
		colors: "95aec3 555d7a ffdca1",
		face: 11,
		actions: "walk proud nod",
		tap: "excited",
		badge: "yyyy/y..y",
		design: "Lead cubes",
		motion: "Breaks a shard into two halves",
		gear: [
			[11, 4, "....kkk/..kksssk/.kbbbbskk/kbsbbssssk/kbssbsbbsk/kbssbsbbsk/kssssssssk/.kkkkkkkk"],
			[4, 9, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), -Math.floor(pulse / 2));
			put(12 - pulse * 2, 8 - beat, ".m/mu/m", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "mm", true);
		},
	}),
	character({
		name: "Fluor",
		trait: "Fluorite",
		personality: "Observant",
		signature: "Fluorite glow",
		colors: "61dabe 3a7378 fff27c",
		face: 2,
		actions: "look nod inspect",
		tap: "shy",
		badge: ".yy./y..y",
		design: "Banded cubes",
		motion: "Lights four ray shapes in sequence",
		gear: [
			[11, 4, "....kkk/..kkmmmk/.kmuvumkk/kmuvuvmmmk/kuvuvuuumk/kuvuuuumk/.kvvvvuk/..kkkkk"],
			[3, 7, "...kk/..kwwk/.kwhbwk/kwbbwbk/kwwbbwk/.kwwwk/..kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), beat);
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "y/.y/..h" : t < 23 ? "y..y/.y" : "y");
			}
		},
	}),
	character({
		name: "Azur",
		trait: "Azurite",
		personality: "Daring",
		signature: "Azurite bloom",
		colors: "428de2 2b4c8a c3ff92",
		face: 6,
		actions: "shake hop proud",
		tap: "excited",
		badge: "yy../..yy",
		design: "Blue rosette",
		motion: "Bursts into a rotating ring of gem shapes",
		gear: [
			[12, 5, "..k..kk/.kukkuuk/kuukuuvuk/kuvuuuuuk/.kuuuvuuk/..ksssssk/...kkkkk"],
			[5, 7, "..k/.kak/kayak/.kdak/kayak/.kdak/kayak/.kddk/..kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.floor(pulse / 2));
			for (let i = 0; i < 5; i++) {
				const a = f * 0.07 + 1.257 * i;
				put(
					14 + Math.round((3 + 2 * pulse) * Math.cos(a)),
					6 + Math.round((1 + pulse) * Math.sin(a)),
					".y/yhy/.y",
				);
			}
		},
	}),
	character({
		name: "Mica",
		trait: "Mica flakes",
		personality: "Agile",
		signature: "Sheet cleavage",
		colors: "b5c6cc 65697f c3ff92",
		face: 10,
		actions: "hop stretch catch",
		tap: "dance",
		badge: "y.y./.y.y",
		design: "Flaky sheets",
		motion: "Lifts one thin reflective layer at a time",
		gear: [
			[10, 5, ".....kkkkkk/...kkwwwwwwk/.kkbbbbbbkk/kwwwwwwwwk/.kbbbbbbk/kwwwwwwwwk/.kkkkkkkk"],
			[3, 10, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i < 3; i++)
				put(10 + i + beat, 9 - i - Math.floor((pulse * i) / 2), "wwbbwwwbbw");
		},
	}),
	character({
		name: "Rubin",
		trait: "Corundum",
		personality: "Careful",
		signature: "Ruby refraction",
		colors: "e65176 7e2d53 ffdca1",
		face: 4,
		actions: "inspect type look",
		tap: "shy",
		badge: "yyy./.yyy",
		design: "Ruby barrel",
		motion: "Splits a flash into red and pink rays across the crystal",
		gear: [
			[11, 4, "....kkk/...kpppk/..kprrrpk/.kprwrrrpk/.krrprrrrk/.krrprrrrk/..krrrrrk/...kkkkk"],
			[5, 13, ".k.k/kykyk/kyyyk/kywyk/ktaak/.kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i <= pulse * 2; i++) {
				put(11 - i, 6 - Math.floor(i / 2) + beat, "r/p", true);
				put(19 + i, 6 + Math.floor(i / 2) - beat, "p/r", true);
			}
			put(11 + Math.floor(f / 5), 4 + beat, ".w/yhy/.w");
		},
	}),
	character({
		name: "Oliv",
		trait: "Olivine",
		personality: "Swift",
		signature: "Olivine scatter",
		colors: "91a85b 535a45 fff27c",
		face: 10,
		actions: "walk hop wink",
		tap: "excited",
		badge: ".y../yyy.",
		design: "Olive grains",
		motion: "Sends grain shapes over two splashing arcs",
		gear: [
			[11, 5, "....kk/..kkggkk/.kgygggyk/kgtyygyggk/.kggygtggk/..kttttkk/...kkkk"],
			[4, 12, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aaawwawww/.addaadd", true],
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
					i === 1 ? "y.h" : "y",
					true,
				);
			}
		},
	}),
	character({
		name: "Selen",
		trait: "Gypsum",
		personality: "Proud",
		signature: "Gypsum open",
		colors: "f3cd95 856d63 c3ff92",
		face: 3,
		actions: "proud wave stretch",
		tap: "wave",
		badge: ".y.y/y.y.",
		design: "Desert rose",
		motion: "Fans out paired shard shapes",
		gear: [
			[11, 4, "....k.k/..kkwkwkk/.kwkwwlkwk/.klwwwwwlk/kwlwlwlwwk/.klwwwlwk/..kwwwkk/...kkk"],
			[5, 6, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? ".m/mu/m" : "m/m",
					true,
				);
		},
	}),
	character({
		name: "Hal",
		trait: "Halite",
		personality: "Bold",
		signature: "Halite splash",
		colors: "81d6ec 4b718f ffdca1",
		face: 3,
		actions: "proud shake walk",
		tap: "excited",
		badge: ".yy./.yy.",
		design: "Salt cube",
		motion: "Sends salt shapes over two splashing arcs",
		gear: [
			[12, 4, "...kkkkk/..kwwwwwk/.kwuuuwwk/kwwwwwwwk/kwuuuuuwk/kwuuuuuwk/kwwwwwwk/.kkkkkk"],
			[4, 7, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const t = (f + 6 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "h..w/.h" : "h",
					true,
				);
			}
		},
	}),
	character({
		name: "Calci",
		trait: "Calcite",
		personality: "Adventurous",
		signature: "Calcite split",
		colors: "ffa626 8b592a 89fff2",
		face: 4,
		actions: "hop walk look",
		tap: "wave",
		badge: "y.y./yyyy",
		design: "Rhombic crystal",
		motion: "Breaks a ray into two halves",
		gear: [
			[12, 5, "....kkk/...kwwwk/..kwuuwk/.kwuuwwk/kwuuwwk/kwwwwwk/.kkkkk"],
			[3, 8, "...kk/..kwwk/.kwhbwk/kwbbwbk/kwwbbwk/.kwwwk/..kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			put(12 - pulse * 2, 8 - beat, "y/.y/..h", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "yy", true);
		},
	}),
	character({
		name: "Mag",
		trait: "Magnetite",
		personality: "Helpful",
		signature: "Lodestone pull",
		colors: "545976 343153 ffdca1",
		face: 3,
		actions: "wave catch nod",
		tap: "wave",
		badge: "y..y/yyyy",
		design: "Lodestone",
		motion: "Pulls iron filings into two curved field lines",
		gear: [
			[11, 5, "..k...k/.ksk.ksk/ksssksssk/ksbssssbsk/.kssssssk/..kssssk/...kkkk"],
			[4, 9, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 7; i++)
				put(3 + i + pulse, 8 - Math.round(Math.sin(i * 0.5) * pulse), "bs", true);
		},
	}),
	character({
		name: "Tour",
		trait: "Tourmaline",
		personality: "Methodical",
		signature: "Tourmaline wave",
		colors: "ff8cae 8b4b70 89fff2",
		face: 8,
		actions: "debug nod type",
		tap: "wink",
		badge: "yy.y/y.yy",
		design: "Pink rods crest with gem details",
		motion: "Sends a wave of light shapes across the crest",
		gear: [
			[
				11,
				4,
				"...kk..kk/.kkaakkbbk/kaaaakkbbk/kaayyaabbk/kaaaabbaak/kaayyaabbk/kaaaaaabbk/.kkkkkkkk",
			],
			[5, 7, "..k/.kyk/kyhyk/.kyk/.kdk/..k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 8; i++)
				put(
					4 + 3 * i,
					6 + Math.round(4 * Math.sin(f * 0.34 + i * 0.8)),
					i % 3 ? "h/h" : ".h/yhy/.h",
				);
		},
	}),
	character({
		name: "Beryl",
		trait: "Beryl",
		personality: "Inventive",
		signature: "Beryl glow",
		colors: "34b9be 246278 fff27c",
		face: 2,
		actions: "type debug inspect",
		tap: "wink",
		badge: "yy../yyy.",
		design: "Teal prism crest with scale details",
		motion: "Lights four gem shapes in sequence",
		gear: [
			[10, 5, ".....k/....kwk/...kwmwk/..kwmumwk/.kwummuuwk/kwwwwwwwwwk/.kkkkkkkkk"],
			[5, 12, "..k/.kak/kayak/.kdak/kayak/.kdak/kayak/.kddk/..kk", true],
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
		name: "Cin",
		trait: "Cinnabar",
		personality: "Curious",
		signature: "Cinnabar burst",
		colors: "ef5050 832d40 ffdca1",
		face: 8,
		actions: "inspect look nod",
		tap: "wink",
		badge: ".yyy/..yy",
		design: "Red rubble crest with crack details",
		motion: "Bursts into a rotating ring of dust shapes",
		gear: [
			[10, 6, "....kk..k/...kaakkbkk/.kkaaaakbbbk/ktttaaasbbk/kttttttttttk/.kkkkkkkkkk"],
			[4, 8, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 5; i++) {
				const a = f * 0.07 + 1.257 * i;
				put(
					14 + Math.round((3 + 2 * pulse) * Math.cos(a)),
					6 + Math.round((1 + pulse) * Math.sin(a)),
					"t..l/.t",
				);
			}
		},
	}),
	character({
		name: "Sul",
		trait: "Sulfur",
		personality: "Serene",
		signature: "Sulfur puff",
		colors: "ffc745 8b693a c3ff92",
		face: 10,
		actions: "sit look love",
		tap: "love",
		badge: "yyy./y.y.",
		design: "Sulfur points",
		motion: "Puffs out two haze shapes",
		gear: [
			[11, 5, "....k.k/.k.kykyk/kykyyyykk/.kyyoyyyyk/kyoyyyyyok/.kyyyyyyk/..kkkkkk"],
			[5, 6, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, ".bb/b..", true);
			put(6 - pulse, 7 - pulse - beat, "y.y/.y", true);
		},
	}),
	character({
		name: "Rhodo",
		trait: "Rhodochrosite",
		personality: "Dreamy",
		signature: "Rhodochrosite pulse",
		colors: "ff8cae 8b4b70 c3ff92",
		face: 4,
		actions: "nap stretch yawn",
		tap: "shy",
		badge: ".y.y/.yyy",
		design: "Pink banding",
		motion: "Sends a wave of band shapes across the crest",
		gear: [
			[11, 6, ".kkkkkkkk/kpppwwwppk/kwwwpppwwk/kpppwwwppk/kwwwpppwwk/.kkkkkkkk"],
			[5, 10, ".kkk/kyyyk/kaaak/kayak/kakak/.kkak/...k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.2 + i * 0.8)), i % 3 ? "m/m" : "mym");
		},
	}),
];
