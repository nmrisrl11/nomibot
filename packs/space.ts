import type { Design } from "./index.js";

export const scout: Design = {
	name: "Scout",
	trait: "Survey rover",
	personality: "Meticulous",
	signature: "Letter scan",
	actions: "walk inspect look",
	hello: "wave",
	tap: "excited",
	moving: 0,
	effect: ({ put, part, pulse, beat }) => {
		part(-pulse * 2, 0);
		for (let i = 0; i < 6; i++) put(13 - pulse * 2 - i, 5 + i, "c");
		put(6 - pulse, 12 + beat, "cc/c");
	},
	accent: "#ffbf54",
	shade: "#be652d",
	eyes: "#82f7ec",
	neutral: "cc....cc/cc....cc/cc....cc/......../..cccc..",
	badge: "c..c/.cc.",
	gear: [
		[
			15,
			2,
			".kkkkkkkkkk./kwhhhhhhhhwk/kwkcckkcckbk/kbkckkkckkbk/.kkkkkkkkkk./....ksk...../....kbk...../....ksk...../....kbk.....",
		],
		[6, 11, ".kkkkkkkkkkkkkkkkkk./khwwwwwwwwwwwwwwwwbk/kkkkkkkkkkkkkkkkkkkk"],
		[4, 16, "kkk/kak/kak/kdk/kkk", true],
		[
			5,
			28,
			".kkkkk........kkkkk./ksbsbsk......ksbsbsk/kbskbbk......kbskbbk/ksbsbsk......ksbsbsk/.kkkkk........kkkkk.",
		],
	],
};

export const relay: Design = {
	name: "Relay",
	trait: "Solar satellite",
	personality: "Sociable",
	signature: "Solar ping",
	actions: "wave dance look",
	hello: "send",
	tap: "wave",
	moving: 1,
	effect: ({ put, part, f }) => {
		const fold = Math.max(0, 5 - Math.abs(10 - f));
		if (fold) {
			for (let i = 0; i < 13; i++)
				put(fold, 13 + i, (i % 4 ? "addddd" : "kkkkkk").slice(fold), true);
		} else part(0, 0);
		if (f >= 15 && f < 35) put(6 - Math.floor(((f - 15) % 10) / 2), 4, ".c/c./.c", true);
	},
	accent: "#77bfff",
	shade: "#395aca",
	eyes: "#fff18e",
	neutral: ".c....c./c.c..c.c/.c....c./......../...cc...",
	badge: "y..y/yyyy",
	gear: [
		[8, 3, "k......kk/kwk...kyk/kwwk.ksk./.kbwksk../..kbbbk../...kkkkk./.....ksk./.....ksk."],
		[
			0,
			13,
			"kkkkkk/kahkak/kddkdk/kddkdk/kkkkkk/kadkak/kddkdk/kddkdk/kkkkkk/kadkak/kddkdk/kddkdk/kkkkkk",
			true,
		],
		[5, 18, "kkk/kyk/kkk", true],
	],
};

export const hatch: Design = {
	name: "Hatch",
	trait: "Pressure suit",
	personality: "Cautious",
	signature: "Tether catch",
	actions: "look catch shy",
	hello: "hide",
	tap: "shy",
	moving: 3,
	effect: ({ put, part, f, pulse }) => {
		part(0, -pulse);
		for (let i = 0; i < pulse * 3; i++) put(29, 23 - pulse - i, "y");
		put(27, f < 18 ? 2 + Math.floor(f / 4) : 17 - pulse * 3, ".bb./bkkb/.bb.");
	},
	accent: "#e5ecfc",
	shade: "#7a90b9",
	eyes: "#ffb464",
	neutral: "cc....cc/c......c/cc....cc/...cc.../...cc...",
	badge: "pwwp/pppp",
	gear: [
		[
			5,
			5,
			".......kkkkkkkk/.....kkhhhhhhhwkk/....khwwwwwwwwwwbk/...khwwbbbbbbbbwwbk/..khwbbyyyyyyyybbwbk/.khwbyykkkkkkkkyybwbk/.kwbykk........kkybwk/kwbyk............kybwk",
		],
		[4, 12, ".kkkk/kwhbk/kwbk/kpbk/kpbk/kpbk/kwbk/kwbk/.kwbk/..kbk/..kkk", true],
		[7, 22, ".kwwbbbbbbbbbbwwk/..khwwwwwwwwwwbk/...kbbbbbbbbbbk/....kkkkkkkkkk"],
		[
			22,
			20,
			"....kkkk/...kyyyyk/...kyk.kyk/...kyk.kyk/...kyk.kyk/....k..kyk/.......kyk/kkkk..kyk/kyyykkyk/.kkyyyk/...kkk",
		],
	],
};

export const flare: Design = {
	name: "Flare",
	trait: "Booster pod",
	personality: "Daring",
	signature: "Twin ignition",
	actions: "hop walk stretch",
	hello: "wave",
	tap: "excited",
	lift: (f) => Math.max(0, Math.round(2 * Math.sin(((f - 5) * Math.PI) / 29))),
	effect: ({ put, beat, pulse }) => {
		put(beat ? 3 : 26, 27, "yyy/.p./.y.");
		if (pulse > 1) put(3, 28, ".h./.y./.p.", true);
	},
	accent: "#ff755c",
	shade: "#b73959",
	eyes: "#ffe595",
	neutral: "c......c/.c....c./..c..c../......../..cccc..",
	badge: "kcck/cyyc",
	gear: [
		[11, 3, "....kk/...khak/..khaadk/.khaaaadk/khaaaaaadk/kwbbbbbbwk/kkkkkkkkkk"],
		[
			1,
			10,
			"...kk/..khak/.khaadk/.kwwwwk/.kwbbwk/.kwbbwk/.kwbbwk/.kwbbwk/.kwbbwk/.kaddak/khaddak/kaaddak/kaddddk/kkkkkkk/.ksssk/kyyyyyk/.kkykk/...k",
			true,
		],
		[10, 12, "kkppppppppkk"],
	],
};

export const zenith: Design = {
	name: "Zenith",
	trait: "Deep sky telescope",
	personality: "Contemplative",
	signature: "Star focus",
	actions: "look nap inspect",
	hello: "hide",
	tap: "wink",
	moving: 0,
	effect: ({ part, put, pulse, f }) => {
		part(pulse, 0);
		put(24 + pulse, 2, ".y./yhy/.y.");
		if (f > 8) put(3, 3, ".c.../..s../...c./....s/....c");
		if (f > 16) put(1, 7, ".c./chc/.c.");
	},
	accent: "#7682f3",
	shade: "#40478c",
	eyes: "#9beeff",
	neutral: "c.....c./cc...ccc/c.....c./......../...cc...",
	badge: "cckk/kkcc",
	gear: [
		[
			4,
			3,
			"...............kkkkkk/...........kkkkkhhcck/.......kkkkhaadkcccck/...kkkkhaadkaaakcccdk/kkkhaadkaaakdddkddsdk/kbbkaaakdddkkkkkkkkkk/ksskdddkkkk/.kkkkkk...kbk/..........kbk",
		],
		[5, 14, ".kkk/kabk/kddk/kbbk/kddk/.kkk", true],
		[8, 22, "kdddyyskskyydddk"],
	],
};

export const lander: Design = {
	name: "Lander",
	trait: "Lunar module",
	personality: "Levelheaded",
	signature: "Touchdown",
	actions: "walk proud nod",
	hello: "wave",
	tap: "wave",
	moving: 3,
	effect: ({ part, put, pulse, f }) => {
		part(pulse > 2 ? -1 : 0, -Math.max(0, 3 - pulse));
		if (f > 9 && f < 32) put(11, 4, "ppppppp/wwwwwww/ppppppp");
		if (f > 14 && f < 26) put(0, 29, "b.b/.b.", true);
	},
	accent: "#e7c665",
	shade: "#966640",
	eyes: "#b1ffb4",
	neutral: "ccc..ccc/cc....cc/......../...cc.../..c..c..",
	badge: "yccy/daad",
	gear: [
		[9, 2, "kk/kykkkkkk/kykpppppkk/kykwwwwwwk/kykpppppkk/kykkkkkk/kyk/kyk/kkk"],
		[
			6,
			8,
			"......kkkkkkkk/....kkhhaaaaadkk/..kkhhaaaaaaaaddkk/.khhaaaaaaaaaaaaddk/khhyyyyaaaayyyyyydk/kkkkkkkkkkkkkkkkkkkk",
		],
		[4, 17, ".kkkk/khadk/kaddk/kyyyk/kaddk/kdddk/kkkkk", true],
		[1, 23, "....kkk/...kyyk/...kbk/..kbk/..kyk/.kbk/.kyk/kkkkkk/kbbbbk/kkkkkk", true],
	],
};
