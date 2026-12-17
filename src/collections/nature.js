const hover = (f) => Math.round(2 * Math.sin((f * Math.PI) / 39));

export const natureBots = [
	{
		profile: {
			name: "Acorn",
			trait: "Oak nut cap",
			accent: "#c98548",
			shade: "#7c452d",
			eyes: "#ffe28a",
			personality: "Plucky",
			actions: "hop catch proud",
			hello: "wave",
			tap: "excited",
			signature: "Nut bounce",
			badge: ".oo./o..o",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../.c....c./..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[
					4,
					2,
					"...........kk....kkk/..........kltk..kghgk/..........kttkkkhgggk/......kkkkkkkkkkkgggk/....kkhlllttttttddkkk/..kkhlktlktlktlktlddkk/.khlktlktlktlktlktltddk/.ktlktlktlktlktlktltddk/khlktlktlktlktlktlktlddk/kddddddddddddddddddddddk/.kkkkkkkkkkkkkkkkkkkkkk",
				],
				[8, 15, "h/h/l/l"],
				[13, 23, "kdaadk/.kddk/..kk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const pop = Math.round(2 * Math.abs(Math.sin((f * Math.PI) / 19.5)));
			part(0, -pop);
			const t = (f * Math.PI) / 39;
			const ax = Math.round(1 + 4 * Math.sin(t * 2) ** 2);
			const ay = Math.round(18 - 10 * Math.abs(Math.sin(t * 2)));
			put(ax, ay, ".kk/kttk/khlk/.kk");
			put(26 - Math.min(2, pulse), 16 - Math.round(8 * Math.sin(t)), ".kk/kggk/.kk");
			if (pulse >= 2) put(1 + beat, 4 - beat, ".o/yhy/.o");
		},
		description: "The woven oak cap pops up twice as a mini acorn and leaf bounce beside the brim.",
	},
	{
		profile: {
			name: "Cloud",
			trait: "Raincloud puff",
			accent: "#dceeff",
			shade: "#7ea4d4",
			eyes: "#72ecff",
			personality: "Dreamy",
			actions: "nap look stretch",
			hello: "send",
			tap: "shy",
			signature: "Sun shower",
			badge: ".ww./wwww",
			lift: hover,
		},
		head: {
			neutral: "......../cc....cc/cc....cc/......../...cc...",
			shell: "round",
			gear: [
				[
					2,
					2,
					".........kkkkkkkk.........../.......kkhhhhhwwwkk........./......khhwwwwwwwwwdk..kkkk../..kkkkhwwwwwwwwwwwadkkhwwdk./.khhwwwwwwwwwwwwwwwwwwwwwadk/khhwwwwwwuwwwwwwwwuwwwwwwadk/khhwwwwwwwwwwwwwwwwwwwwaaadk/khwwwwwwwwwwwwwwwwwwwwwaaadk/kwaaaaaaaaaaaaaaaaaaaaaaaddk/kwaaddddddddddddddddddddaddk",
				],
				[2, 12, "khwwwa/khhwwa/khwaad/kwaaad/kwaadd/.kaadd/..kddd/...kkk", true],
				[9, 22, "kwaaakaaakaaak/.kdddkdddkddk/..kkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const rise = Math.min(3, pulse);
			if (rise > 0) {
				put(24, 5 - rise, "..o../.oyo./oyhyo/.oyo./..o..");
				if (rise >= 2) {
					put(2, 4 - beat, "..ppp/.pooy/p.y.u/..u..");
				}
			}
			for (let i = 0; i < 3; i++) {
				const drop = (f + i * 5) % 12;
				const dy = 20 + drop;
				if (dy <= 32) {
					put(2 + i * 2, dy, drop < 6 ? "u/d" : "d/u");
					put(24 + i * 2, 20 + ((f + 3 + i * 5) % 12), "u/d");
				}
			}
		},
		description:
			"A golden sun peeks behind the puff with a tiny rainbow arc as gentle raindrops fall.",
	},
	{
		profile: {
			name: "Petal",
			trait: "Sunflower bloom",
			accent: "#8c5238",
			shade: "#522d26",
			eyes: "#ffe26a",
			personality: "Cheerful",
			actions: "dance wave love",
			hello: "send",
			tap: "dance",
			signature: "Petal sway",
			badge: "yyyy/.oo.",
		},
		head: {
			neutral: ".c....c./c.c..c.c/......../.c....c./..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[
					2,
					2,
					"............kkkk............/...........khyyyk.........../.......kk..khyyyk..kk......./......khykkhyyyookkyyk....../......khyykyyoooykyyyk....../...kk.khyyoyy..ooyyyyk.kk.../..khykkhyyoo....ooyykkhyyk../..khyykhyo........oykyyyyk../.khyyokyo..........oykoyyyk./khyyook..............kooyyyk/khyyok................koyyyk/.kkook................kookk./.khyok................koyyk./khyyok................koyyyk/khyyook..............kooyyyk/.khyyok..............koyyyk./..khyook............kooyyk../..kkhyyo............oyykk.../....khyyo..........oyyk...../.....khyyok......koyyk....../......kkhyok....koykk......./........khyk....koyk......../.........kk......kk.........",
				],
				[3, 19, "..kk/.kcgk/kghgk/.kggk/..kk", true],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const sway = Math.round(Math.sin(f / 4));
			part(sway, -Number(pulse >= 3));
			for (let i = 0; i < 3; i++) {
				const n = (f + i * 9) % 18;
				const py = Math.max(0, 14 - Math.floor(n * 0.75));
				put(1 + ((i * 2 + (n >> 2)) % 4), py, beat ? "o/y" : "y/o", true);
			}
			const ring = [
				[15, 3],
				[22, 6],
				[26, 12],
				[25, 19],
				[15, 24],
				[5, 19],
				[4, 12],
				[8, 6],
			];
			const [sx, sy] = ring[Math.floor(f / 3) % ring.length];
			put(sx, sy, "hh/ho");
		},
		description:
			"Golden petals sway in a warm wave while bright pollen motes drift from the bloom.",
	},
	{
		profile: {
			name: "Pebble",
			trait: "River cairn",
			accent: "#98a4ad",
			shade: "#596472",
			eyes: "#8ff2c6",
			personality: "Balanced",
			actions: "nod nap inspect",
			hello: "hide",
			tap: "shy",
			signature: "Cairn stack",
			badge: "..w./.bb.",
		},
		head: {
			neutral: ".cc..cc./c......c/......../..c..c../...cc...",
			shell: "round",
			moving: 0,
			gear: [
				[11, 3, "...kkkk/..khhwwk/.khwwbbbk/.kbbssssk/..kkkkkk"],
				[
					7,
					7,
					"....kkkkkkkkkk/..kkhhllllllttkk/.khllllllllttttk/.ktttttttttttttk/..kkkkkkkkkkkkkk",
				],
				[5, 12, "..kkk/.khhak/khaaa/khaaa/kaaaa/kaaaa/kaaad/kaddd/.kddd/..kkk", true],
				[5, 10, "..kkk/.kcgck/kghggk/.kggk/..kk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const wobble = f < 16 ? Math.round(2 * Math.sin(f / 2.2)) : 0;
			const lift = f < 18 ? Math.min(3, Math.floor(f / 4)) : 0;
			part(wobble, -lift);
			if (f >= 14 && f <= 30) {
				const settle = f < 19 ? 19 - f : f > 26 ? f - 26 : 0;
				const px = Math.min(26, 13 + settle * 2);
				put(px, 0, ".kkk/khlk/kttk/.kkk");
			}
			if (pulse >= 2) {
				put(3 + beat, 6, ".g/cgc/.g", true);
			}
		},
		description:
			"The top pebble hovers and wobbles before an extra river stone clicks into balance.",
	},
	{
		profile: {
			name: "Breeze",
			trait: "Dandelion puff",
			accent: "#f3f6eb",
			shade: "#9cb5a0",
			eyes: "#8ff5a8",
			personality: "Airy",
			actions: "walk dance stretch",
			hello: "send",
			tap: "dance",
			signature: "Seed drift",
			badge: ".ww./w..w",
			lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		},
		head: {
			neutral: ".c....c./c.c..c.c/......../...cc.../........",
			shell: "round",
			moving: 0,
			gear: [
				[
					3,
					2,
					".......kk...kk...kk......./.....kkhwkkhwwhkkwhkk...../...kkhwwhwwhwwhwwhwwhkk.../..khwwdwwhwwdwwhwwdwwhak../.khwwhwwhwwhwwhwwhwwhwwak./.khwwdwwhwwdwwhwwdwwdwaadk/khwwhwwhwwhwwhwwhwwhwwaaak/khwwaaawwaawwaawwaawwaaadk/.khhwaadddaaaadddaaaadddk./khwwa................aaddk/.khaa................aadk./khwa..................aadk/.khaa................aadk./..kda................adk../...kdd..............ddk...",
				],
				[7, 21, ".kggk/kghggk/.kgggk/..kggk/....kk", true],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(0, -Number(pulse >= 3));
			for (let i = 0; i < 3; i++) {
				const t = f - i * 4;
				if (t > 0 && t < 30) {
					const sx = 25 - Math.floor(t * 0.78);
					const sy = Math.max(1, 4 + i * 2 - Math.floor(t / 6) + Math.round(Math.sin(t / 3)));
					if (sx >= 1 && sx <= 28 && sy <= 10) {
						put(sx, sy, ".k./hwh/.t.");
					}
				}
			}
			if (pulse >= 2) {
				put(1 + beat, 13, "dgg/..g");
				put(26 - beat, 9, "ggd/g..");
			}
		},
		description:
			"A gentle gust ruffles the puffball and sends three parachute seeds drifting across the sky.",
	},
	{
		profile: {
			name: "Frost",
			trait: "Crystal snowflake",
			accent: "#9be8ff",
			shade: "#4689cc",
			eyes: "#e8ffff",
			personality: "Crisp",
			actions: "inspect nod look",
			hello: "hide",
			tap: "wink",
			signature: "Frost chime",
			badge: "c.c./.c.c",
		},
		head: {
			neutral: ".c....c./ccc..ccc/.c....c./......../..c..c..",
			shell: "round",
			moving: 0,
			gear: [
				[11, 1, "....kk/...khhk/..khmhk/.khmumhk/kkhmumhkk/khmuaumhk/.kkuaukk/..kaadk/..kdddk"],
				[1, 5, "..kk/..khhk/kkkhmuk/khmuadk/.kkuadk/..kmuadk/...kaddk/....kkk", true],
				[1, 17, ".....kkk/....khak/...khmuk/..khmudk/kkkhmudk/khhmuuk/..kddk/...kk", true],
				[11, 22, "khaaaadk/.kddddk/..kkkk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(0, -Number(pulse >= 2));
			if (pulse >= 2) {
				put(14, 0, ".u./uhu/.u.");
			}
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 7) % 18;
				const cy = 4 + t;
				if (cy <= 25) {
					put(1 + (i % 2) * 2 + (t % 2), cy, beat ? "u/d" : "d/m", true);
				}
			}
			put(1 + beat, 13, ".u/uhu/.u", true);
		},
		description:
			"The crystal spire rings with bright ice glints as twinkling snow crystals chime down both sides.",
	},
	{
		profile: {
			name: "Dew",
			trait: "Morning droplet",
			accent: "#65e6dc",
			shade: "#2c8da3",
			eyes: "#e4fffb",
			personality: "Gentle",
			actions: "shy love stretch",
			hello: "send",
			tap: "love",
			signature: "Ripple drop",
			badge: "..c./.cc.",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../..c..c../...cc...",
			shell: "round",
			moving: 0,
			gear: [
				[
					8,
					2,
					".......kk/......khhk/.....khhmmk/....khhmmamk/...khhmaaaadk/..khhmaaaaaadk/..khmmaaaaaadk/.khhmaaaaaaaadk/.khaaaaaaaaaadk/khaaaaaaaaaaaadk",
				],
				[3, 18, "..kkk/.kgggk/kghggk/kggcgk/.kgggk/..kggk/...kkk", true],
				[9, 13, "h/h/m/m"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(0, f < 10 ? -Number(pulse >= 2) : f < 18 ? 1 : 0);
			if (f < 16) {
				const d = Math.floor(f / 2);
				put(13 - d, 3 + Math.floor((d * d) / 3), ".d/uh", true);
			} else {
				const r = Math.min(4, Math.floor((f - 16) / 4));
				put(1, 23 - beat, r % 2 ? "d.u.m" : ".d.u.", true);
				if (f < 32) {
					put(3 + r, 19 - Math.max(0, 3 - r), "u/d", true);
				}
			}
			if (pulse >= 2) put(15, 0, "u/d");
		},
		description:
			"Twin droplets roll down the glossy crest and splash into shimmering aqua ripples beside the leaves.",
	},
	{
		profile: {
			name: "Pine",
			trait: "Evergreen crest",
			accent: "#49a86c",
			shade: "#265c4a",
			eyes: "#e8ff9c",
			personality: "Sturdy",
			actions: "proud nod walk",
			hello: "wave",
			tap: "wave",
			signature: "Needle rustle",
			badge: "..o./oooo",
		},
		head: {
			neutral: "ccc..ccc/cc....cc/......../......../..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					5,
					1,
					"..........kk/.........khgk/........khggak/.......khggaak/......khggaaadk/.....kkggaaaddkk/....khggaaaaddddk/...khggaaaaaaddddk/..kkggaaaaaaaddddkk/.khggaaaaaaaaadddddk/khggaaaaaaaaaaadddddk/kkkkkkkkkkkkkkkkkkkkkk",
				],
				[
					3,
					13,
					"...kkk/..khgg/.khgga/khggaa/kggaad/kkgaad/.khgga/khggaa/kggaad/kddddk/.kkkkk",
					true,
				],
				[22, 11, ".kkk/ktltk/krtlk/kttrk/.kkk"],
				[10, 22, "kllttttttttdk/.kdddddddddk/..kkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const rustle = f < 30 ? Math.round(Math.sin(f * 1.35)) : 0;
			part(rustle, -Number(pulse >= 3));
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 6) % 18;
				const ny = 7 + t;
				if (ny <= 24) {
					put(1 + ((i * 2 + (t >> 1)) % 5), ny, i % 2 ? "g/d" : "d/g", true);
				}
			}
			if (pulse >= 2) {
				put(23 + beat, 16, "t/r");
			}
		},
		description:
			"The evergreen boughs rustle briskly in the breeze and shake loose a flurry of pine needles.",
	},
	{
		profile: {
			name: "Fern",
			trait: "Potted fiddlehead",
			accent: "#de7b52",
			shade: "#934234",
			eyes: "#c8ff8c",
			personality: "Cozy",
			actions: "stretch coffee nap",
			hello: "send",
			tap: "love",
			signature: "Fresh unfurl",
			badge: ".cc./oooo",
		},
		head: {
			neutral: "cc....cc/c......c/......../.c....c./..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					3,
					3,
					"...........kkkk/..kkk.....kcgcdk....kkk/.kcgck....kggkgk...kcgck/kghggkk...kggkk..kkggghk/.kggggkk..kggk..kkggggk/..kkggggkkgggk.kggggkk/....kggggggggggggggk/.....kggggggggggggk",
				],
				[
					5,
					10,
					"kkkkkkkkkkkkkkkkkkkkkk/khllllllllllllllllllak/kaaaaaaaaaaaaaaaaaaaak/kddddddddddddddddddddk/.kkkkkkkkkkkkkkkkkkkk",
				],
				[8, 22, "kddddddddddddddk/.kkkkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const lift = Math.floor(pulse / 2);
			part(0, -lift);
			if (f < 10 || f > 29) {
				put(14, 1 - Number(pulse >= 2), ".kk/kcgk/kggk/.kk");
			} else {
				put(
					10,
					0,
					"..kkk....kkk/.kcgck..kcgck/kghggkkkkghggk/.kggggggggggk/..kkggggggkk/....kggggk",
				);
				put(1 + beat, 3, ".g/cgc/.g", true);
			}
		},
		description:
			"Curled fern fronds lift above the terracotta rim and unfurl a bright pair of fresh sprouts.",
	},
	{
		profile: {
			name: "Hive",
			trait: "Honeycomb dome",
			accent: "#ffbe3b",
			shade: "#c96f24",
			eyes: "#fff4a3",
			personality: "Industrious",
			actions: "dance type hop",
			hello: "wave",
			tap: "excited",
			signature: "Honey buzz",
			badge: "yy.y/.yy.",
		},
		head: {
			neutral: "ccc..ccc/c.c..c.c/......../..c..c../...cc...",
			shell: "round",
			moving: 0,
			gear: [
				[1, 3, ".u.u./.kkk./kykyk/.kkk."],
				[
					5,
					2,
					".........kkkk/.......kkhyydkk/.....kkhyyoyyddkk/...kkhyoyyoyyoyddkk/..kddddddddddddddddk/.khhyyoyyoyyoyyoyyddk/.kddddddddddddddddddk/khhyyoyyoyyoyyoyyoyddk/kddddddddddddddddddddk/kkkkkkkkkkkkkkkkkkkkkk",
				],
				[5, 13, "kkk/khyk/kyok/kddk/khyk/kyok/kddk/.kkk", true],
				[23, 12, ".kk/khyk/kyok/koyk/.kk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const t = (f * Math.PI * 2) / 38;
			const bx = Math.round(13 + 11 * Math.cos(t + Math.PI));
			const by = Math.round(4 - 3 * Math.sin(2 * t));
			put(bx, by, beat ? ".u.u./.kkk./kykyk/.kkk." : "..u../.kkk./kykyk/.kkk.");
			const trailX = Math.round(13 + 11 * Math.cos(t + Math.PI - 0.4));
			const trailY = Math.round(4 - 3 * Math.sin(2 * (t - 0.4)));
			put(trailX + 1, trailY + 2, "t");
			const trail2X = Math.round(13 + 11 * Math.cos(t + Math.PI - 0.8));
			const trail2Y = Math.round(4 - 3 * Math.sin(2 * (t - 0.8)));
			put(trail2X + 1, trail2Y + 2, "o");
			if (pulse >= 2) {
				put(24, 16 + Math.min(2, pulse - 1), "kyk/kok");
			}
		},
		description:
			"A tiny striped bee zooms in a lively figure-eight loop above the golden honeycomb dome.",
	},
	{
		profile: {
			name: "Sunny",
			trait: "Beaming sundial",
			accent: "#ffaa33",
			shade: "#c95826",
			eyes: "#fff7b8",
			personality: "Warmhearted",
			actions: "stretch proud wave",
			hello: "wave",
			tap: "excited",
			signature: "Morning beam",
			badge: "y..y/.yy.",
		},
		head: {
			neutral: "..c..c../.c....c./......../c......c/.cccccc.",
			shell: "round",
			moving: 0,
			gear: [
				[
					1,
					2,
					".............kk/............khy/............khy/....kk.....khyy/....khyk...khyy/.....khyk.khyyy/.....khyykkhyyo/......khyykyyoo/.......khyyyooo/........kkkkkkk/.............../..kk.........../khyyk........../khyook........./khyook........./.kkyok........./.............../...kk........../..khyk........./.khyok........./..kddk........./...kk..........",
					true,
				],
				[9, 10, "..kkkk/khyyy/k...k", true],
				[11, 22, "hyyy/dddd", true],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(0, -Number(pulse >= 2));
			const sweep = Math.round(4 + ((f - 1) * 21) / 37);
			put(sweep, 0, ".o./yhy/.o.");
			if (pulse >= 2) {
				put(2, 1 + beat, "o/.y/..o", true);
				put(0, 12 + beat, "o/y/o", true);
			}
		},
		description:
			"Golden sundial rays flare outward as a bright morning beam sweeps across the crown.",
	},
	{
		profile: {
			name: "Brook",
			trait: "Lily pad pond",
			accent: "#47b8c9",
			shade: "#266e8a",
			eyes: "#ffbfd3",
			personality: "Tranquil",
			actions: "nap love wink",
			hello: "send",
			tap: "love",
			signature: "Lotus bloom",
			badge: ".pp./cccc",
		},
		head: {
			neutral: "......../.cc..cc./c......c/......../..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[11, 2, "....kk/...kppk/..kphppk/.kphpyppk/kphppprppk/kpppprpppk/.krrrrrrk/..kkkkkk"],
				[
					3,
					8,
					"....kkkkkkkkkkkkkkkkkk/..kkhggggggggggggggggkk/.khggkkkgggggggggggggggk/kggkk...kgggggggggggggggk/khggkkkkggggggggggggggggk/.kddddddddddddddddddddddk/..kkkkkkkkkkkkkkkkkkkkkk",
				],
				[9, 15, "m/h/./m"],
				[21, 18, "m/./m"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			if (f < 8 || f > 31) {
				part(0, -Number(f > 3 && f < 35));
			} else {
				put(
					7,
					1,
					"........kk/.......kppk/..kk..kphppk..kk/.kppkkphpyppkkppk/kphppkppyhppkppphk/kppppppryyrrpppppk/.kprrrprrrprrrppk/..krrrrrrrrrrrrk/....kkkkkkkkkk",
				);
				put(15, 2 + beat, "hh/yy");
			}
			if (pulse >= 2) {
				put(1 + beat, 16, "u.d/.m.", true);
				put(2, 21 - beat, "d.u", true);
			}
		},
		description:
			"The pink lotus bud opens into a wide glowing bloom as calm ripples shimmer beside the pad.",
	},
	{
		profile: {
			name: "Maple",
			trait: "Autumn leaf",
			accent: "#e35d35",
			shade: "#9a2b2b",
			eyes: "#ffe27a",
			personality: "Brisk",
			actions: "walk dance stretch",
			hello: "wave",
			tap: "dance",
			signature: "Autumn drift",
			badge: ".oo./oror",
		},
		head: {
			neutral: "cc....cc/.c....c./......../.c....c./..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[
					2,
					1,
					".............kk............./............khyk............/.......kk..khyook..kk......./......khykkhyooookkrkk....../..kk..khyykyooaooykrdk..kk../.khykkhyoooyaoaooyordkkrrdk./.khyoooyyooaayyaaooorddrrdk./..khyoooaooayayaaaoordrrdk../...khyooaaoayyyaaaordrrdk.../..kkhyooaaaoayaaaoordrdkk.../.khyooaaaaaaoaaaoooordrdk.../..kddrrrrrrrrrrrrrrrrddk..../....kkkkkkkkkkkkkkkkkk......",
				],
				[3, 15, "..kk/.khok/khyok/koork/.krrk/..kkk", true],
				[14, 23, "kttk/.ktk/..kk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const sway = Math.round(Math.sin(f / 4.5));
			part(sway, 0);
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 7) % 21;
				const ly = 3 + t;
				if (ly <= 24) {
					const lx = 1 + ((i * 2 + Math.round(Math.sin((t + i) / 3) + 1)) % 4);
					put(lx, ly, i % 2 ? "yo/rr" : "oo/ry", true);
				}
			}
			if (pulse >= 2) put(1 + beat, 3, "y.o", true);
		},
		description:
			"The scarlet maple crown sways in an autumn gust as burnt-orange leaves spiral down both sides.",
	},
	{
		profile: {
			name: "Clover",
			trait: "Four-leaf charm",
			accent: "#48c273",
			shade: "#227550",
			eyes: "#f7ff9c",
			personality: "Lucky",
			actions: "hop dance wink",
			hello: "send",
			tap: "excited",
			signature: "Lucky spin",
			badge: "o.o./.o.o",
		},
		head: {
			neutral: ".cc..cc./c......c/......../.c....c./..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[
					5,
					2,
					"...kkkk........kkkk.../..khgggk......kggagk../.khggcggk....kggaaagk./khggcggggk..kggaaaadgk/khggggggggkkggaaaaadgk/.khggggggkggkgaaaadgk./..khgggggkggkgaaadgk../...kgggggkggkgaadgk.../....kkdddkggkdddkk..../......kkkkkkkkkkk.....",
				],
				[2, 12, "..kkkk/.khgggk/khgcggk/khggggk/kggggdk/.kggddk/..kdddk/...kkk", true],
				[23, 3, ".y/yhy/.y"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(0, -Number(pulse >= 2));
			const ring = [
				[15, 1],
				[25, 4],
				[28, 13],
				[26, 21],
				[15, 24],
				[3, 21],
				[1, 13],
				[4, 4],
			];
			for (let i = 0; i < 2; i++) {
				const [sx, sy] = ring[(Math.floor(f / 2) + i * 4) % ring.length];
				put(sx, sy, beat ? ".o./yhy/.o." : ".y./yhy/.y.");
			}
			if (pulse >= 2) put(14, 1, "hh/yy");
		},
		description:
			"Golden lucky stars whirl around the four emerald clover leaves as the crown hops with cheer.",
	},
	{
		profile: {
			name: "Cactus",
			trait: "Desert saguaro",
			accent: "#53b86b",
			shade: "#266e4e",
			eyes: "#ffe67a",
			personality: "Spunky",
			actions: "proud stretch hop",
			hello: "wave",
			tap: "excited",
			signature: "Cactus bloom",
			badge: ".pp./oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../...cc.../..c..c..",
			shell: "square",
			moving: 0,
			gear: [
				[12, 4, "..kkkk../.kphppk./kphpyppk/kpprrppk/.krrrrk./..kkkk.."],
				[7, 8, "....kkkkkkkkkk..../..kkhhggaaagddkk../.khhgdaagdaagdadk./khggdaagdaagdaaddk"],
				[
					1,
					6,
					"..kkk../.khgak./khgdaak/khgdaak/khgdaak/khgdaak/khgdaak/khgdaak/khgdaak/khgdaak/khgdaakk/kggdaaaak/.kddaaaak/..kddddk./...kkkk..",
				],
				[
					23,
					9,
					"....kkk../...khgak./..khgdaak/..khgdaak/..khgdaak/..khgdaak/..khgdaak/..khgdaak/..khgdaak/.kkhgdaak/kaaaadgdk/kaaaaddk./.kddddk../..kkkk...",
				],
				[8, 13, "h/./h/./h/./h", true],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			if (f < 7 || f > 32) {
				part(0, -Number(f > 3 && f < 35));
			} else {
				put(
					9,
					2,
					".....kkkk...../..kk.kphk.kk../.kppkkhykkppk./kphppkyhykpppk/kpprrpryrprrpk/.krrrrrrrrrrk./...kkkkkkkk...",
				);
				put(14, 1 + beat, "y.y/.h.");
				put(2, 3, ".kk/kpyk/.kk");
				put(26, 6, ".kk/kpyk/.kk");
			}
			if (pulse >= 2) put(0 + beat, 13, "h/y", true);
		},
		description:
			"The desert crown flower bursts wide open while tiny pink buds pop atop both saguaro arms.",
	},
	{
		profile: {
			name: "Bamboo",
			trait: "Zen stalk",
			accent: "#6ecf7a",
			shade: "#2d7c54",
			eyes: "#e4ffad",
			personality: "Centered",
			actions: "nod stretch nap",
			hello: "hide",
			tap: "shy",
			signature: "Stalk sway",
			badge: "o..o/o..o",
		},
		head: {
			neutral: "......../ccc..ccc/......../...cc.../........",
			shell: "square",
			moving: 0,
			gear: [
				[
					4,
					2,
					".....kkkk........kkkk.../..kkhggcgk......kcgagkk./.khggcggk........kggaaak/kggggdk...kkkk....kdgggk/.kkggk...khggck....kggkk/..kdk.....kggk......kdk.",
				],
				[
					2,
					6,
					".kkkk/khgak/khgak/klllk/khgak/khgak/khgak/khgak/khgak/klllk/khgak/khgak/khgak/khgak/khgak/klllk/khgak/kdddk/.kkkk",
					true,
				],
				[7, 9, ".kkkkkkkkkkkkkkkk./khllllllllllllllak/kddddddddddddddddk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const sway = Math.round(Math.sin(f / 4.5));
			part(sway, -Number(pulse >= 3));
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 6) % 18;
				const ly = 5 + t;
				if (ly <= 24) {
					put(1 + ((i * 2 + (t >> 2)) % 3), ly, i % 2 ? "g/d" : "c/g", true);
				}
			}
			if (pulse >= 2) put(11 + beat * 2, 1, "m.h.m");
		},
		description:
			"Slender jade bamboo sprays sway gently above the segmented stalks as leaves drift downward.",
	},
	{
		profile: {
			name: "Willow",
			trait: "Weeping bough",
			accent: "#77c985",
			shade: "#33755a",
			eyes: "#d9ffab",
			personality: "Graceful",
			actions: "nap stretch love",
			hello: "send",
			tap: "shy",
			signature: "Vine curtain",
			badge: "o.o./o.o.",
		},
		head: {
			neutral: "......../.cc..cc./.c....c./......../...cc...",
			shell: "round",
			moving: 0,
			gear: [
				[
					2,
					7,
					"....kk................kk..../...kggk..............kggk.../..kghgk..............kggdk../.khgggk..............kggddk./.kghggk..............kggddk./kghggk................kggddk/kggdgk................kdgddk/kghggk................kggddk/kggdgk................kdgddk/kghggk................kggddk/.kgggk................kggdk./.kghgk................kggdk./..kggk................kddk../..kdgk................kddk../..kggk................kddk../...kdk................kdk.../....kk................kk....",
				],
				[
					5,
					3,
					"......kkkkkkkkkk....../...kkkhllllttdddkkk.../.kkhllttttttttttdddkk./khtttggggggggggggttddk/kghggggggggggggggggdgk/.kggghggggggggggggggk./..kkkkkkkkkkkkkkkkkk..",
				],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const sway = Math.round(Math.sin(f / 4.5));
			part(sway, 0);
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 6) % 16;
				const fy = 9 + t;
				if (fy <= 24) {
					put(1 + (i % 2) * 2, fy, beat ? "y/h" : "c/g", true);
				}
			}
			if (pulse >= 2) put(13, 1 + beat, ".c.h.c");
		},
		description:
			"Weeping willow vine curtains sway in a soft breeze while firefly glints drift past the fronds.",
	},
	{
		profile: {
			name: "Moss",
			trait: "Terrarium dome",
			accent: "#6ec79c",
			shade: "#306e62",
			eyes: "#c8ff9e",
			personality: "Quiet",
			actions: "inspect nap coffee",
			hello: "hide",
			tap: "love",
			signature: "Dew mist",
			badge: ".cc./.oo.",
		},
		head: {
			neutral: "cc....cc/c......c/......../..c..c../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					6,
					1,
					".......kkkkkk......./......khlllltk....../......kttttttk....../...kkkkkkkkkkkkkk.../.kkhhhuuuuuuuuuddkk./khhhuuu......uuuuddk/khhuu..........uuudk/khuu............uudk/khu..kkkk..kkkk..udk/khu.kggggkkggggk.udk/khu.kghggggggggk.udk/kddddddddddddddddddk/.kkkkkkkkkkkkkkkkkk.",
				],
				[13, 7, ".kk.kk/kcgkcgk/.kgggk/..kdk."],
				[8, 22, "khllllllllllltk/.ktttttttttttk/..kkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(0, -Number(pulse >= 2));
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 5) % 12;
				put(10 + i * 5, 5 + (t % 3), t % 2 ? "h" : "u");
				put(2 + (i % 2) * 2, 8 + t, beat ? "u/m" : "m/h", true);
			}
			if (pulse >= 2) put(12, 5, "h.u.h.u");
		},
		description:
			"Fine mist beads shimmer inside the glass terrarium dome as the tiny moss sprout perks up.",
	},
	{
		profile: {
			name: "Tulip",
			trait: "Spring bulb",
			accent: "#ff6b8b",
			shade: "#b52d58",
			eyes: "#fff09c",
			personality: "Perky",
			actions: "hop love wave",
			hello: "send",
			tap: "love",
			signature: "Bulb open",
			badge: "p.p./.yy.",
		},
		head: {
			neutral: ".c....c./cc....cc/......../.c....c./..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[
					5,
					2,
					".........kkkk........./........khyyyk......../...kkk..khpppk..kkk.../..khyyk.kppppk.kpyyk../.khyppkkppppppkkppprk./.khypppkppppppkppprrk./khyppppkppppppkppprrrk/khypppppkppppkpppprrrk/khpppppppkppkppppprrrk/.kppppppppkkppppprrrk./..kddddddddddddddddk../...kkkkkkkkkkkkkkkk...",
				],
				[3, 14, "...kk/..kcgk/.kghgk/kghggk/kggggk/kggggk/.kggdk/..kgdk/...kdk/....kk", true],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			if (f < 7 || f > 32) {
				part(0, -Number(f > 3 && f < 35));
			} else {
				put(
					2,
					2,
					"............kkkk............/...........khyyyk.........../..kkk.....khyyyyk.....kkk.../.khyyk...khyyhyyyk...kpyyk../khypppk..khyyyyyyk..kppprrk./khyppppkkpppyyypppkkppprrrk./.khyppppkpppppppppkppprrrk../..khypppppppppppppppprrrk.../....kppppppppppppppprrk...../.....kdddddddddddddddk....../......kkkkkkkkkkkkkkk.......",
				);
				put(14, Math.max(0, 3 - Math.floor(pulse / 2)), ".h./yhy/.y.");
				for (let i = 0; i < 2; i++) {
					const t = (f - 7 + i * 7) % 14;
					const py = Math.max(0, 12 - t);
					put(1 + i * 2 + (t % 2), py, beat ? "o/y" : "y/h", true);
				}
			}
		},
		description:
			"Cupped coral-pink tulip petals flare wide open to reveal a glowing golden spring heart.",
	},
	{
		profile: {
			name: "Amber",
			trait: "Golden resin",
			accent: "#f59c2f",
			shade: "#a84c1d",
			eyes: "#fff4b0",
			personality: "Timeless",
			actions: "look inspect proud",
			hello: "send",
			tap: "wink",
			signature: "Resin gleam",
			badge: ".yy./oyyo",
		},
		head: {
			neutral: "cc....cc/.cc..cc./......../..c..c../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					6,
					2,
					".......kkkkkk......./.....kkhhyyyykk...../...kkhhyyyyyyoodk.../..khhlyyyaaaaaooodk./.khhllyyaaaaaaaooddk/.khlyyaaaaaaaaaaoddk/khlyyaaaaaaaaaaaoodk/khyyaaaaaaaaaaaaoodk/kyaaaaaaaaaaaaaaoodk/.kdaaaaaaaaaaaaaddk./..kddddddddddddddk..",
				],
				[13, 5, "..kkk/.kgcgk/kggtgk/.kggk/..kk"],
				[5, 13, "..kk/.khlk/khyk/kyak/kyak/kaak/kaak/.kdk/..kk", true],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(0, 0);
			const s = Math.round((f - 1) * 0.45);
			for (let i = 0; i < 6; i++) {
				const gx = 8 + s - i;
				const gy = 3 + i;
				if (gx >= 8 && gx <= 23 && gy <= 11) put(gx, gy, i < 2 ? "h" : "l");
			}
			if (pulse >= 2) {
				put(14, 6, "cc/hc");
				put(2 + beat, 5, ".o/yhy/.o", true);
				put(26 - beat, 14, ".h/yhy/.h");
			}
		},
		description:
			"A warm diagonal sheen glides across the honey-amber dome and lights up the preserved leaf inside.",
	},
];
