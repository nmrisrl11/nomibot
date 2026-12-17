import type { Design } from "./index.js";

export const rune: Design = {
	name: "Rune",
	trait: "Visor knight",
	personality: "Protective",
	signature: "Rune seal",
	actions: "proud nod inspect",
	hello: "wave",
	tap: "wave",
	effect: ({ put, pulse, beat }) => {
		const depth = Math.min(6, pulse * 2);
		for (let i = 0; i < depth; i++) put(10, 16 + i, i % 2 ? "dddddddddddd" : "aaaaaaaaaaaa");
		if (depth === 6)
			put(
				13,
				16,
				beat ? "..hh../.h..h./h.hh.h/.h..h./..hh.." : "..yy../.y..y./y.yy.y/.y..y./..yy..",
			);
	},
	accent: "#98b6eb",
	shade: "#5266aa",
	eyes: "#ffe074",
	neutral: "c......c/ccc..ccc/.c....c./......../...cc...",
	badge: ".yy./y..y",
	gear: [
		[14, 3, "..kkkkkk/.kppppprk/kprrkkkrk/krrk...kk/kyyk/kkkk"],
		[7, 8, "......kkkkkk....../...kkkhhaaaakkk.../.kkhhaaaaaaaaaddkk/khhaaaaayyaaaaaaddk"],
		[6, 12, "kkkkkkkkkkkkkkkkkkkk/khhaaaaadyydaaaaaadk/kkkkkkkkkkkkkkkkkkkk"],
		[5, 15, ".kkk/kyak/kddk/.kak/.kak/.kkk"],
		[23, 15, "kkk./kayk/kddk/kak./kak./kkk."],
		[10, 22, "kaakakakakkd/.kddddddddk./..kkkkkkkk.."],
	],
};

export const hex: Design = {
	name: "Hex",
	trait: "Spell terminal",
	personality: "Theatrical",
	signature: "Arc split",
	actions: "dance type wave",
	hello: "send",
	tap: "dance",
	effect: ({ put, f, beat }) => {
		if (f < 11) put(26, 25 - f, ".c./chc/.c.");
		else
			for (let i = 0; i < 3; i++)
				put(
					26 - i * Math.min(6, 3 + Math.floor((f - 11) / 3)),
					Math.max(1, 10 - Math.floor((f - 11) / 2)) + i,
					beat ? ".c./c.c/.c." : ".y./yhy/.y.",
				);
	},
	accent: "#b797ff",
	shade: "#7350ac",
	eyes: "#70ffe3",
	neutral: ".c....c./ccc..ccc/.c....c./......../...cc...",
	badge: ".cc./c..c",
	gear: [
		[
			5,
			3,
			"............kkkkkk/..........kkhaaaadk/.........khaaddkkk/........khaaadk/.......khaaaaadk/......khaaaaaaadk/.....khaaaaayaaadk/....kdddddyyydddddk/...kyyyyyyyyyyyyyyyk/.kkhaaaaaaaaaaaaaaddkk/khaaaaaaaaaaaaaaaaaaddk/kkkkkkkkkkkkkkkkkkkkkkk",
		],
		[
			25,
			12,
			"..k../.kck./kchck/.kck./kkykk/.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kkk.",
		],
		[22, 26, ".kkkk/kwwbbk/.kkkk"],
	],
};

export const veil: Design = {
	name: "Veil",
	trait: "Haunted terminal",
	personality: "Bashful",
	signature: "Ghost signal",
	actions: "look shy nap",
	hello: "hide",
	tap: "shy",
	effect: ({ put, f, beat }) => {
		put(10, 16 + (f % 5), beat ? "s.s..bs..s.s" : "..bss..bss..");
		if (f > 7 && f < 33) put(12 + beat, 12, "cc...cc/cc...cc");
	},
	accent: "#85e4dc",
	shade: "#38748a",
	eyes: "#c7ff9c",
	neutral: "cc....cc/c......c/......../...cc.../..c..c..",
	badge: "c..c/kcck",
	gear: [
		[
			6,
			5,
			".......kkkkkk/.....kkhaaaadkk/...kkhaaaaaaaadkk/..khaaaaaaadaaaadk/.khaaaaadddddaaadk/khhaaddkkkkkkddaadk/kaaddkk......kkdddk/kadkk..........kkdk",
		],
		[
			4,
			11,
			".kkkk/khaad/kadkk/kadk/kadk/kadk/kadk/kadk/kadk/kaadk/kaaadk/kadaadk/kdkkadk/kk..kdk/....kk",
			true,
		],
		[10, 22, "kaadkkddkkad/.kddkaadkdk/..kkkddkkk/.....kk"],
	],
};

export const crown: Design = {
	name: "Crown",
	trait: "Clockwork monarch",
	personality: "Dignified",
	signature: "Jewel salute",
	actions: "proud wave nod",
	hello: "wave",
	tap: "wink",
	moving: 0,
	effect: ({ put, f, pulse, part }) => {
		const rise = Math.floor(pulse / 2);
		part(0, -rise);
		put(8 + 6 * Math.floor(f / 13), 5 - rise, ".y./yhy/.y.");
	},
	accent: "#ffc65c",
	shade: "#be6644",
	eyes: "#ff93be",
	neutral: "ccc..ccc/.c....c./.c....c./......../..cccc..",
	badge: "yppy/kyyk",
	gear: [
		[
			6,
			3,
			".........kk/k.......kppk.......k/kyk.....kyyk.....kyk/khykk..kyyyyk..kkyyk/khyyykkyaaaaykkyyydk/.khyyyyyyyyyyyyyydk/.kyyyypyyppyypyyydk/.kdddddddddddddddk/.kkkkkkkkkkkkkkkkkk",
		],
		[5, 14, ".kkk/kyyk/kppk/kyyk/.kk/.k/.k/kpk/.k", true],
		[9, 22, "kyyykyyykyyyyk/.kddkppkdddk/..kkkkkkkkk"],
	],
};

export const prism: Design = {
	name: "Prism",
	trait: "Crystal oracle",
	personality: "Enigmatic",
	signature: "Light split",
	actions: "look inspect stretch",
	hello: "send",
	tap: "love",
	moving: 0,
	effect: ({ part, put, f, pulse, beat }) => {
		if (beat) put(14, 1, ".kk./.ck./khck/khck/kcdk/.dk./.kk.");
		else part(0, 0);
		for (let i = 1; i <= pulse * 2; i++) {
			put(15 - i, 6 + Math.floor(i / 2), "c", true);
			put(15, 6 + i, "yy");
		}
		put(14 + (f % 3), 3, "h");
	},
	accent: "#ed92ec",
	shade: "#854ab4",
	eyes: "#95f5ff",
	neutral: "..c..c../.c....c./c......c/......../...cc...",
	badge: "kcck/kddk",
	gear: [
		[12, 1, "...kk/..khck/.khccdk/khcccddk/.kacddk/..kadk/...kk"],
		[2, 8, ".k/kck/khak/khaak/khaadk/.kaaddk/.khaadk/..kaadk/..kaddk/..kddk/...kk", true],
		[5, 17, "kkkk/khak/kadk/kddk/.kdk/..kk", true],
		[12, 10, "kkkyykkk/.kyccyk/..kyyk/...kk"],
	],
};

export const folio: Design = {
	name: "Folio",
	trait: "Spellbook keeper",
	personality: "Patient",
	signature: "Page turn",
	actions: "type inspect nod",
	hello: "hide",
	tap: "wink",
	moving: 1,
	effect: ({ part, put, pulse, beat }) => {
		part(-Math.min(3, pulse), 0);
		put(20 - pulse * 3, 21, "..y./.yyy/yyyy/.yyy/..y.");
		put(14 - pulse, 6, beat ? "hw/hw/hw/hw" : "wh/wh/wh/wh");
	},
	accent: "#d48062",
	shade: "#8c3d58",
	eyes: "#ffd984",
	neutral: "ccc..ccc/c......c/cc....cc/......../...cc...",
	badge: "ywky/yyky",
	gear: [
		[3, 5, ".kkkk/khwwkkk/kwbbwwkkk/khwwbbwwkkk/kwbbwwbbwwkkk/kwwwwwwwwwwbk/kkkkkkkkkkkkk", true],
		[3, 11, "kkkky/khadk/kyyyk/kaddk/kaddk/kaddk/kaddk/kaddk/kaddk/kyyyk/kaadk/kdddk/kkkkk", true],
		[21, 20, "kpppk/kprrk/kprrk/kprrk/kpkrk/kk.kk"],
	],
};
