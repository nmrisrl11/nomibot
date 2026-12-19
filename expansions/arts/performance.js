import { character } from "../shared/character.js";
export const performance = [
	character({
		name: "Pirra",
		trait: "Ballet turn",
		personality: "Impish",
		signature: "Ballet turn spin",
		colors: "ff8cae 8b4b70 fff27c",
		face: 8,
		actions: "dance hop proud",
		tap: "dance",
		badge: "c..c/occo",
		design: "Satin slippers",
		motion: "Traces a spiral with a petal at its tip",
		gear: [
			[11, 5, "..kk..kk/.kppkkppk/kpwwppwwpk/.kppwwppk/..kpkkpk/.kpk..kpk/..k....k"],
			[5, 11, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.12)), beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.21 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "p" : "pp/.w",
				);
			}
		},
	}),
	character({
		name: "Tapper",
		trait: "Tap dancing",
		personality: "Valiant",
		signature: "Heel toe",
		colors: "545976 343153 fff27c",
		face: 10,
		actions: "proud shake catch",
		tap: "excited",
		badge: ".cc./ccco",
		design: "Ink shoes crest with stripe details",
		motion: "Taps heel and toe in alternation with a note on the offbeat",
		gear: [
			[10, 6, ".kk...kk/kaak.kaak/kawk.kawk/kaaakkaaak/kbbbbabbbbk/.kkkkkkkkk"],
			[5, 8, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(8, 8 + (f % 4), "ss/sss");
			put(20, 8 + ((f + 2) % 4), ".ss/sss");
			put(beat ? 6 : 22, 9 - (f % 7), ".yy/.y/yy");
		},
	}),
	character({
		name: "Silko",
		trait: "Aerial silks",
		personality: "Nimble",
		signature: "Aerial silks spiral",
		colors: "fb7460 893f48 f8faff",
		face: 10,
		actions: "hop stretch wave",
		tap: "dance",
		badge: "coco/ococ",
		design: "Crossed aerial silks",
		motion: "Traces a spiral with a star at its tip",
		gear: [
			[11, 4, ".kk....kk/kppk..krrk/.kppkkrrk/..kpprrk/...krpk/..krrppk/..krkkpk/...k..k"],
			[5, 8, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.12)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.2 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "h" : ".h/yhy/.h",
				);
			}
		},
	}),
	character({
		name: "Mime",
		trait: "Silent mime",
		personality: "Calm",
		signature: "Invisible wall",
		colors: "dceaf4 797b93 ffdca1",
		face: 4,
		actions: "look inspect nod",
		tap: "shy",
		badge: "ccc./..cc",
		design: "Mime face paint",
		motion: "Presses both palms against an invisible wall and slides them up",
		gear: [
			[12, 5, "..kkkkk/.kwwwwwk/kwwkwkwwk/kwwwpwwwk/.kwkkkwk/..kwwwk/...kkk"],
			[4, 7, "..kk/.kwwk/kwhwwk/kawwk/.kbk/..k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(beat, 0);
			put(4, 9 - pulse, "w.w.w/wwwww/.www/.www", true);
			put(3, 3 + beat, "b/b/b/b/b/b/b/b/b", true);
		},
	}),
	character({
		name: "Jugg",
		trait: "Juggling",
		personality: "Fearless",
		signature: "Three ball cascade",
		colors: "428de2 2b4c8a ffdca1",
		face: 11,
		actions: "shake hop wave",
		tap: "excited",
		badge: "c..c/.cc.",
		design: "Juggling cascade",
		motion: "Throws three balls in alternating crossing arcs",
		gear: [
			[11, 7, "....kk/..kkookk/.kyykkggk/kpkk..kkuk/.k......k"],
			[4, 12, "..kk/.kwwk/kwhwwk/kawwk/.kbk/..k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++) {
				const a = f * 0.16 + i * 2.094;
				put(
					15 + Math.round(10 * Math.sin(a)),
					11 - Math.round(9 * Math.abs(Math.cos(a))),
					["pp/pp", "yy/yy", "uu/uu"][i],
				);
			}
		},
	}),
	character({
		name: "Hoopa",
		trait: "Hula hoop",
		personality: "Bouncy",
		signature: "Hula hoop roll",
		colors: "a4d744 5d723a c3ff92",
		face: 9,
		actions: "dance wave proud",
		tap: "dance",
		badge: "cccc/c..c",
		design: "Tilted hoop",
		motion: "Spins three ring shapes around the crest",
		gear: [
			[10, 7, "...kkkkkk/.kkppppppkk/kppkkkkkkppk/.kkppppppkk/...kkkkkk"],
			[5, 6, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.35 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), ".y/y.y/.y");
			}
		},
	}),
	character({
		name: "Marion",
		trait: "String marionette",
		personality: "Tranquil",
		signature: "String pull",
		colors: "a76c47 5e3b3b f8faff",
		face: 10,
		actions: "sit look catch",
		tap: "love",
		badge: ".cc./c..c",
		design: "Puppet control bar",
		motion: "Tips the control bar and lifts alternating puppet hands",
		gear: [
			[
				10,
				4,
				".....kk/.kkkkttkkkk/kttttttttttk/kwkkkttkkkwk/kwk.kttk.kwk/kwk..kk..kwk/kwk......kwk/.k........k",
			],
			[6, 6, ".k/kyk/.kyk/kyk/.kyk/kyk/.k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 2; i++) {
				const d = i === beat ? pulse : 0;
				put(i ? 22 : 7, 5 - d, "w/w/w/w/w/l.l/lll");
			}
		},
	}),
	character({
		name: "Spot",
		trait: "Stage spotlight",
		personality: "Watchful",
		signature: "Spot’s star scan",
		colors: "ffc745 8b693a ffdca1",
		face: 2,
		actions: "look nod shake",
		tap: "shy",
		badge: "cc../..cc",
		design: "Angled stage lamp",
		motion: "Sweeps a beam across a star",
		gear: [
			[12, 5, "....kk/..kkssk/.kssbyyk/kssbyyyk/.ksyyyk/..kyyk/...kk"],
			[3, 10, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.14)), -Math.floor(pulse / 2));
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "h/h/h/h/h/h/h/h");
			put(x - 2, 5 + beat, ".h/yhy/.h");
		},
	}),
	character({
		name: "Encore",
		trait: "Opera singing",
		personality: "Affectionate",
		signature: "Opera singing music",
		colors: "b24d8b 642b5e f8faff",
		face: 8,
		actions: "love dance proud",
		tap: "love",
		badge: "c.c./.c.c",
		design: "Opera mask",
		motion: "Sends up a sequence of note shapes",
		gear: [
			[11, 4, "...k..k/..kwkkwk/.kwywwywk/kwwwwwwwwk/.kwwrrwwk/..kwrrwk/...kwwk/....kk"],
			[3, 12, ".k/kak/kaak/.kaak/kwwaak/.kwwaak/..kwwak/..kdddk/...kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++) put(5 + 7 * i + beat, 10 - ((f + i * 8) % 11), ".yy/.y/yy");
		},
	}),
	character({
		name: "Maska",
		trait: "Greek theatre",
		personality: "Resolute",
		signature: "Greek theatre split",
		colors: "9974da 573f86 c3ff92",
		face: 5,
		actions: "walk proud stretch",
		tap: "excited",
		badge: "ccc./.ccc",
		design: "Violet masks crest with curl details",
		motion: "Breaks a tear into two halves",
		gear: [
			[10, 5, ".kkk...kkk/kaaakkkwwwk/kakaaakwkwk/kaakaawwwwk/.kaaawwwkwk/..kkkwwwwk/.....kkkk"],
			[4, 8, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.32)), Math.floor(pulse / 2));
			put(12 - pulse * 2, 8 - beat, "u/um", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "uu", true);
		},
	}),
	character({
		name: "Fanela",
		trait: "Fan dance",
		personality: "Speedy",
		signature: "Fan dance flutter",
		colors: "ef5050 832d40 c3ff92",
		face: 7,
		actions: "walk hop love",
		tap: "excited",
		badge: ".c../ccc.",
		design: "Pleated silk fan",
		motion: "Flutters between two petal shapes",
		gear: [
			[12, 5, ".k..k..k/kpkkykkpk/.kppyppk/..kyyyk/...ktk/...ktk/....k"],
			[5, 9, ".kkk/kyyyk/kaaak/kayak/kakak/.kkak/...k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.32)), Math.floor(pulse / 2));
			put(1 + beat, 4 + Math.round(3 * Math.sin(f * 0.24)), "pp/.w", true);
			put(4 + beat, 11 + beat, "pp/.pp", true);
		},
	}),
	character({
		name: "Rhym",
		trait: "Spoken word",
		personality: "Attentive",
		signature: "Spoken word pulse",
		colors: "525ba8 33326d 89fff2",
		face: 10,
		actions: "inspect type catch",
		tap: "shy",
		badge: ".c.c/c.c.",
		design: "Navy mic crest with pin details",
		motion: "Sends a wave of word shapes across the crest",
		gear: [
			[11, 3, "...kkk/..kbbbk/.kbwbbbk/.kbbbbbk/kbkbbbkbk/.kbbbbbk/..kkbkk/..kbbbk/...kkk"],
			[4, 12, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.21 + i * 0.8)), i % 3 ? "w/w" : "ww/w.w");
		},
	}),
	character({
		name: "Rolo",
		trait: "Circus balancing",
		personality: "Precise",
		signature: "Rolo’s star balance",
		colors: "fe893c 8b4a36 ffdca1",
		face: 0,
		actions: "debug nod wink",
		tap: "wink",
		badge: ".cc./.cc.",
		design: "Balance ball",
		motion: "Sways beneath a drifting star",
		gear: [
			[11, 4, ".....k/..kkkwk/.kuuuuuk/kuuwwuuuk/kuuwwuuuk/.kuuuuukk/kttttttttk/.kkkkkkkk"],
			[5, 9, "..kk/.kbbk/kbybk/.kbbk/..kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.2)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.2 + i)),
					1 + i * 3 + beat,
					i === 0 ? ".h/yhy/.h" : "h/h",
				);
		},
	}),
	character({
		name: "Bop",
		trait: "Breakdance",
		personality: "Venturesome",
		signature: "Breakdance spin",
		colors: "34b9be 246278 f8faff",
		face: 3,
		actions: "hop walk nod",
		tap: "wave",
		badge: "c.c./cccc",
		design: "Sideways cap",
		motion: "Traces a spiral with a bolt at its tip",
		gear: [
			[10, 6, "...kkkk/..kaaaak/.kaaaaaak/.kaaaaaakkk/kaaaaaaayyyk/.kkkkkkkkkk"],
			[5, 12, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.15)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.24 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "y" : ".y/yy/y",
				);
			}
		},
	}),
	character({
		name: "Poi",
		trait: "Poi spinning",
		personality: "Confident",
		signature: "Poi spinning spiral",
		colors: "ffa626 8b592a 89fff2",
		face: 10,
		actions: "proud wave catch",
		tap: "wave",
		badge: "c..c/cccc",
		design: "Flame poi",
		motion: "Traces a spiral with a flame at its tip",
		gear: [
			[11, 5, ".k.......k/kyk.....kok/koyk...koyk/.kywk.kwyk/..kwk.kwk/...kwkwk/....k.k"],
			[6, 6, ".k/kyk/.kyk/kyk/.kyk/kyk/.k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.22)), -beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.38 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "r" : ".r/oyo/.y",
				);
			}
		},
	}),
	character({
		name: "Caper",
		trait: "Acrobatics",
		personality: "Kind",
		signature: "Acrobatics leap",
		colors: "a4d744 5d723a 89fff2",
		face: 15,
		actions: "wave catch type",
		tap: "wave",
		badge: "cc.c/c.cc",
		design: "Somersault silhouette",
		motion: "Bounces alongside a bouncing ring",
		gear: [
			[11, 4, "..kk...kk/.kppk.kyyk/..kppkykk/...kkyyk/..kyyyypk/.kykookpk/kyk.kk.kpk/.k......k"],
			[4, 12, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, -beat);
			put(3 + Math.floor(f * 0.6), 11 - Math.round(10 * Math.abs(Math.sin(f * 0.16))), ".y/y.y/.y");
			put(3 + (f % 6), 13 - beat, "y..y", true);
		},
	}),
	character({
		name: "Fado",
		trait: "Flamenco",
		personality: "Inquisitive",
		signature: "Heel and fan",
		colors: "ef5050 832d40 c3ff92",
		face: 6,
		actions: "inspect look sit",
		tap: "wink",
		badge: "cc../ccc.",
		design: "Red fan ribs",
		motion: "Snaps a red fan open and stamps beside a rose",
		gear: [
			[11, 5, ".kkkkkkkk/krrrrrrrrk/.kroyyork/.krryrrk/..ktytk/...ktk/....k"],
			[5, 8, "..k/.kpk/kpypk/.kpk/.kgk/..k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(beat, 0);
			for (let i = 0; i <= pulse; i++) put(15 - i, 6 + i, "ry/rr", true);
			put(6, 9 + (f % 4), "pp/rg");
		},
	}),
	character({
		name: "Waltz",
		trait: "Ballroom dance",
		personality: "Sleepy",
		signature: "Ballroom dance glide",
		colors: "537be8 33438d fff27c",
		face: 8,
		actions: "nap stretch dance",
		tap: "shy",
		badge: ".ccc/..cc",
		design: "Black tie and collar",
		motion: "Glides under a floating note",
		gear: [
			[12, 5, ".kk...kk/ksskkkssk/ksbswsbsk/ksswwwssk/.kkwwwkk/...kwk/....k"],
			[5, 9, ".kkk/kaaak/kyyak/kyyyk/kaaak/.kkk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.18)), beat);
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".yy/.y/yy");
			put(8 + Math.floor(x / 2), 9 - beat, "yy..y", true);
		},
	}),
	character({
		name: "Illu",
		trait: "Stage illusion",
		personality: "Clever",
		signature: "Stage illusion rise",
		colors: "9974da 573f86 89fff2",
		face: 12,
		actions: "type debug wave",
		tap: "wink",
		badge: "ccc./c.c.",
		design: "Magician hat",
		motion: "Raises three rabbit shapes in staggered columns",
		gear: [
			[10, 5, "...kkkkkk/..kssssssk/..kssssssk/..kssssssk/.kkvvvvvvkk/kssssssssssk/.kkkkkkkkkk"],
			[5, 6, "..k/.kak/.kaak/kappk/kapak/kaddk/.kkk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), -beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 5) % 12), i === 1 ? "w.w/www" : "w/w");
		},
	}),
	character({
		name: "Dalang",
		trait: "Shadow puppetry",
		personality: "Tender",
		signature: "Dalang’s bird sweep",
		colors: "545976 343153 c3ff92",
		face: 11,
		actions: "love wave hop",
		tap: "love",
		badge: ".c.c/.ccc",
		design: "Ink screen crest with finger details",
		motion: "Sweeps a bird along the rim",
		gear: [
			[
				10,
				4,
				".kkkkkkkkkk/kbbbbbbbbbbk/kbmmmmmmmmbk/kbmuummmmmbk/kbmmmmmmmmbk/kbbbbbbbbbbk/.kkkbbbbkkk/....kkkk",
			],
			[5, 7, ".k.k/khkhk/kwhwk/kwwk/.kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.13)), Math.floor(pulse / 2));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "w.w/.w");
			put(12 + x, 11, "ww.w..w");
		},
	}),
];
