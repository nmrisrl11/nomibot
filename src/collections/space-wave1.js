const hover = (f) => Math.round(2 * Math.sin((f * Math.PI) / 39));

export const spaceWave1 = [
	{
		profile: {
			name: "Flare",
			trait: "Booster pod",
			accent: "#ff755c",
			shade: "#b73959",
			eyes: "#ffe595",
			personality: "Daring",
			actions: "hop walk stretch",
			hello: "wave",
			tap: "excited",
			signature: "Twin ignition",
			badge: "kcck/cyyc",
			lift: (f) => Math.max(0, Math.round(2 * Math.sin(((f - 5) * Math.PI) / 29))),
		},
		head: {
			neutral: "c......c/.c....c./..c..c../......../..cccc..",
			shell: "square",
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
		},
		animate({ pulse, beat, put }) {
			put(beat ? 3 : 26, 27, "yyy/.p./.y.");
			if (pulse > 1) put(3, 28, ".h./.y./.p.", true);
		},
		description: "The side boosters fire in quick succession for a short lift.",
	},
	{
		profile: {
			name: "Hatch",
			trait: "Pressure suit",
			accent: "#e5ecfc",
			shade: "#7a90b9",
			eyes: "#ffb464",
			personality: "Cautious",
			actions: "look catch shy",
			hello: "hide",
			tap: "shy",
			signature: "Tether catch",
			badge: "pwwp/pppp",
		},
		head: {
			neutral: "cc....cc/c......c/cc....cc/...cc.../...cc...",
			shell: "square",
			moving: 3,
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
		},
		animate({ f, pulse, put, part }) {
			part(0, -pulse);
			for (let i = 0; i < pulse * 3; i++) put(29, 23 - pulse - i, "y");
			put(27, f < 18 ? 2 + Math.floor(f / 4) : 17 - pulse * 3, ".bb./bkkb/.bb.");
		},
		description: "A safety tether uncoils to catch a drifting bolt.",
	},
	{
		profile: {
			name: "Lander",
			trait: "Lunar module",
			accent: "#e7c665",
			shade: "#966640",
			eyes: "#b1ffb4",
			personality: "Levelheaded",
			actions: "walk proud nod",
			hello: "wave",
			tap: "wave",
			signature: "Touchdown",
			badge: "yccy/roor",
		},
		head: {
			neutral: "ccc..ccc/cc....cc/......../...cc.../..c..c..",
			shell: "square",
			moving: 3,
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
		},
		animate({ f, pulse, put, part }) {
			part(pulse > 2 ? -1 : 0, -Math.max(0, 3 - pulse));
			if (f > 9 && f < 32) put(11, 4, "ppppppp/wwwwwww/ppppppp");
			if (f > 14 && f < 26) put(0, 29, "b.b/.b.", true);
		},
		description: "The landing feet unfold and a striped flag clicks upright.",
	},
	{
		profile: {
			name: "Relay",
			trait: "Solar satellite",
			accent: "#77bfff",
			shade: "#395aca",
			eyes: "#fff18e",
			personality: "Sociable",
			actions: "wave dance look",
			hello: "send",
			tap: "wave",
			signature: "Solar ping",
			badge: "y..y/yyyy",
		},
		head: {
			neutral: ".c....c./c.c..c.c/.c....c./......../...cc...",
			shell: "square",
			moving: 1,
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
		},
		animate({ f, put, part }) {
			const fold = Math.max(0, 5 - Math.abs(10 - f));
			if (fold) {
				for (let i = 0; i < 13; i++)
					put(fold, 13 + i, (i % 4 ? "addddd" : "kkkkkk").slice(fold), true);
			} else part(0, 0);
			if (f >= 15 && f < 35) put(6 - Math.floor(((f - 15) % 10) / 2), 4, ".c/c./.c", true);
		},
		description: "Twin solar panels fold in, then fan out to send a double pulse.",
	},
	{
		profile: {
			name: "Scout",
			trait: "Survey rover",
			accent: "#ffbf54",
			shade: "#be652d",
			eyes: "#82f7ec",
			personality: "Meticulous",
			actions: "walk inspect look",
			hello: "wave",
			tap: "excited",
			signature: "Letter scan",
			badge: "c..c/.cc.",
		},
		head: {
			neutral: "cc....cc/cc....cc/cc....cc/......../..cccc..",
			shell: "square",
			moving: 0,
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
		},
		animate({ pulse, beat, put, part }) {
			part(-pulse * 2, 0);
			for (let i = 0; i < 6; i++) put(13 - pulse * 2 - i, 5 + i, "c");
			put(6 - pulse, 12 + beat, "cc/c");
		},
		description: "The mast sweeps a thin mint beam toward the credit.",
	},
	{
		profile: {
			name: "Zenith",
			trait: "Deep sky telescope",
			accent: "#7682f3",
			shade: "#40478c",
			eyes: "#9beeff",
			personality: "Contemplative",
			actions: "look nap inspect",
			hello: "hide",
			tap: "wink",
			signature: "Star focus",
			badge: "cckk/kkcc",
		},
		head: {
			neutral: "c.....c./cc...ccc/c.....c./......../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[
					4,
					3,
					"...............kkkkkk/...........kkkkkhhcck/.......kkkkhaadkcccck/...kkkkhaadkaaakcccdk/kkkhaadkaaakdddkddsdk/kbbkaaakdddkkkkkkkkkk/ksskdddkkkk/.kkkkkk...kbk/..........kbk",
				],
				[5, 14, ".kkk/kabk/kddk/kbbk/kddk/.kkk", true],
				[8, 22, "kdddyyskskyydddk"],
			],
		},
		animate({ f, pulse, put, part }) {
			part(pulse, 0);
			put(24 + pulse, 2, ".y./yhy/.y.");
			if (f > 8) put(3, 3, ".c.../..s../...c./....s/....c");
			if (f > 16) put(1, 7, ".c./chc/.c.");
		},
		description: "The eyepiece extends and brings a tiny constellation into focus.",
	},
	{
		profile: {
			name: "Cosmo",
			trait: "Flying saucer",
			accent: "#a4afe3",
			shade: "#5c5994",
			eyes: "#7dffaf",
			personality: "Inquisitive",
			actions: "inspect catch look",
			hello: "hide",
			tap: "wink",
			signature: "Tractor beam",
			badge: "c..c/.cc.",
			lift: hover,
		},
		head: {
			neutral: ".c....c./ccc..ccc/cc....cc/......../...cc...",
			shell: "round",
			gear: [
				[
					7,
					3,
					"......kkk/....kkhmm/...khhmmm/..khhmmuu/..khmmuuk/.kmmuukgg/.kmuukgkg/kmuukgggg/kdddddddd",
					true,
				],
				[
					1,
					10,
					"......kkkkkkkkk/...kkkhhhhhhhhh/.kkhaaaaaaaaaaa/kadddkkkkkkkkkk/kddkmkddddkmmkd/.kkdkdkkkkkkkkk/...kkk",
					true,
				],
				[9, 22, ".kmk.km/..kkkkk", true],
			],
		},
		animate({ f, beat, put }) {
			const lift = Math.max(0, Math.min(12, Math.floor((f - 4) * 0.65), 2 * (36 - f)));
			if (f < 31)
				for (let i = 0; i < 15; i++)
					put(4 - Math.floor(i / 6), 15 + i, i % 3 === beat ? "g..g" : ".m");
			put(1, 29 - lift, ".kkk/khbbk/kbssk/.kkk");
			put(6, 14, beat ? "mm" : "gg", true);
		},
		description: "A green beam picks up a moon rock and drops it again.",
	},
	{
		profile: {
			name: "Halo",
			trait: "Ringed planet",
			accent: "#c99afa",
			shade: "#7951ba",
			eyes: "#ffddab",
			personality: "Serene",
			actions: "nap look stretch",
			hello: "send",
			tap: "shy",
			signature: "Ring tilt",
			badge: "yooy/....",
		},
		head: {
			neutral: "......../ccc..ccc/......../..c..c../...cc...",
			shell: "round",
			moving: 2,
			gear: [
				[
					7,
					6,
					".....kkkk/...kkhhhh/..khaaaaa/.khaaaadd/.kaaddddd/kaaddaaaa/kdaaaaaaa/kaddddaaa",
					true,
				],
				[
					0,
					15,
					"......kk/....kklk/..kklldk/.klldkkk/klldk/klldk/.klllk/..klllk/..klllk/..klllk/..klllk/..klllk/..kkkkk",
				],
				[
					2,
					19,
					"...................kk/................kkkll/.............kkkllldd/.........kkkkllldddkk/.....kkkklllllddkkk/..kkkllllldddkkk/klllllddddkkk/klddddkkkk/.kkkkk",
				],
				[
					22,
					10,
					"..kkkkkk/..klllllk/..kkkkklk/..k..kllk/....klllk/...klllk/..klllk/.klllk/klllk/kllk/llk",
				],
			],
		},
		animate({ f, pulse, put }) {
			for (let x = 2; x <= 25; x++) {
				const y = 23 - Math.round(((x - 12) * (4 - pulse)) / 14);
				put(x, y - 1, "k/l/t/k");
			}
			for (let y = 17; y < 23; y++) put(26 - Math.floor((y - 17) / 2), y, "kltk");
			put(
				Math.round(14 - 12 * Math.cos((f * Math.PI) / 20)),
				21 - Math.round(3 * Math.sin((f * Math.PI) / 20)),
				".ww/whb/.bb",
			);
		},
		description: "The peach ring levels out while a little moon skims its edge.",
	},
	{
		profile: {
			name: "Comet",
			trait: "Icy meteor",
			accent: "#5ee6ff",
			shade: "#317ad2",
			eyes: "#b2faff",
			personality: "Impulsive",
			actions: "walk hop sneeze",
			hello: "wave",
			tap: "excited",
			signature: "Meteor streak",
			badge: "..cc/.co.",
			lift: hover,
		},
		head: {
			neutral: "c......c/.cc..cc./..c..c../......../.ccc....",
			shell: "round",
			moving: 0,
			gear: [
				[
					9,
					2,
					"...................kkk/..............kkkkkmk/..........kkkkhmmmk/.......kkkhhhmmukk/.....kkhhmmmuuukk/...kkhhmmuukkkk...kkk/..khhmmmuuukkkkkkkmk/.khmmmuuuhhhhhmmmkk/khhmmhhhaaaammmkk/khaaaaaaaddduuk/kaaaaadddaaadk/....ddaaaaadk",
				],
				[21, 13, "...kkk..kk/..khmmkkmk/..kmmmumk/..kmuukk/.kdukk/..kk"],
				[6, 13, "..kk/.khk/khak/kadk/kadk/.kdk/..kk"],
				[4, 7, ".c/ccc/.c"],
				[26, 4, "..w"],
			],
		},
		animate({ f, pulse, put, part }) {
			part(Math.floor(pulse / 2), 0);
			for (let i = 0; i < 4; i++) {
				const t = (f * 2 + i * 7) % 32;
				put(t, 25 - i * 7, t < 26 ? "ummh" : "cu");
			}
		},
		description: "The icy tail streams back as a shower of sparks races past.",
	},
	{
		profile: {
			name: "Dock",
			trait: "Orbital station",
			accent: "#e4e6ef",
			shade: "#8789aa",
			eyes: "#ffab55",
			personality: "Dependable",
			actions: "proud catch nod",
			hello: "wave",
			tap: "wave",
			signature: "Docking sequence",
			badge: "ooyy/yyoo",
		},
		head: {
			neutral: "ccc..ccc/c.c..c.c/......../......../..cccc..",
			shell: "square",
			moving: 1,
			gear: [
				[
					2,
					6,
					".kkk/.kbk/.kbk/kkkkk/kwwwk/kobok/kwwwk/kbbbk/kwwwkkk/koookbk/kwwwkbk/kbbbkbk/kwwwkkk/koook/kwwwk/kbbbk/kkkkk/.kbk/.kkk",
					true,
				],
				[11, 3, "..kkkkkk/..kwwwwk/.kbbbbbbk/.kowwwwwwok/..kbbbbk/..kwwwwk/kkkkkkkkkk/khaaaddddk"],
				[7, 11, "kboowwa/kboowwa/kboowwa", true],
				[9, 22, "kbooaaa", true],
			],
		},
		animate({ f, pulse, put, part }) {
			part(0, 2);
			const gap = 4 - pulse;
			put(12 + (f < 20 ? gap : -gap) * 2, 1 - gap, "..kk../.kwwk./kwoowk/kbbbbk/.kwwk");
			put(3, 11, gap ? "yyy" : "ggg", true);
			if (!gap) put(10, 6, ".g/g.", true);
		},
		description: "A supply capsule latches onto the port and the status lights turn green.",
	},
	{
		profile: {
			name: "Nova",
			trait: "Stellar reactor",
			accent: "#ffb638",
			shade: "#d45235",
			eyes: "#fff19a",
			personality: "Radiant",
			actions: "proud dance stretch",
			hello: "send",
			tap: "excited",
			signature: "Supernova burst",
			badge: ".yy./.yy.",
		},
		head: {
			neutral: ".c....c./ccc..ccc/.c....c./......../..cccc..",
			shell: "square",
			moving: 2,
			gear: [
				[
					4,
					3,
					"..........kk/..kk.....khy/..kyk....khy/..koyk..khyh/...koykkhyhh/...koyyhhyyy/....kyyyyaaa/...koyyaaddd/..koyaaddaaa/.kkddddaaaaa",
					true,
				],
				[
					1,
					12,
					"kk/kokk/.kyykkk/..koyyok/...koyyk/....koyk/...koyyk/..koyyok/.kyykkk/kokk/kk",
					true,
				],
				[12, 9, "...kk/..kyyk/.kyhhyk/kwhhhhyk/.kyhhyk/..kyyk/...kk"],
				[6, 21, ".koyk/koyk/kyk/kk", true],
			],
		},
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			const r = f < 14 ? 6 - f / 4 : Math.min(15, 2 + (f - 14) * 0.8);
			for (let i = 0; i < 8; i++) {
				const t = (i * Math.PI) / 4;
				put(
					Math.round(15 + r * Math.cos(t)),
					Math.round(12 + 0.75 * r * Math.sin(t)),
					f < 14 ? "y" : f < 28 ? ".y/yhy/.y" : "o",
				);
			}
			if (f > 13 && f < 21) put(13, 8, "..h../.hhh./hhhhh/.hhh./..h..");
		},
		description: "The core charges, opens its panels and scatters eight golden rays.",
	},
	{
		profile: {
			name: "Void",
			trait: "Black hole",
			accent: "#9969de",
			shade: "#563b99",
			eyes: "#ee9aff",
			personality: "Mysterious",
			actions: "look nap debug",
			hello: "hide",
			tap: "shy",
			signature: "Gravity well",
			badge: "v..v/.vv.",
		},
		head: {
			neutral: "cc...ccc/.c...c../cc...ccc/......../...cc...",
			shell: "round",
			gear: [
				[
					6,
					3,
					".......kkkkk/.....kkdvvvckk/...kkdcchhhccvkk/..kdcchkkkkkhccvk/.kdcvkkkkkkkkkcvk/.kcvkkkkkkkkkkkcvk/kdckkkkkkkkkkkkkck/kvckkkkkkkkkkkkkck/kdckkkkkkkkkkkkvdk/.kdvkkkkkkkkkkvdk/..kdvccccccccvdk",
				],
				[1, 8, "....ccv/..vvd/..v/..dvv/....vcccccc/......ddddd", true],
				[3, 15, "..dk/.kvk/kcvk/kcvk/.kvk/..dk", true],
				[10, 22, ".dvccc/..ddvv", true],
				[24, 3, ".v/whw/.v"],
			],
		},
		animate({ f, beat, put }) {
			const r = f < 28 ? 14 - f * 0.48 : (f - 28) * 1.3;
			for (let i = 0; i < 3; i++) {
				const t = f * 0.24 + (i * Math.PI * 2) / 3;
				put(
					Math.round(15 + r * Math.cos(t)),
					Math.round(8 + r * 0.48 * Math.sin(t)),
					f > 28 ? ".c/cc" : "hw",
				);
			}
			put(2 + beat, 10, "vcch", true);
		},
		description: "Three points of light spiral inward and escape in a violet ripple.",
	},
];
