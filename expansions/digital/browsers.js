import { character } from "../shared/character.js";
export const browsers = [
	character({
		name: "Chro",
		trait: "Google Chrome",
		personality: "Impish",
		signature: "Tab wheel",
		colors: "537be8 33438d 89fff2",
		face: 2,
		actions: "dance hop shake",
		tap: "dance",
		badge: "c..c/occo",
		design: "Browser wheel",
		motion: "Turns three colored sectors around a stationary blue center",
		gear: [
			[12, 4, "...kkkk/..krrrrk/.krrrrrrk/kggruuuyk/kggguuyyk/.kgggyyk/..kgyyk/...kkk"],
			[5, 12, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i < 12; i++) {
				const t = f * 0.11 + i * 0.524;
				put(
					15 + Math.round(5 * Math.cos(t)),
					7 + Math.round(5 * Math.sin(t)),
					["rr/rr", "gg/gg", "yy/yy"][Math.floor(i / 4)],
				);
			}
			put(14, 6, "uuu/uwu/uuu");
			put(21 + Math.floor(f / 7), 4 + beat, "w/ww/uuu");
		},
	}),
	character({
		name: "Foxen",
		trait: "Firefox",
		personality: "Nimble",
		signature: "Ember wrap",
		colors: "fe893c 8b4a36 ffdca1",
		face: 8,
		actions: "hop stretch dance",
		tap: "dance",
		badge: ".cc./ccco",
		design: "Orange tail crest with flame details",
		motion: "Wraps a flame colored tail around a blue globe",
		gear: [
			[11, 4, "......kk/..k..kwwk/.kakkawak/.kaakaaak/..kaaaak/.kaaaaak/..kaaaak/...kkkk"],
			[5, 12, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 5 + pulse * 2; i++) {
				const t = i * 0.42 + f * 0.12;
				put(
					15 + Math.round(6 * Math.cos(t)),
					7 + Math.round(5 * Math.sin(t)),
					i < 4 ? "rr/or" : "oo/yo",
				);
			}
		},
	}),
	character({
		name: "Edgy",
		trait: "Microsoft Edge",
		personality: "Attentive",
		signature: "Microsoft Edge sweep",
		colors: "34b9be 246278 c3ff92",
		face: 1,
		actions: "inspect type shake",
		tap: "shy",
		badge: "coco/ococ",
		design: "Breaking curl",
		motion: "Sweeps a drop along the rim",
		gear: [
			[12, 4, "....kkk/..kkuuuk/.kummmuuk/kumkkkuuk/kuuuuukk/kuukkkmgk/.kummmgk/..kkkkk"],
			[5, 13, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.13)), Math.floor(pulse / 2));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, ".u/mhm/.u");
			put(12 + x, 11, "uu.u..u");
		},
	}),
	character({
		name: "Safir",
		trait: "Safari",
		personality: "Bouncy",
		signature: "Compass lock",
		colors: "81d6ec 4b718f 89fff2",
		face: 1,
		actions: "dance wave inspect",
		tap: "dance",
		badge: "ccc./..cc",
		design: "Compass ticks",
		motion: "Swings a red and white needle into alignment",
		gear: [
			[
				11,
				3,
				"....kkk/..kkuuukk/.kuwuwuwuk/kuuuuruwuk/kuwuruuwuk/kuuwwuuuuk/.kuwuwuwuk/..kkuuukk/....kkk",
			],
			[4, 8, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			const t = Math.sin(f * 0.26) * (39 - f) * 0.08;
			for (let i = -5; i <= 5; i++)
				put(15 + Math.round(i * Math.sin(t)), 7 + Math.round(i * Math.cos(t)), i < 0 ? "rr" : "ww");
		},
	}),
	character({
		name: "Brawn",
		trait: "Brave browser",
		personality: "Tender",
		signature: "Brave browser glow",
		colors: "fe893c 8b4a36 89fff2",
		face: 8,
		actions: "love wave dance",
		tap: "love",
		badge: "c..c/.cc.",
		design: "Angular mane",
		motion: "Lights four shield shapes in sequence",
		gear: [
			[12, 4, ".kkkkkkk/kyyyyyyyk/kyoyoyoyk/kyykykyyk/.koyyyok/..koyok/...kyk/....k"],
			[4, 8, ".k.k/kokyk/koyyk/kryyok/.kyok/.kok/..k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "uuu/.u" : t < 23 ? "u..u/.u" : "u");
			}
		},
	}),
	character({
		name: "Opre",
		trait: "Opera browser",
		personality: "Confident",
		signature: "Opera browser open",
		colors: "ef5050 832d40 89fff2",
		face: 4,
		actions: "proud wave nod",
		tap: "wave",
		badge: "cccc/c..c",
		design: "Open red O",
		motion: "Fans out paired tab shapes",
		gear: [
			[11, 4, "...kkkk/..krrrrk/.krrkkrrk/krrk..krrk/krrk..krrk/.krrkkrrk/..krrrrk/...kkkk"],
			[4, 13, "..kk/.kyyk/kykkyk/kykkyk/.kyyk/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), -beat);
			for (let i = 0; i < 3; i++)
				put(11 - i * 3 - Math.floor(pulse / 2), 2 + i * 3 + beat, i === 1 ? "mm/mmm" : "m/m", true);
		},
	}),
	character({
		name: "Vivi",
		trait: "Vivaldi browser",
		personality: "Fearless",
		signature: "Tab fan",
		colors: "fb7460 893f48 f8faff",
		face: 6,
		actions: "shake hop sit",
		tap: "excited",
		badge: ".cc./c..c",
		design: "Coral triangle crest with button details",
		motion: "Tilts three open tabs outward from a common spine",
		gear: [
			[10, 5, ".....k/....kak/...kaaak/..kaayaak/.kaayyaaak/kaaaaaaaaak/.kkkkkkkkk"],
			[5, 9, "..k/.kak/kayak/.kak/.kbk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			for (let i = -1; i <= 1; i++)
				for (let j = 0; j < 7; j++)
					put(14 + i * (2 + Math.floor((pulse * j) / 4)), 11 - j, j === 6 ? "ppp" : "www");
		},
	}),
	character({
		name: "Torri",
		trait: "Tor Browser",
		personality: "Speedy",
		signature: "Onion circuit",
		colors: "9974da 573f86 c3ff92",
		face: 14,
		actions: "walk hop type",
		tap: "excited",
		badge: "cc../..cc",
		design: "Onion layers",
		motion: "Builds a route through three relays before delivering a packet",
		gear: [
			[12, 4, "....k/...kgk/..kgvk/.kvvwvk/kvvwvvvk/kvvwvvvk/.kvvvvk/..kkkk"],
			[4, 12, "..kk/.kyyk/kykkyk/kykkyk/.kyyk/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			for (let i = 0; i < 3; i++) put(6 + i * 8, i % 2 ? 3 : 9, "vv/vw");
			const x = Math.floor(f * 0.43);
			put(6 + x, 3 + Math.round(Math.abs(8 - x) * 0.75), "mg/gm");
		},
	}),
	character({
		name: "Ducki",
		trait: "DuckDuckGo browser",
		personality: "Calm",
		signature: "Ducki’s eye hide",
		colors: "ffa626 8b592a 89fff2",
		face: 0,
		actions: "look inspect wink",
		tap: "shy",
		badge: "c.c./.c.c",
		design: "Amber duck crest with shield details",
		motion: "Closes in from both sides with eye marks",
		gear: [
			[10, 4, "....kkk/...kyyyk/..kykyyyk/.kooyyyyk/.kkkyyyyyk/kykyyyyyyyk/.kyyyyyyyk/..kkkkkkk"],
			[5, 8, ".kkk/kyayk/kayak/kaaak/.kdk/..k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.29)), -beat);
			put(3 + pulse, 3 + beat, "www/yky", true);
			for (let i = 0; i < pulse; i++) put(4 + i * 2, 8 + beat, "ww/ww/ww", true);
		},
	}),
	character({
		name: "Arius",
		trait: "Arc browser",
		personality: "Watchful",
		signature: "Arc browser sweep",
		colors: "ff8cae 8b4b70 89fff2",
		face: 6,
		actions: "look nod sit",
		tap: "shy",
		badge: "ccc./.ccc",
		design: "Multicolor arch",
		motion: "Sweeps a light along the rim",
		gear: [
			[11, 5, "....kk/...krrk/..krkkpk/.krkkkkpk/kuyyyyypk/kukkkkkkvk/.k......k"],
			[5, 9, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.22)), -beat);
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, ".h/yhy/.h");
			put(12 + x, 11, "hh.h..h");
		},
	}),
	character({
		name: "Zenni",
		trait: "Zen browser",
		personality: "Affectionate",
		signature: "Zen browser wave",
		colors: "d889b8 774a75 89fff2",
		face: 14,
		actions: "love dance walk",
		tap: "love",
		badge: ".c../ccc.",
		design: "Nested bands",
		motion: "Sends a wave of dot shapes across the crest",
		gear: [
			[
				10,
				4,
				"....kkkk/..kkaaaakk/.kakkddkkak/kakdaaaadkak/kakak..kakak/kakak..kakak/.kak....kak/..k......k",
			],
			[5, 12, ".kk/kwwk/kwak/.kaak/..kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.3 + i * 0.8)), i % 3 ? "r/r" : "rr/rk");
		},
	}),
	character({
		name: "Lin",
		trait: "Lynx text browser",
		personality: "Precise",
		signature: "Text cursor",
		colors: "67bf52 3e6541 89fff2",
		face: 1,
		actions: "debug nod inspect",
		tap: "wink",
		badge: ".c.c/c.c.",
		design: "Grass terminal crest with ear details",
		motion: "Reveals one line of terminal text followed by a blinking cursor",
		gear: [
			[
				10,
				4,
				".kkkkkkkkkk/kaaaaaaaaaak/kakkkkkkkkak/kakwkkkkkkak/kakkwkkkkkak/kakwkwwwkkak/kaaaaaaaaaak/.kkkkkkkkkk",
			],
			[5, 7, "..k/.kak/.kaak/kappk/kapak/kaddk/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i <= f / 4; i++) put(5 + i * 2, 4, i % 2 ? "m/m" : "m/./m");
			put(6 + 2 * Math.floor(f / 4), 6, beat ? "ww" : "gg");
		},
	}),
	character({
		name: "Kon",
		trait: "Konqueror",
		personality: "Valiant",
		signature: "Konqueror spin",
		colors: "537be8 33438d 89fff2",
		face: 10,
		actions: "proud shake catch",
		tap: "excited",
		badge: ".cc./.cc.",
		design: "Blue gear crest with globe details",
		motion: "Traces a spiral with a globe at its tip",
		gear: [
			[
				10,
				4,
				"...k.kk.k/..kbkbbkbk/.kbbbbbbbbk/kbbbbaabbbbk/.kbbbaabbbk/.kbbbbbbbbk/..kbkbbkbk/...k.kk.k",
			],
			[4, 11, "..kk/.kuuk/kguugk/kugguk/.kuuk/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.24)), -beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.26 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "u" : ".u/ugu/.u",
				);
			}
		},
	}),
	character({
		name: "Palea",
		trait: "Pale Moon",
		personality: "Sleepy",
		signature: "Pale Moon drift",
		colors: "525ba8 33326d c3ff92",
		face: 7,
		actions: "nap stretch love",
		tap: "shy",
		badge: "c.c./cccc",
		design: "Cratered moon",
		motion: "Glides under a floating cloud",
		gear: [
			[12, 5, "...kkkk/..kwwwwk/.kwbwwwwk/kwwwwbbwk/kwbwwwwwk/.kwwwbwk/..kkkkk"],
			[4, 7, "...k/..kyk/.kyyyk/kyhyk/.kyk/..k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.25)), Math.floor(pulse / 2));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".ww/wwww");
			put(8 + Math.floor(x / 2), 9 - beat, "ww..w", true);
		},
	}),
	character({
		name: "Flo",
		trait: "Floorp",
		personality: "Resolute",
		signature: "Floorp bloom",
		colors: "b24d8b 642b5e f8faff",
		face: 9,
		actions: "walk proud catch",
		tap: "excited",
		badge: "c..c/cccc",
		design: "Plum flower crest with tile details",
		motion: "Bursts into a rotating ring of tab shapes",
		gear: [
			[11, 4, "....kk/..kkppkk/.kppppppk/kpppyypppk/.kppyyppk/..kkppkk/...kggk/....kk"],
			[5, 8, ".kk/kwwk/kwak/.kaak/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 5; i++) {
				const a = f * 0.07 + 1.257 * i;
				put(
					14 + Math.round((3 + 2 * pulse) * Math.cos(a)),
					6 + Math.round((1 + pulse) * Math.sin(a)),
					"mm/mmm",
				);
			}
		},
	}),
	character({
		name: "Falk",
		trait: "Falkon",
		personality: "Clever",
		signature: "Falkon glide",
		colors: "428de2 2b4c8a ffdca1",
		face: 10,
		actions: "type debug catch",
		tap: "wink",
		badge: "cc.c/c.cc",
		design: "Azure feather crest with peak details",
		motion: "Glides under a floating bird",
		gear: [
			[11, 8, ".....kkk/....kaaak/...kammk/....kkk"],
			[4, 13, "...k/..kwk/.kawak/kaaadk/.kkkk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.14)), -Math.floor(pulse / 2));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, "w.w/.w");
			put(8 + Math.floor(x / 2), 9 - beat, "ww..w", true);
		},
	}),
	character({
		name: "Lady",
		trait: "Ladybird browser",
		personality: "Inquisitive",
		signature: "Lady’s pane build",
		colors: "ef5050 832d40 f8faff",
		face: 10,
		actions: "inspect look catch",
		tap: "wink",
		badge: "cc../ccc.",
		design: "Red split wings",
		motion: "Stacks pane shapes in two rows",
		gear: [
			[12, 5, "...kkk/..kkkkk/.krrkrrk/krkrkrkrk/krrrkrrrk/.kkrkrkk/..kkkkk"],
			[5, 9, "..k/.kak/kayak/.kak/.kbk/..k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, "uu/uw");
		},
	}),
	character({
		name: "Netty",
		trait: "NetSurf",
		personality: "Tranquil",
		signature: "NetSurf hover",
		colors: "61dabe 3a7378 ffdca1",
		face: 2,
		actions: "sit look shake",
		tap: "love",
		badge: ".ccc/..cc",
		design: "Twin wave",
		motion: "Hovers under a circling star",
		gear: [
			[11, 6, "...kkk..k/..kuuukkuk/.kukkkuuk/kuukkmmmk/.kmmmkkkmk/..kkk...k"],
			[4, 9, "..kk/.kuuk/kguugk/kugguk/.kuuk/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.29)), -Math.floor(pulse / 2));
			put(
				13 + Math.round(10 * Math.sin(f * 0.16)),
				5 + Math.round(3 * Math.sin(f * 0.24)),
				".h/yhy/.h",
			);
			put(2, 9 - beat, "h..h/.h", true);
		},
	}),
	character({
		name: "Midori",
		trait: "Midori",
		personality: "Kind",
		signature: "Midori drift",
		colors: "67bf52 3e6541 ffdca1",
		face: 14,
		actions: "wave catch walk",
		tap: "wave",
		badge: "ccc./c.c.",
		design: "Tea leaf",
		motion: "Glides under a drifting dot",
		gear: [
			[12, 4, ".....kkk/...kkgggk/..kgggygk/.kgggyggk/kgggyggk/.kgyggk/.kgkkk/..k"],
			[4, 11, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), -Math.floor(pulse / 2));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, "rr/rk");
			put(8 + Math.floor(x / 2), 9 - beat, "rr..r", true);
		},
	}),
	character({
		name: "Water",
		trait: "Waterfox",
		personality: "Venturesome",
		signature: "Waterfox splash",
		colors: "525ba8 33326d fff27c",
		face: 7,
		actions: "hop walk love",
		tap: "wave",
		badge: ".c.c/.ccc",
		design: "Blue tail",
		motion: "Sends bubble shapes over two splashing arcs",
		gear: [
			[12, 5, ".....kkk/...kkuuuk/..kuummuk/.kuumkkmk/kuumkkuuk/.kuuuuuk/..kkkkk"],
			[5, 10, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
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
					i === 1 ? ".uu/uh.u/.uu" : "u",
					true,
				);
			}
		},
	}),
];
