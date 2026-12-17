const wobbleLift = (f) =>
	f >= 6 && f <= 33 ? Math.max(-1, Math.round(Math.sin(((f - 6) * Math.PI) / 10))) : 0;
const tacoHop = (f) =>
	f >= 5 && f <= 33 ? Math.max(0, Math.round(Math.sin(((f - 5) * Math.PI) / 14))) : 0;

export const cafeB = [
	{
		profile: {
			name: "Nori",
			trait: "Triangle onigiri",
			accent: "#f2ead8",
			shade: "#b8b0a6",
			eyes: "#8bf0c2",
			personality: "Tidy",
			actions: "nod hop sit",
			hello: "wave",
			tap: "shy",
			signature: "Rice pat",
			badge: ".ww./skks",
		},
		head: {
			neutral: ".c....c./c.c..c.c/......../...cc.../........",
			shell: "round",
			moving: 0,
			gear: [
				[
					6,
					2,
					"........kk/......kkhw/.....khhww/....khwwww/...khwkyww/...khwwwww/..khwwwwww/..khwbbwww/.khwwwwwww/.khwwwwwwb/.kwwwwwwww/kwwwwwwwww",
					true,
				],
				[
					5,
					14,
					"..khk/.khwk/.kwwk/khwwk/kwwwk/kwwwk/kwwbk/.ksssk/.kskkssssss/..kssssssss/...kkkkkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put, part }) {
			const pat1 = f >= 5 && f <= 9;
			const pat2 = f >= 18 && f <= 22;
			const pop = pat1 || pat2 ? 1 : f >= 10 && f <= 16 ? -1 : 0;
			part(0, pop);
			if (pat1 || pat2) {
				put(4, 6 + beat, ".h/wh/.w", true);
			}
			if (f >= 10 && f <= 32) {
				const t = (f - 10) % 14;
				put(14 + (beat ? 1 : 0), Math.max(0, 3 - Math.floor(t / 4)), "w.h/.w.");
				put(3 + (f % 2), Math.max(2, 10 - Math.floor(t / 3)), t < 7 ? ".y/hw" : "h", true);
			}
			if (f >= 10 && f <= 17) put(14, 4, ".pp./phpp/.pp.");
		},
		description:
			"Gentle pats shape both slanted rice cheeks as steam wisps and sesame seeds bounce overhead.",
	},
	{
		profile: {
			name: "Pie",
			trait: "Lattice pie",
			accent: "#e29b4b",
			shade: "#9c562c",
			eyes: "#ffe382",
			personality: "Cozy",
			actions: "nap love coffee",
			hello: "send",
			tap: "love",
			signature: "Oven warm",
			badge: "oyyo/y..y",
		},
		head: {
			neutral: ".cc..cc./c......c/......../.c....c./..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[
					4,
					4,
					"........kkkk/.....kkkhhyy/....khhyaarp/...khayprrla/..khyaralrla/.khayprlaaay/khhyaayyaayd/kyyddyyyyddk/.kkkkkkkkkkk",
					true,
				],
				[
					5,
					13,
					".khhbk/.kbbk/khbk/kbbk/kbsk/kbsk/kbsk/.kbsk/.kbssk/..kbbssssss/...kbbbbbbb/....kkkkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put, part }) {
			const puff = f >= 7 && f <= 29 ? -1 : 0;
			part(0, puff);
			if (f >= 8 && f <= 26) {
				put(11, 6 + puff, beat ? "p.y" : "y.p", true);
			}
			for (let i = 0; i < 2; i++) {
				const t = (f + i * 9) % 18;
				if (f > 3 && f < 35) {
					const sx = 6 + i * 3 + Math.round(Math.sin(t / 3));
					const sy = Math.max(0, 7 - Math.floor(t * 0.4));
					put(sx, sy, t < 9 ? ".h/w." : "w", true);
				}
			}
			if (f >= 10 && f <= 20) {
				put(13, Math.max(0, 1 - beat), "p.p/ppp/.p.");
			}
		},
		description:
			"The woven lattice crust puffs gently as curling ribbons of warm bakery steam form a tiny heart.",
	},
	{
		profile: {
			name: "Latte",
			trait: "Pour-over carafe",
			accent: "#c98a5b",
			shade: "#744432",
			eyes: "#fff0c2",
			personality: "Artisanal",
			actions: "coffee inspect nod",
			hello: "send",
			tap: "wave",
			signature: "Bloom pour",
			badge: ".ww./oror",
		},
		head: {
			neutral: "......../ccc..ccc/cc....cc/......../..cccc..",
			shell: "square",
			moving: 3,
			gear: [
				[
					8,
					3,
					".kkkkkkkkkkkkkk./khwwwwwwwwwwwwwk/khuuwwwwwwwwuuuk/.khuuwwwwwwuuuk./..khuuwwwwuuuk../...khuuwwuuuk.../....khuuuuuk..../....kbbbbbbk..../...khhhhhhhhk.../...kkkkkkkkkk...",
				],
				[
					5,
					12,
					"kk................../khk................./kbbk................/..kk................/..................../..................../..................../..................../..................../..................../..kttttttttttttttttk/...kddddddddddddddk./....kkkkkkkkkkkkkk..",
				],
				[24, 13, "kkkk./khhbk/kkkdk/..kdk/..kdk/..kdk/..kdk/.kddk/kkkk."],
				[11, 5, "llwwwlll/.aallaa."],
			],
		},
		animate({ f, beat, put, part }) {
			part(0, 0);
			if (f >= 4 && f <= 30) {
				put(22, 0, "....kkkkk/..kkbbbsk/.kbbksssk/kbsk.kkkk/kk.......");
				const sway = Math.round(2 * Math.sin(f / 3));
				for (let y = 3; y <= 7; y++) {
					put(16 + Math.round(((sway + 4) * (7 - y)) / 5), y, y % 2 === beat ? "ly" : "ol");
				}
				put(11, 4 - (beat ? 1 : 0), ".hwwwwh./hllwwllh");
				put(15, 8 + (f % 3), "o/l");
			}
			if (f >= 6 && f <= 34) {
				const t = (f + 4) % 12;
				put(6 + (t % 2), Math.max(0, 8 - Math.floor(t * 0.6)), ".w/hw");
			}
		},
		description:
			"A gooseneck spout pours a swirling stream into the dripper as creamy coffee foam blooms.",
	},
	{
		profile: {
			name: "Scone",
			trait: "Tea scone",
			accent: "#e8ba6e",
			shade: "#a66d37",
			eyes: "#ff7a92",
			personality: "Refined",
			actions: "coffee love wink",
			hello: "send",
			tap: "love",
			signature: "Jam dollop",
			badge: ".pp./w..w",
		},
		head: {
			neutral: "cc....cc/.c....c./......../.c....c./..cccc..",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					6,
					".....kkkkkk/...kkhhyyaa/..khhyyaaaa/.khyyaaaadd/.kyaaaadddd/.kaddddaaaa/khyyaaaakkk/kyaaaak/kaaaak/kdddk/kaaaak/kaaaak/kdddk/.kddk/.kddk/.khwwwwwwww/..kwwbbbbbb/...kkkkkkkk",
					true,
				],
				[
					10,
					2,
					"....kkkk..../...kphrk.../..kkpprkk../.khwwppwwk./khwwwwwwwwk/.kwwbbbbwk./..kkkkkkk..",
				],
			],
		},
		animate({ f, beat, put, part }) {
			if (f < 8) {
				part(0, -1);
				put(14, Math.max(0, 4 - Math.floor(f / 2)), ".p./prp/.r.");
			} else if (f <= 29) {
				part(0, 0);
				put(11, 1, "...kkkk.../.kkphppkk./khpppprppk/.kprppprk./..kp..pk..");
				const spread = Math.min(5, Math.floor((f - 8) / 3));
				put(Math.max(1, 7 - spread), Math.max(1, 4 - beat), ".p/ph", true);
				put(Math.max(2, 6 - Math.floor(spread / 2)), 9 + beat, "h", true);
			} else {
				part(0, 0);
				put(14, 2, "h");
			}
		},
		description:
			"A glossy spoonful of berry jam plops onto the clotted cream and scatters sweet sparkles.",
	},
	{
		profile: {
			name: "Flan",
			trait: "Caramel pudding",
			accent: "#ffd25a",
			shade: "#c97e2e",
			eyes: "#fff099",
			personality: "Bouncy",
			actions: "dance hop wink",
			hello: "wave",
			tap: "dance",
			signature: "Custard wobble",
			badge: "rr.r/oooo",
			lift: wobbleLift,
		},
		head: {
			neutral: ".c....c./cc....cc/......../.c....c./..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[
					5,
					4,
					".....kkkkkkkkkkkk...../...kkttttttttttttkk.../..kthllttttttttttttk../.kthlttttttttttttttrk./.ktttttttttttttttrrrk./ktttttrrtttttrrttttrrk/ktttkkrrktttkrrkkttrrk/.kk..krrk.kk.krrk.kkk./......kk......kk......",
				],
				[
					4,
					12,
					"....khyaaa/...khyaaaa/..khyk/..kyyk/..kak/..kak/..kak/..kak/...kdk/...kdk/.kkwtttttttt/khwwwttttttt/.kwwbbbbbbbb/..kkkkkkkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put, part }) {
			const tilt = Math.round(2.2 * Math.sin((f * Math.PI) / 7) * (1 - f / 46));
			const dip = beat && f > 4 && f < 34 ? 1 : 0;
			part(tilt, dip);
			if (f >= 4 && f <= 34) {
				put(2, 7 + beat, ".w/w./.w", true);
				put(Math.max(8, Math.min(19, 11 + tilt)), 6 + dip, "hh");
				put(3, 18 + beat, "y", true);
			}
		},
		description:
			"The glossy caramel cap jiggles side to side as sweet highlights shimmer across the custard.",
	},
	{
		profile: {
			name: "Cocoa",
			trait: "Hot chocolate",
			accent: "#8c4d3b",
			shade: "#4e2726",
			eyes: "#ffd88a",
			personality: "Toasty",
			actions: "coffee nap love",
			hello: "send",
			tap: "love",
			signature: "Mallow float",
			badge: "w.w./o..o",
		},
		head: {
			neutral: "......../cc....cc/cc....cc/......../..cccc..",
			shell: "round",
			moving: 2,
			gear: [
				[
					6,
					9,
					".kkkkkkkkkkkkkkkkkk./khwwwwwwwwwwwwwwwwbk/kwwttttttttttttttbbk/kbbbbbbbbbbbbbbbbbbk",
				],
				[23, 13, "kkkkk./khhadk/kkkddk/...kdk/...kdk/...kdk/..kddk/.kddk./kkkk.."],
				[
					8,
					4,
					".....kkkk....../....khywwk...../.kkkkywwwwk.kkk/khywkwwwwwkkhwwk/kwwwkwwbwwkkwwwk/.kkkkkkkkkkkkkk.",
				],
			],
		},
		animate({ f, beat, put, part }) {
			const bob = Math.round(Math.sin(f / 3));
			part(0, Math.min(0, -Math.abs(bob)));
			if (f >= 5 && f <= 33) {
				put(12, Math.max(2, 3 - (beat ? 1 : 0)), ".kkkk./khywwk/kwwwwk/kwwbwk/.kkkk.");
				put(10 + beat, 10, "l..l", true);
				for (let i = 0; i < 2; i++) {
					const t = (f + i * 8) % 16;
					put(7 + i * 14 + (t % 2), Math.max(0, 7 - Math.floor(t * 0.45)), t < 8 ? ".h/w." : "w");
				}
			}
		},
		description:
			"Toasted marshmallows bob along the cocoa rim as warm curls of steam drift from the mug.",
	},
	{
		profile: {
			name: "Bagel",
			trait: "Sesame bagel",
			accent: "#d98e46",
			shade: "#944f28",
			eyes: "#ffe999",
			personality: "Toasty",
			actions: "hop walk nod",
			hello: "wave",
			tap: "excited",
			signature: "Toasty flip",
			badge: "w.w./oooo",
		},
		head: {
			neutral: "c.c..c.c/cc....cc/......../..cccc../........",
			shell: "round",
			moving: 0,
			gear: [
				[
					4,
					3,
					"......kkkkkkkkkkkk....../....kkhhawwaaawaaakk..../...khaaawaaaaaaawaadk.../..khwaaaakkkkkkaaaadk../.khwaaaak......kaaaadk./.kaaaaaak......kaaaadk./.kaaaawadkkkkkkdaaaadk./..kddddaaaaaaaaaadddk../...kddddddddddddddddk.../....kkkkkkkkkkkkkkkk....",
				],
				[6, 14, ".khk/khwk/kwwk/kwwk/kwbk/kwbk/.kbk/.kbbk/..kddaaaaa/...kdddddd/....kkkkkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			if (f < 8) {
				part(0, -1);
				put(9, 13, beat ? "y..y" : ".yy.", true);
			} else if (f < 11) {
				put(
					6,
					2,
					"....kkkkkkkkkk..../..kkhhawwaaadkk.../khwaaaakkkkaaaadk./.kddddaaaaaddddk../..kkkkkkkkkkkkk...",
				);
				put(4, 5, "w/y", true);
			} else if (f < 15) {
				put(
					5,
					4,
					".kkkkkkkkkkkkkkkkkkkk./khhawwaaawaaawaaaaddk./kddddddddddddddddddddk/.kkkkkkkkkkkkkkkkkkkk.",
				);
				put(3, 2 + beat, ".y/hw", true);
				put(12 + beat, 1, "w.h.y.w");
			} else if (f < 19) {
				put(
					6,
					2,
					"....kkkkkkkkkk..../..kkhhawwaaadkk.../khwaaaakkkkaaaadk./.kddddaaaaaddddk../..kkkkkkkkkkkkk...",
				);
				put(4, 7, "y/w", true);
			} else if (f < 35) {
				part(0, f < 23 ? 1 : 0);
				if (f < 27) put(3, 12 + beat, ".h/yo", true);
			} else {
				part(0, 0);
			}
		},
		description:
			"The sesame bagel crown pops into a crisp midair flip and lands back on its cream-cheese schmear.",
	},
	{
		profile: {
			name: "Muffin",
			trait: "Blueberry muffin",
			accent: "#e2a856",
			shade: "#9c602e",
			eyes: "#8fb6ff",
			personality: "Plump",
			actions: "hop stretch love",
			hello: "send",
			tap: "excited",
			signature: "Crumb rise",
			badge: "c.c./owwo",
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../..cccc../........",
			shell: "round",
			moving: 1,
			gear: [
				[
					6,
					12,
					"....khhyyy/...khyyyya/..kwk/.kwk/.kuk/.kwk/.kuk/.kwk/..kuk/..kwk/..kwbkwbkw/...kwukwukw/....kkkkkk",
					true,
				],
				[
					3,
					3,
					"........kkkkkkkkkk......../.....kkkhhaaaaaaadkkk...../...kkhhaaaahukaaaaaddkk.../..khaaahukauukaaaaaaaadk../.khaaaauukaaaaaahukaaadk./.kaaaaaaaaaaaaaauukaaaddk/khaaaahukaaaaaaaaaaaaaaddk/kaaaaauukaaaaaaaaaaaaaaddk/kddddddddddddddddddddddddk/.kkkkkkkkkkkkkkkkkkkkkkkk.",
				],
			],
		},
		animate({ f, beat, put, part }) {
			const rise =
				f < 7
					? 0
					: f < 27
						? Math.min(2, Math.floor((f - 5) / 4))
						: Math.max(0, Math.floor((34 - f) / 3));
			part(0, -rise);
			if (rise > 0) {
				put(12, 5 - rise, "h");
				put(20, 6 - rise, beat ? "h" : "u");
				for (let i = 0; i < 3; i++) {
					const t = (f + i * 6) % 18;
					const cx = Math.max(1, 5 - Math.floor(t / 6) + (i % 2));
					const cy = Math.max(0, 9 - Math.floor(t * 0.45) + i * 2);
					put(cx, cy, t < 9 ? "y/h" : "w", true);
				}
			}
		},
		description:
			"The blueberry-studded dome puffs taller above its fluted liner as golden sugar crumbs sparkle.",
	},
	{
		profile: {
			name: "Taco",
			trait: "Crunchy taco",
			accent: "#f0b840",
			shade: "#b36e24",
			eyes: "#7df27e",
			personality: "Zesty",
			actions: "dance hop wave",
			hello: "wave",
			tap: "dance",
			signature: "Salsa bounce",
			badge: "cpcy/oooo",
			lift: tacoHop,
		},
		head: {
			neutral: "cc...cc./cc..c..c/......../..c..c../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					3,
					6,
					".......kkkkkk/....kkkhhaaaa/...khaaaaaaad/..khaaataaaad/.khaaaaaaaaad/.kaaaatkkkkkk/khaaak/kaaaak/kaatak/kaaaak/kaaaak/kadddk/.kdddk/.kdddk/..kddk/..kddk/...kdddaaaaaa/....kdddddddd/.....kkkkkkkk",
					true,
				],
				[
					6,
					3,
					"....kkkk..kkkk..../..kkggmmkkpprrkk../.kggmyyggppyyggmk./kggmprryyggmprrggk/.kkkkkkkkkkkkkkkk.",
				],
			],
		},
		animate({ f, beat, put, part }) {
			const hop =
				f >= 4 && f <= 34
					? Math.min(2, Math.round(2 * Math.abs(Math.sin(((f - 4) * Math.PI) / 15))))
					: 0;
			part(0, -hop);
			if (f >= 6 && f <= 32) {
				put(3 + (f % 2), Math.max(1, 4 - beat), "p/y", true);
				put(7 + beat, 1, "m.y", true);
				put(2, 10 + beat, "g", true);
			}
		},
		description:
			"Crisp lettuce, cheddar, and ruby salsa bounce out of the toasted tortilla arch in a zesty hop.",
	},
	{
		profile: {
			name: "Sushi",
			trait: "Salmon nigiri",
			accent: "#ff7c54",
			shade: "#c44337",
			eyes: "#9bf58a",
			personality: "Zingy",
			actions: "hop sneeze proud",
			hello: "wave",
			tap: "excited",
			signature: "Wasabi zing",
			badge: "owow/wwww",
		},
		head: {
			neutral: "ccc..ccc/.c....c./......../..c..c../...cc...",
			shell: "square",
			moving: 1,
			gear: [
				[
					6,
					11,
					"....kkwwww/...khwwwww/..khwwwwww/.khk/khwk/kwwk/kwwk/kwwk/kwwk/kwbk/kwbk/.kwwwwwwww/.kttllllll/..kkkkkkkk",
					true,
				],
				[
					3,
					4,
					"......kkkkkkkkkkkkkk....../...kkkhhaawaaawaaaddkkk.../..khaaawaaaawaaaawaaaadk../.khawaaaawaaaawaaaawaaadk./khaaaaawaaaawaaaawaaaaaadk/kdaaaawaaaawaaaawaaaaaaadk/kdddaaaaawaaaawaaaawaaaadk/.kkddddddddddddddddddddkk./...kkkkkkkkkkkkkkkkkkkk...",
				],
			],
		},
		animate({ f, beat, put, part }) {
			const pop = f < 8 ? -1 : f < 29 ? -2 : f < 34 ? -1 : 0;
			part(0, pop);
			if (f >= 4 && f <= 33) {
				put(13, 10, ".kkkk./kghmgk/kggggk/.kkkk.");
			}
			if (f >= 8 && f <= 28) {
				const spread = Math.min(2, Math.floor((f - 8) / 4));
				put(Math.max(0, 2 - spread), 3 + beat, ".m/mh/m.", true);
				put(Math.max(0, 3 - spread), 13 - beat, "g.h", true);
				put(15, 9 - beat, "hh");
			}
		},
		description:
			"The salmon fillet pops upward to reveal a bright dab of wasabi that fires zesty mint sparks.",
	},
];
