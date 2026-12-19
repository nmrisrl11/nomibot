import { character } from "../shared/character.js";
export const birds = [
	character({
		name: "Puffin",
		trait: "Atlantic puffin",
		personality: "Calm",
		signature: "Sand eel catch",
		colors: "545976 343153 89fff2",
		face: 10,
		actions: "look inspect catch",
		tap: "shy",
		badge: "c..c/occo",
		design: "Ink atlantic puffin crest with cheek details",
		motion: "Dives and surfaces with small fish dangling from its bill",
		gear: [
			[10, 5, "..kkk..kkk/.kwwwkkwwwk/kwwwwwwwwwwk/.kkyyyoookk/...kyooorrk/....krrrkk/.....kkk"],
			[4, 12, "..kk/.kwwk/kwppak/kwppak/.kwwk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(beat, Math.floor(pulse / 2));
			put(5, 10 + beat, "uummuummuummuummuummuu");
			for (let i = 0; i < 3; i++)
				put(14 + i * 3, f < 17 ? 11 + beat : 8 + Math.floor(pulse / 2), "u/b/b/u.u");
		},
	}),
	character({
		name: "Scarlet",
		trait: "Scarlet macaw",
		personality: "Confident",
		signature: "Rainbow wings",
		colors: "ef5050 832d40 89fff2",
		face: 10,
		actions: "proud wave catch",
		tap: "wave",
		badge: ".cc./ccco",
		design: "Red scarlet macaw crest with plume details",
		motion: "Spreads long red gold and blue flight feathers",
		gear: [
			[10, 5, "...kkkkkk/..krrryyykk/.kraraayyuuk/krrrwwwuummk/.kkwwkkkkkk/...kkkk/"],
			[3, 12, ".k/kak/kaak/.kaak/kwwaak/.kwwaak/..kwwak/..kdddk/...kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i <= pulse + 2; i++) put(9 - i, 9 - i, "rr/y/u/uu", true);
		},
	}),
	character({
		name: "Tuki",
		trait: "Toco toucan",
		personality: "Fearless",
		signature: "Toco toucan toss",
		colors: "fe893c 8b4a36 c3ff92",
		face: 15,
		actions: "shake hop type",
		tap: "excited",
		badge: "coco/ococ",
		design: "Orange toco toucan crest with cheek details",
		motion: "Tosses a fruit over the crest",
		gear: [
			[9, 6, "..kkkkkkkkkk/.kaaaaayyyyyk/kaaaayyyyyrrk/kaaaaddddrrrk/.kkkkkkkkkkk/"],
			[4, 12, "..kk/.kwwk/kwppak/kwppak/.kwwk/..kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), ".g/ror/.r");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "gg");
		},
	}),
	character({
		name: "Floss",
		trait: "Flamingo",
		personality: "Tranquil",
		signature: "One leg balance",
		colors: "ff8cae 8b4b70 f8faff",
		face: 9,
		actions: "sit look proud",
		tap: "love",
		badge: "ccc./..cc",
		design: "Pink flamingo crest with wing details",
		motion: "Balances over concentric ripples with one leg tucked up",
		gear: [
			[11, 4, "....kkkk/...kppppk/..kppwwppk/.kppkkwkk/.kpk..kkk/.kppkk/..kkppk/....kk"],
			[4, 6, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(beat, -Math.floor(pulse / 2));
			put(15, 9, "p.pp/p...p/p..p/p/p");
			put(15 - pulse, 14, "u".repeat(2 * pulse + 2));
		},
	}),
	character({
		name: "Bubo",
		trait: "Barn owl",
		personality: "Watchful",
		signature: "Barn owl scan",
		colors: "f3cd95 856d63 ffdca1",
		face: 0,
		actions: "look nod wink",
		tap: "shy",
		badge: "c..c/.cc.",
		design: "Cream barn owl crest with ear details",
		motion: "Sweeps a beam across a moon",
		gear: [
			[10, 5, "..kkk..kkk/.kwwwkkwwwk/kwwttwwttwwk/kwykywwykywk/.kwwwwwwwkk/..kkyykkk/....kk"],
			[5, 6, "..k/.kak/.kaak/kappk/kapak/kaddk/.kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.18)), -Math.floor(pulse / 2));
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "y/y/y/y/y/y/y/y");
			put(x - 2, 5 + beat, ".y/y/y/.y");
		},
	}),
	character({
		name: "Pavo",
		trait: "Peacock",
		personality: "Bouncy",
		signature: "Train display",
		colors: "34b9be 246278 89fff2",
		face: 10,
		actions: "dance wave catch",
		tap: "dance",
		badge: "cccc/c..c",
		design: "Teal peacock crest with fan details",
		motion: "Raises a fan of turquoise eyespots one feather at a time",
		gear: [
			[11, 6, "....k.k.k/...kgkgkgk/...kyykyyk/...kkuuuk/..kummmuk/...kkkkk"],
			[3, 7, ".k..k/kmkkmk/kugkguk/kgugugk/.kgugk/.kggk/..kgk/...k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 3 + pulse; i++) {
				const a = i * 0.49;
				put(14 + Math.round(12 * Math.cos(a)), 9 - Math.round(8 * Math.sin(a)), ".g/gyg/gug/.g");
			}
		},
	}),
	character({
		name: "Kiri",
		trait: "Kiwi bird",
		personality: "Inquisitive",
		signature: "Kiwi bird probe",
		colors: "af7752 624141 f8faff",
		face: 5,
		actions: "inspect look stretch",
		tap: "wink",
		badge: ".cc./c..c",
		design: "Cocoa kiwi bird crest with fuzzy details",
		motion: "Follows a worm from side to side",
		gear: [
			[10, 5, "..kkkkkk/.kaaaaaak/kaaattaaakk/.kkyyyyyyyyk/...kkkkkykk/........kyk/.........k"],
			[3, 5, "..kkk/.kbwwk/kwawwwk/kwwpwak/kwppwak/kwwwak/.kbbk/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(1 * Math.sin(f * 0.13)), Math.round(Math.sin(f * 0.38)));
			put(15 + Math.round(11 * Math.sin(f * 0.27)), 7 + beat, "p/.pp/..p");
			put(10, 10, "p".repeat(1 + pulse * 2));
		},
	}),
	character({
		name: "Waddle",
		trait: "Emperor penguin",
		personality: "Attentive",
		signature: "Belly slide",
		colors: "545976 343153 c3ff92",
		face: 3,
		actions: "inspect type nod",
		tap: "shy",
		badge: "cc../..cc",
		design: "Ink emperor penguin crest with fin details",
		motion: "Slides along an ice floe and throws up snow",
		gear: [
			[10, 5, "/...kkkkk/..kwwwwwk/.kwwyywwk/.kwoyyyowk/.kwwwwwwk/..kkkkkk"],
			[3, 13, "..k/.kak/kaak/kaaak/kaadak/.kaddak/..kkkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			const x = Math.round(f * 0.37);
			part(x - 7, beat);
			put(1, 12, "uwwwwwwuuwwwwwwuwwwwwwwwuuu");
			put(x, 9 - (f % 5), "w...m/.u..w");
		},
	}),
	character({
		name: "Pecky",
		trait: "Woodpecker",
		personality: "Valiant",
		signature: "Bark peck",
		colors: "ef5050 832d40 c3ff92",
		face: 12,
		actions: "proud shake wave",
		tap: "excited",
		badge: "c.c./.c.c",
		design: "Red woodpecker crest with crest details",
		motion: "Jabs its bill into a trunk and knocks loose bark",
		gear: [
			[9, 5, "...kkk/..krrrk/.krrwwwkkkkk/.kkwwwwyyyyyk/.kkwwwwttkkk/..kwwwwkk/...kkkk"],
			[4, 8, "...k/..kak/.kaak/kaak/kyaak/.kyaak/..kdak/...kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			const h = Math.round(3 * Math.abs(Math.sin(f * 0.25)));
			part(h, 0);
			put(24, 2, "tlt/tlt/ttl/ttt/tkt/tlt/tlt/tlt/ttt/tlt");
			put(21 - h, 8 + (f % 6), "t.l/.t");
		},
	}),
	character({
		name: "Humm",
		trait: "Hummingbird",
		personality: "Sleepy",
		signature: "Nectar sip",
		colors: "61dabe 3a7378 ffdca1",
		face: 13,
		actions: "nap stretch coffee",
		tap: "shy",
		badge: "ccc./.ccc",
		design: "Mint hummingbird crest with wing details",
		motion: "Hovers at a blossom with wings beating in a blur",
		gear: [
			[9, 6, "....kkkk/..kkggggkkkk/.kggmmyyyyyyk/kgggpppkkkkk/.kkpppk/...kkk"],
			[4, 11, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(pulse, beat);
			put(24, 5, ".ppp/ppypp/.ppp/..g/..gg/..g");
			put(8 + pulse, 3 + (f % 3), beat ? "m..m/.mm/..mm" : "...m/.mm/mm");
		},
	}),
	character({
		name: "Gullet",
		trait: "Pelican",
		personality: "Tender",
		signature: "Pouch scoop",
		colors: "dceaf4 797b93 89fff2",
		face: 13,
		actions: "love wave coffee",
		tap: "love",
		badge: ".c../ccc.",
		design: "Snow pelican crest with pouch details",
		motion: "Catches a silver fish in a stretching orange pouch",
		gear: [
			[10, 5, ".kkkkkkkk/kwwbbwwwwkk/kwwyyyyyyyyk/.kkoooooook/...koooook/....kyyyk/.....kkk"],
			[4, 6, ".kk/kyyk/koyok/kooook/.krrrk/.kddk/..kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(12, 9, "oooooooo/.oooooo/..yyyy");
			put(27 - Math.floor(f * 0.35), 10 - Math.round(6 * Math.sin(f * 0.095)), "..u/bbu/..u");
		},
	}),
	character({
		name: "Cresta",
		trait: "Cockatoo",
		personality: "Resolute",
		signature: "Cockatoo bob",
		colors: "f3cd95 856d63 fff27c",
		face: 10,
		actions: "walk proud catch",
		tap: "excited",
		badge: ".c.c/c.c.",
		design: "Cream cockatoo crest with tuft details",
		motion: "Bobs to the beat of paired feather marks",
		gear: [
			[10, 4, ".....kk.kk/....kyykyyk/...kyykyyk/..kyykyyk/.kwwwwwwk/kwwwwkkwwk/.kkwwkkkk/...kk"],
			[3, 7, ".k/kak/kaakk/kapaak/kawpak/kaaadak/.kdddk/..kkk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(2 + beat, 3 + (Math.floor(f / 4) % 5), ".hh/wh/w", true);
			put(9, 3 + beat, "h.h/h.h", true);
		},
	}),
	character({
		name: "Stilt",
		trait: "Secretary bird",
		personality: "Kind",
		signature: "Serpent stomp",
		colors: "9e9eaa 5a556e c3ff92",
		face: 0,
		actions: "wave catch wink",
		tap: "wave",
		badge: ".cc./.cc.",
		design: "Ash secretary bird crest with pin details",
		motion: "Stamps a long orange foot beside a wriggling snake",
		gear: [
			[10, 5, "/..k..k..k/...kkkkkk/...kbbbbbk/..kboyyobbk/.kbbbyyybbk/..kkkkkkkk"],
			[4, 11, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			const h = Math.round(Math.abs(Math.sin(f * 0.27)) * 5);
			put(20, 6 + h, "o/o/ooo");
			for (let i = 0; i < 9; i++) put(21 + i, 13 + Math.round(Math.sin(f * 0.4 + i)), "g/g");
		},
	}),
	character({
		name: "Heron",
		trait: "Grey heron",
		personality: "Venturesome",
		signature: "Shallow water strike",
		colors: "7792ac 464e6f c3ff92",
		face: 4,
		actions: "hop walk nod",
		tap: "wave",
		badge: "c.c./cccc",
		design: "Slate grey heron crest with plume details",
		motion: "Dips its long bill to lift a fish from the shallows",
		gear: [
			[
				9,
				4,
				"....kkkk/...kwwwwkkkk/..kwkkwyyyyyk/..kbbkkkkkkk/..kbbkk/...kbbbk/....kbbbk/.....kkk",
			],
			[3, 11, ".k/kak/kaak/.kaak/kwwaak/.kwwaak/..kwwak/..kdddk/...kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			const h = Math.floor(pulse / 2);
			part(1, h);
			put(18, 9 + h, "yy/.yy/..y");
			put(16 + pulse, Math.min(13, 6 + h + Math.floor((39 - f) / 3)), "umm.u/.uuu");
			put(18, 14, "uummuuumuu");
		},
	}),
	character({
		name: "Billie",
		trait: "Shoebill",
		personality: "Clever",
		signature: "Bill clap",
		colors: "95aec3 555d7a c3ff92",
		face: 3,
		actions: "type debug look",
		tap: "wink",
		badge: "c..c/cccc",
		design: "Steel shoebill crest with crest details",
		motion: "Closes its wide bill on a swaying reed",
		gear: [
			[10, 5, "..kkkkkkkk/.kaabbbbaak/..kttttttk/.ktlllllltk/.ktlkkkkltk/..kttttttk/...kkkkkk"],
			[4, 11, "...k/..kak/.kaak/kaak/kyaak/.kyaak/..kdak/...kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -beat);
			put(10, 8 + Math.floor(pulse / 2), "tttttttttttt/.llllllllll");
			put(17 + beat, 4 + (f % 4), "g/g/gg/g/g");
		},
	}),
	character({
		name: "Merle",
		trait: "Eurasian magpie",
		personality: "Speedy",
		signature: "Eurasian magpie stash",
		colors: "545976 343153 89fff2",
		face: 3,
		actions: "walk hop look",
		tap: "excited",
		badge: "cc.c/c.cc",
		design: "Ink eurasian magpie crest with tail details",
		motion: "Pulls two gem shapes together",
		gear: [
			[10, 6, ".....kkkk/.kkkkwwwwk/kssskwwwwkk/.kkswwwwkk/...kkwwkk/.....kk"],
			[5, 7, "...k/..kak/.kaak/kaaak/kawak/kawwk/kadk/.kdk/..k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -beat);
			put(2 + 2 * pulse, 6 + beat, ".y/yhy/.y", true);
			if (pulse > 2) put(12, 3 + (f % 3), "y.y.y.y");
		},
	}),
	character({
		name: "Dovie",
		trait: "Mourning dove",
		personality: "Affectionate",
		signature: "Mourning dove scatter",
		colors: "d889b8 774a75 c3ff92",
		face: 7,
		actions: "love dance proud",
		tap: "love",
		badge: "cc../ccc.",
		design: "Mauve mourning dove crest with wing details",
		motion: "Sends seed shapes over two splashing arcs",
		gear: [
			[10, 6, "....kkkk/..kkaaaak/.kaaallaak/kaaawwyyaak/.kkaaaayyk/...kkkkkk"],
			[4, 11, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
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
					i === 1 ? "y.y/.t" : "y",
					true,
				);
			}
		},
	}),
	character({
		name: "Plover",
		trait: "Shore plover",
		personality: "Impish",
		signature: "Shore plover sprint",
		colors: "e7ba72 7f6351 ffdca1",
		face: 0,
		actions: "dance hop inspect",
		tap: "dance",
		badge: ".ccc/..cc",
		design: "Sand shore plover crest with stripe details",
		motion: "Dashes through streaks of shell pixels",
		gear: [
			[10, 6, "..kkkkkk/.kaaaaaak/kwwwwwwwwk/.kkkkkkkkkk/kwwwwyyyyyyk/.kkkkkkkkkk"],
			[5, 9, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.14)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(22 - ((f * (i + 1) + 4 * i) % 22), 2 + i * 4 + beat, i ? "yy..y" : ".yy/ltl/.t");
		},
	}),
	character({
		name: "Frosty",
		trait: "Arctic tern",
		personality: "Precise",
		signature: "Ice floe glide",
		colors: "81d6ec 4b718f ffdca1",
		face: 5,
		actions: "debug nod stretch",
		tap: "wink",
		badge: "ccc./c.c.",
		design: "Ice arctic tern crest with fork details",
		motion: "Banks over drifting pack ice with forked tail feathers trailing",
		gear: [
			[10, 6, "/..kkkkkkkk/.kwwwwwrrrk/kwwwwwkkkk/.kkkwwwwk/....kkkk"],
			[4, 6, ".k..k/ktkktk/ktktk/ktktk/.kttk/..ktk/..ktk/..kaak/...kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(4 - pulse * 2, -beat);
			put(1 + Math.floor(f * 0.6), 11 + beat, ".wwww/wwwuuu/.umm");
			put(4 + 4 - pulse * 2, 6, "ww/..ww/ww");
		},
	}),
	character({
		name: "Blush",
		trait: "Roseate spoonbill",
		personality: "Nimble",
		signature: "Blush sweep",
		colors: "ff8cae 8b4b70 fff27c",
		face: 0,
		actions: "hop stretch wink",
		tap: "dance",
		badge: ".c.c/.ccc",
		design: "Pink roseate spoonbill crest with fan details",
		motion: "Sweeps a shrimp along the rim",
		gear: [
			[
				9,
				5,
				"..kkkkkk/.kppppppk/kpppwwppkkkk/.kkbbbbbbbbbk/...kkkkkkbbbk/.........kbk/..........k",
			],
			[3, 8, ".k..k/kmkkmk/kugkguk/kgugugk/.kgugk/.kggk/..kgk/...k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(1 * Math.sin(f * 0.18)), beat);
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, ".pp/p..p/.p");
			put(12 + x, 11, "pp.p..p");
		},
	}),
];
