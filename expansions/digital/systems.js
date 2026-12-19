import { character } from "../shared/character.js";
export const systems = [
	character({
		name: "Tux",
		trait: "Linux",
		personality: "Inventive",
		signature: "Kernel build",
		colors: "545976 343153 89fff2",
		face: 7,
		actions: "type debug inspect",
		tap: "wink",
		badge: "y..y/oyyo",
		design: "Ink penguin crest with terminal details",
		motion: "Types a command and fills a build progress bar",
		gear: [
			[11, 4, "...kkkk/..kssssk/.kswwwwsk/kskwyywksk/ksswwwwssk/kswwwwwwsk/kyykkkkyyk/.kk....kk"],
			[5, 13, ".kkk/kbbbk/kbmk/kbkmk/kbbbk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(4, 3, "m/.m/m");
			put(7, 5, "m".repeat(1 + Math.floor(f / 5)));
			put(8, 11, "g".repeat(1 + Math.floor(f * 0.4)));
		},
	}),
	character({
		name: "Winny",
		trait: "Windows",
		personality: "Proud",
		signature: "Window snap",
		colors: "537be8 33438d c3ff92",
		face: 7,
		actions: "proud wave stretch",
		tap: "wave",
		badge: ".yy./yyyo",
		design: "Blue window crest with tile details",
		motion: "Resizes two panes against a central divider",
		gear: [
			[10, 5, ".kkkk.kkkk/kaaaakaaaak/kaaaakaaaak/.kkkk.kkkk/kaaaakaaaak/kaaaakaaaak/.kkkk.kkkk"],
			[5, 9, ".kk/kwwk/kwak/.kaak/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i < 5; i++) {
				put(7, 5 + i, "u".repeat(5 + 2 * pulse));
				put(13 + 2 * pulse, 5 + i, "m".repeat(12 - 2 * pulse));
			}
			put(11 + 2 * pulse, 8 + beat, "w/ww/www");
		},
	}),
	character({
		name: "Orchard",
		trait: "macOS",
		personality: "Careful",
		signature: "Dock magnification",
		colors: "b5c6cc 65697f fff27c",
		face: 11,
		actions: "inspect type look",
		tap: "shy",
		badge: "yoyo/oyoy",
		design: "Silver apple crest with dock details",
		motion: "Enlarges the dock icon nearest a moving pointer",
		gear: [
			[
				10,
				4,
				".....kk/..kkkggkkk/.kaaakkaaak/kahaaaaaaak/kaaaaaaaaak/kaaaakaaaak/.kaaakaaak/..kkk.kkk",
			],
			[5, 13, ".kkk/kabuk/kbbbk/kmmmk/.kkk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			for (let i = 0; i < 5; i++)
				put(6 + i * 4, 11, i === Math.floor(f / 8) ? "ppp/pwp/ppp" : "uu/uu");
			put(6 + Math.floor(f * 0.5), 8, "w/ww");
		},
	}),
	character({
		name: "Droid",
		trait: "Android OS",
		personality: "Agile",
		signature: "Android OS bob",
		colors: "a4d744 5d723a c3ff92",
		face: 12,
		actions: "hop stretch catch",
		tap: "dance",
		badge: "yyy./..yy",
		design: "Twin antennae",
		motion: "Bobs to the beat of paired bot marks",
		gear: [
			[11, 5, "..k.....k/.kgkkkkkgk/..kgggggk/.kgggggggk/kggwgggwggk/kgggggggggk/.kkkkkkkkk"],
			[3, 6, ".k/kyk/kttk/.ktk/..ktk/...ktk/....ktk/.....k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(2 + beat, 3 + (Math.floor(f / 7) % 5), "mmm/mkm", true);
			put(9, 3 + beat, "m.m/m.m", true);
		},
	}),
	character({
		name: "Orbi",
		trait: "iOS",
		personality: "Patient",
		signature: "Home screen swipe",
		colors: "7263d2 433682 89fff2",
		face: 10,
		actions: "look inspect sit",
		tap: "shy",
		badge: "y..y/.yy.",
		design: "App dock",
		motion: "Slides a row of app tiles across the screen above the dock",
		gear: [
			[11, 5, ".kk.kk.kk/krrkuukggk/krrkuukggk/kyykppkmmk/kyykppkmmk/kwwwwwwwwk/.kkkkkkkk"],
			[5, 13, ".kkk/kabuk/kbbbk/kmmmk/.kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++)
				put(6 + ((i * 5 + Math.floor(f / 2)) % 20), 5, ["pp/pp", "uu/uu", "gg/gg", "yy/yy"][i]);
			put(12, 12, "wwwwwwww");
		},
	}),
	character({
		name: "Debra",
		trait: "Debian",
		personality: "Sprightly",
		signature: "Debian roll",
		colors: "e65176 7e2d53 c3ff92",
		face: 0,
		actions: "dance wave hop",
		tap: "dance",
		badge: "yyyy/y..y",
		design: "Pink spiral",
		motion: "Spins three thread shapes around the crest",
		gear: [
			[12, 3, "...kkkk/..kppppk/.kpkkkppk/kpkkppkpk/kpkpkkkpk/kpkkpppk/.kpkkkk/..kppk/...kk"],
			[4, 12, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const a = f * 0.31 + i * 2.09;
				put(14 + Math.round(10 * Math.sin(a)), 6 + Math.round(5 * Math.cos(a)), "v.w/.v/w.v");
			}
		},
	}),
	character({
		name: "Ubbi",
		trait: "Ubuntu",
		personality: "Playful",
		signature: "Circle of friends",
		colors: "fe893c 8b4a36 89fff2",
		face: 4,
		actions: "dance hop wink",
		tap: "dance",
		badge: ".yy./y..y",
		design: "Orange circle crest with bead details",
		motion: "Three linked figures revolve around a shared center",
		gear: [
			[
				11,
				3,
				"....kkk/..kkrrrk/.krrrrryk/krrruuuyyk/kgguuuuuyk/kggguuuyyk/.kgggyyyk/..kggggk/...kkkk",
			],
			[5, 12, "..k/.kyk/kayak/.kyk/.kak/..k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, 0);
			for (let i = 0; i < 3; i++) {
				const t = f * 0.16 + i * 2.094;
				put(
					14 + Math.round((5 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					".w/ooo/.o",
				);
			}
		},
	}),
	character({
		name: "Fed",
		trait: "Fedora",
		personality: "Daring",
		signature: "Fedora flow",
		colors: "428de2 2b4c8a 89fff2",
		face: 5,
		actions: "shake hop proud",
		tap: "excited",
		badge: "yy../..yy",
		design: "Blue loop",
		motion: "Winds a line through a wave",
		gear: [
			[12, 4, "...kkkkk/..kuuuuuk/.kuwuuuuk/.kuwwwuuk/.kkuwkkk/kuuuwk/.kuuk/..kk"],
			[5, 11, "..kk/.kaak/kakak/kaaak/.kdk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.23)), -beat);
			for (let i = 0; i < 10; i++)
				put(4 + 2 * i, 6 + Math.round(4 * Math.sin(f * 0.31 + i * 0.5)), i === 9 ? "mmm" : "mm");
		},
	}),
	character({
		name: "Archie",
		trait: "Arch Linux",
		personality: "Determined",
		signature: "Summit install",
		colors: "81d6ec 4b718f c3ff92",
		face: 2,
		actions: "walk proud nod",
		tap: "excited",
		badge: "y.y./.y.y",
		design: "Ice peak crest with stripe details",
		motion: "Builds a mountain from the base upward then plants a flag",
		gear: [
			[10, 5, ".....k/....kak/...kaaak/..kaakaak/.kaak.kaak/kaaak.kaaak/.kkk...kkk"],
			[5, 6, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, 0);
			for (let i = 0; i < Math.min(7, 1 + Math.floor(f / 4)); i++)
				put(9 + i, 11 - i, "u".repeat(14 - i * 2));
			put(15, 9 - pulse, "www/w/w");
		},
	}),
	character({
		name: "Minty",
		trait: "Linux Mint",
		personality: "Gentle",
		signature: "Linux Mint shine",
		colors: "61dabe 3a7378 f8faff",
		face: 7,
		actions: "love wave nod",
		tap: "love",
		badge: "yyy./.yyy",
		design: "Mint leaf crest with arch details",
		motion: "Lights four letter shapes in sequence",
		gear: [
			[11, 3, ".......k/.....kkgk/...kkggggk/..kgggyggk/.kgggyggk/kgggyggk/.kkygkk/.ktkk/..k"],
			[5, 6, "..kk/.kaak/kaak/kak/kak/.k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "www/wrw" : t < 23 ? "w..w/.w" : "w");
			}
		},
	}),
	character({
		name: "Susa",
		trait: "openSUSE",
		personality: "Swift",
		signature: "openSUSE coil",
		colors: "36b68c 25615e ffdca1",
		face: 0,
		actions: "walk hop wink",
		tap: "excited",
		badge: ".y../yyy.",
		design: "Jade lizard crest with curl details",
		motion: "Traces a spiral with an eye at its tip",
		gear: [
			[
				9,
				5,
				"..kk...kk/.kggkkkggkk/kgyggggggggk/.kggkkkggkkgk/..kkggkkkkgk/....kkggggk/......kkkk",
			],
			[4, 6, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.24)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.22 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "w" : "www/yky",
				);
			}
		},
	}),
	character({
		name: "Devi",
		trait: "FreeBSD",
		personality: "Bold",
		signature: "FreeBSD leap",
		colors: "ef5050 832d40 ffdca1",
		face: 4,
		actions: "proud shake walk",
		tap: "excited",
		badge: ".y.y/y.y.",
		design: "Horned sphere",
		motion: "Bounces alongside a hopping flame",
		gear: [
			[12, 4, ".k.....k/krk...krk/.krkkkrk/.krrprrk/krrrprrrk/krrrrrrrk/.krrrrrk/..kkkkk"],
			[4, 10, ".k..k/kakkak/kakkak/kaaaak/.kaak/.kaak/..kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(3 + Math.floor(f * 0.6), 11 - Math.round(10 * Math.abs(Math.sin(f * 0.16))), ".r/oyo/.y");
			put(3 + (f % 6), 13 - beat, "r..r", true);
		},
	}),
	character({
		name: "Guardy",
		trait: "OpenBSD",
		personality: "Observant",
		signature: "OpenBSD puff",
		colors: "ffa626 8b592a fff27c",
		face: 4,
		actions: "look nod inspect",
		tap: "shy",
		badge: ".yy./.yy.",
		design: "Spiny fish",
		motion: "Puffs out two warning shapes",
		gear: [
			[11, 5, "..k.k.k/.kykykyk/kyyoyyoyk/.kykwyyyok/kyyoyyoyk/.kykykyk/..k.k.k"],
			[5, 7, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(11 - pulse * 2, 11 - pulse + beat, "y/y/./y", true);
			put(6 - pulse, 7 - pulse - beat, "y.y/.y", true);
		},
	}),
	character({
		name: "Nixie",
		trait: "NixOS",
		personality: "Methodical",
		signature: "NixOS build",
		colors: "537be8 33438d f8faff",
		face: 9,
		actions: "debug nod type",
		tap: "wink",
		badge: "y.y./yyyy",
		design: "Blue snow crest with arms details",
		motion: "Stacks hex shapes in two rows",
		gear: [
			[
				10,
				4,
				"..k..k..k/.kmkkmkkmk/..kmmmmmk/.kkmmmmmkk/kmmmmhmmmmk/.kkmmmmmkk/.kmkkmkkmk/..k..k..k",
			],
			[4, 13, ".kk/kbbk/.ksk/.kbbk/..kbbk/...kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, ".y/y.y/.y");
		},
	}),
	character({
		name: "Haiku",
		trait: "Haiku OS",
		personality: "Dreamy",
		signature: "Haiku OS drift",
		colors: "91a85b 535a45 c3ff92",
		face: 10,
		actions: "nap stretch yawn",
		tap: "shy",
		badge: "y..y/yyyy",
		design: "Olive leaves crest with book details",
		motion: "Glides under a drifting leaf",
		gear: [
			[11, 4, ".k......k/kgk...kkgk/kggkkkgggk/.kggggggk/..kgtggk/...ktkk/...ktk/....k"],
			[5, 13, ".kkk/ktwwk/ktwbk/ktwbk/ktwwk/.kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.18)), Math.floor(pulse / 2));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".gg/gyg/gg");
			put(8 + Math.floor(x / 2), 9 - beat, "gg..g", true);
		},
	}),
	character({
		name: "Belly",
		trait: "Plan 9",
		personality: "Adventurous",
		signature: "Plan 9 hop",
		colors: "f3cd95 856d63 f8faff",
		face: 6,
		actions: "hop walk look",
		tap: "wave",
		badge: "yy.y/y.yy",
		design: "Cream rabbit crest with ear details",
		motion: "Bounces alongside a bouncing star",
		gear: [
			[11, 4, "...k...k/..kwk.kwk/..kwpkpwk/..kwwkwwk/.kwwwwwwwk/.kwkwpwkwk/..kwwwwwk/...kkkkk"],
			[5, 12, "..k/.kak/.kaak/kappk/kapak/kaddk/.kkk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			put(3 + Math.floor(f * 0.6), 11 - Math.round(10 * Math.abs(Math.sin(f * 0.16))), ".h/yhy/.h");
			put(3 + (f % 6), 13 - beat, "h..h", true);
		},
	}),
	character({
		name: "Chromie",
		trait: "ChromeOS",
		personality: "Helpful",
		signature: "ChromeOS spin",
		colors: "34b9be 246278 ffdca1",
		face: 7,
		actions: "wave catch nod",
		tap: "wave",
		badge: "yy../yyy.",
		design: "Laptop with a Chrome ring",
		motion: "Traces a spiral with a cloud at its tip",
		gear: [
			[
				9,
				3,
				".kkkkkkkkkkkk/.kddddrrddddk/.kdddrrrrdddk/.kddgwuuwyddk/.kddgwuuwyddk/.kdddggyydddk/.kddddggddddk/kkkkkkkkkkkkkk/kbbbbwwwwbbbbk/.kkkkkkkkkkkk",
			],
			[5, 13, ".kk/kwwk/kwak/.kaak/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.17)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.35 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "w" : ".ww/wwww",
				);
			}
		},
	}),
	character({
		name: "Zori",
		trait: "Zorin OS",
		personality: "Curious",
		signature: "Zorin OS slide",
		colors: "525ba8 33326d fff27c",
		face: 12,
		actions: "inspect look nod",
		tap: "wink",
		badge: ".yyy/..yy",
		design: "Angular Z",
		motion: "Sweeps a line along the rim",
		gear: [
			[12, 6, "....kkkk/...kuuuuk/..kukkuk/.kukkukk/kukkuuuuk/.k..kkkk"],
			[5, 7, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.24)), beat);
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "mmm");
			put(12 + x, 11, "mm.m..m");
		},
	}),
	character({
		name: "Berri",
		trait: "Raspberry Pi OS",
		personality: "Warm",
		signature: "Berri’s pin pulse",
		colors: "e65176 7e2d53 fff27c",
		face: 6,
		actions: "love dance wave",
		tap: "love",
		badge: "yyy./y.y.",
		design: "Berry pixels",
		motion: "Sends a wave of pin shapes across the crest",
		gear: [
			[12, 4, "...kk.kk/..kggkggk/.kgggggk/.kppprppk/kprpprprk/.kprrppk/..kpppk/...kkk"],
			[5, 9, "..k/.kgk/kgggk/.kgk/kgk/.k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.3 + i * 0.8)), i % 3 ? "r/r" : "r/rw/r");
		},
	}),
	character({
		name: "Sola",
		trait: "Solaris",
		personality: "Serene",
		signature: "Solaris rise",
		colors: "fe893c 8b4a36 f8faff",
		face: 1,
		actions: "sit look love",
		tap: "love",
		badge: ".y.y/.yyy",
		design: "Sun over water",
		motion: "Raises three beam shapes in staggered columns",
		gear: [
			[12, 5, "..k...k/.kykkkyk/..kkyyyk/.kyyooyyk/koooooook/kuuuuuuuk/.kkkkkkk"],
			[5, 10, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 8) % 12), i === 1 ? "yh/y" : "y/y");
		},
	}),
];
