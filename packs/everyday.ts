import type { Design } from "./index.js";

export const snap: Design = {
	name: "Snap",
	trait: "Pocket camera",
	personality: "Observant",
	signature: "Instant print",
	actions: "inspect look wink",
	hello: "wave",
	tap: "wink",
	effect: ({ put, f, pulse }) => {
		if (f < 14) put(23, 17, "ssss/kkkk/ssss");
		if (f > 7)
			put(
				9 - Math.min(pulse * 2, 8),
				8 - Math.floor(pulse / 2),
				"kkkkkk/kwwwwk/kwyawk/kwaawk/kwwwwk/kkkkkk",
			);
		if (f === 8 || f === 9) put(20, 4, "..h../.hhh./hhhhh/.hhh./..h..");
	},
	accent: "#64d4c7",
	shade: "#267e88",
	eyes: "#96ffec",
	neutral: ".cc..cc./c..c.cc./.cc..cc./......../...cc...",
	badge: "kcck/kcck",
	gear: [
		[8, 7, "..........kkkkkk/..kkkkkk..kwhhwk/.khaaaadk.kbbbbk/kkkkkkkkkkkkkkkk"],
		[5, 12, ".kkk/kbbk/ksbk/ksbk/ksbk/ksbk/ksbk/kssk/.kkk"],
		[
			21,
			14,
			"..kkkkk../.khhbbbk./khbsssbak/kbskccsdk/kbskcksdk/kbskkksdk/kabsssbdk/.kaddddk./..kkkkk..",
		],
		[9, 12, "pp.kkkkkkk"],
	],
};

export const slot: Design = {
	name: "Slot",
	trait: "Pocket console",
	personality: "Competitive",
	signature: "Ready set go",
	actions: "hop type dance",
	hello: "send",
	tap: "excited",
	moving: 0,
	effect: ({ part, put, f }) => {
		part(0, f < 16 ? -Math.round(4 * Math.sin((f * Math.PI) / 16)) : 0);
		if (f >= 14 && f < 35) {
			put(11, 16, "kkkkkkkkkk/kkkkkkkkkk/kkkkkkkkkk/kkkkkkkkkk/kkkkkkkkkk");
			put(
				14,
				16,
				["ccc/..c/ccc/..c/ccc", "ccc/..c/ccc/c../ccc", ".c./cc./.c./.c./ccc"][
					Math.floor((f - 14) / 7)
				],
			);
		}
	},
	accent: "#ff927a",
	shade: "#bf4758",
	eyes: "#ffe68d",
	neutral: ".c...cc./ccc..cc./.c....../......../...cc...",
	badge: "ak.c/aa.c",
	gear: [
		[
			10,
			5,
			".kkkkkkkkkk./khhhhhhhhhhk/kwddddddddwk/kwdyyyyyydwk/kwddddddddwk/kbbbbbbbbbbk/kkkkkkkkkkkk",
		],
		[5, 12, "kkk/kak/kak/kak/kak/kak/kak/kak/kak/kdk/kkk"],
		[24, 12, "kkk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kkk"],
		[6, 21, "kaakaaaaaaaaaaaaaadk/kakkkaassssaaaakaadk/kdakdddddddddkdddddk/.kkkkkkkkkkkkkkkkkk."],
	],
};

export const crema: Design = {
	name: "Crema",
	trait: "Espresso machine",
	personality: "Hospitable",
	signature: "Foam heart",
	actions: "coffee wave love",
	hello: "send",
	tap: "love",
	effect: ({ put, f, beat }) => {
		put(12 + beat, 1, beat ? "w./.w/w." : ".w/w./.w");
		if (f > 9 && f < 35) put(15, 1, "p.p/ppp/.p.");
	},
	accent: "#cf8664",
	shade: "#814553",
	eyes: "#ffdf99",
	neutral: "cc....cc/cc....cc/......../.c....c./..cccc..",
	badge: "wwww/kwwk",
	gear: [
		[
			9,
			4,
			".kkkkkkkkkk/khwwwwwwwwkkk/kwdddddddwk.wk/.kwwwwwwbkkk/..kbbbbbk/.kkkkkkkkkk/khhhhhhhhhhk",
		],
		[5, 12, "kkkk/kwbk/kssk/kyyk/kkkk"],
		[24, 13, "kkkkk/kbbbk/kkksk/...kbk/...kbk/...ksk/...ksk/...ksk/...kbk/...kkk"],
		[3, 20, "kkkkkkkk/kssssssk/kkkkkkkk"],
		[10, 22, "kbbbbbbbbbbk/.kskskskskk/..kkkkkkkk"],
	],
};

export const toast: Design = {
	name: "Toast",
	trait: "Twin-slot toaster",
	personality: "Sunny",
	signature: "Double pop",
	actions: "hop stretch wave",
	hello: "wave",
	tap: "excited",
	moving: 0,
	effect: ({ part, put, f }) => {
		const lift = Math.min(3, Math.floor(Math.min(f, 39 - f) / 3));
		part(0, -lift);
		if (lift > 1) put(9, 6 - lift, "k..k/.kk.", true);
	},
	accent: "#ffae68",
	shade: "#d65b45",
	eyes: "#fff3b0",
	neutral: ".c....c./c.c..c.c/......../c......c/.cccccc.",
	badge: "kyyk/yyyy",
	gear: [
		[7, 4, ".kkkkkk/kyaaaayk/kawwwwak/.kawwak/.kawwak/.kawwak/kkkkkkkk", true],
		[6, 10, "kkkkkkkkkkkkkkkkkkkk/khbbbbbbbbbbbbbbbbwk/kkkkkkkkkkkkkkkkkkkk"],
		[24, 14, "kkk/kbk/kbk/kbkkkk/kbaadk/kbkkkk/kbk/kkk"],
		[7, 21, "kwppkwyyyyyyyyywbk"],
	],
};

export const dial: Design = {
	name: "Dial",
	trait: "Portable radio",
	personality: "Nostalgic",
	signature: "Tune in",
	actions: "dance look nod",
	hello: "wave",
	tap: "dance",
	effect: ({ put, f, pulse }) => {
		put(11, 12, "yyyyyyyyyy");
		put(11 + pulse * 2, 11, "p/p/p");
		if (f > 10) put(24, 9 - Math.floor(f / 5), "..ccc/..c.c/..c../ccc../ccc..");
	},
	accent: "#f1798e",
	shade: "#9e3e62",
	eyes: "#92f3ec",
	neutral: "cc.....c/cc....cc/cc.....c/......../..cccc..",
	badge: "caca/kcck",
	gear: [
		[4, 1, "kk/kbk/.kbk/..kbk/...kbk/....kbk/.....kbk/......kbk/.......kbk/........kk"],
		[15, 6, ".kkkkkkkkk/khbbbbbbbwk/kbk.....kbk/kbk.....kbk/kkk.....kkk"],
		[4, 13, "kkkkk/kbabk/ksssk/kaadk/ksssk/kaadk/ksssk/kbbbk/kkkkk", true],
		[10, 12, "kyyyyypyyyyk/kkkkkkkkkkkk"],
		[10, 22, "kyyksssskyyk"],
	],
};

export const spool: Design = {
	name: "Spool",
	trait: "Cassette deck",
	personality: "Sentimental",
	signature: "Rewind",
	actions: "dance nap yawn",
	hello: "hide",
	tap: "dance",
	effect: ({ put, f, pulse }) => {
		put(
			9,
			5,
			["h../.h./..h", ".h./.h./.h.", "..h/.h./h..", ".../hhh/..."][Math.floor(f / 2) % 4],
			true,
		);
		for (let i = 0; i < 9; i++)
			put(11 + i, 8 + Math.round(Math.sin((i * Math.PI) / 8) * pulse), "y");
	},
	accent: "#a3abff",
	shade: "#5655a3",
	eyes: "#ffbb75",
	neutral: ".c....c./c.c..c.c/.c....c./......../..cccc..",
	badge: "ckkc/acca",
	gear: [
		[6, 3, "..kkkkk/.khwwwbk/khakkwabk/kwkcykawk/kwbykkadk/.kawwbdk/..kdddk/..kkkkk", true],
		[8, 10, "kbyyyyyyyyyyyybk/kssskssssssksssk"],
		[5, 12, "kkk/kbk/kdk/kdk/kbk/kkk", true],
		[9, 21, ".kkkkkkkkkkkk/kwwksssssskwbk/kbbkkyyyykkbbk/.kkkkkkkkkkkk"],
	],
};
