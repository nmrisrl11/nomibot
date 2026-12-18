export const languageBots = [
	{
		profile: {
			name: "Jolt",
			trait: "JavaScript braces",
			accent: "#ffe247",
			shade: "#c88718",
			eyes: "#fff785",
			personality: "Impulsive",
			actions: "hop dance shake",
			hello: "wave",
			tap: "excited",
			signature: "Brace storm",
			badge: "y..y/oyyo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[5, 5, "..kkk/.khy/.kay/kay/.kay/.kdy/..kk", true],
				[12, 2, "....kkk/...kyyk/..kyyk/.kyyyyk/kkkyyk/..kyk/.kyk/.kk"],
			],
		},
		animate({ f, beat, put }) {
			put(
				7,
				6,
				beat
					? "..hh.....hh/.h..h...h..h/h....hhh....hhhhhh"
					: ".....hhh....hhh/...hh...h..h...hh/hhh......hh......h",
			);
			put(3 + (f % 4), 3 + beat, "y", true);
		},
	},
	{
		profile: {
			name: "Tys",
			trait: "TypeScript shield",
			accent: "#398ee8",
			shade: "#18458d",
			eyes: "#94eaff",
			personality: "Exacting",
			actions: "inspect nod debug",
			hello: "wave",
			tap: "wink",
			signature: "Type guard",
			badge: "ocoo/ooco",
		},
		head: {
			neutral: ".cc..cc/.cc..cc//...cc",
			shell: "square",
			moving: 1,
			gear: [
				[9, 9, "kkkkkkk/khaaaaa/kaadddd/kdddddd/kkk", true],
				[
					11,
					4,
					"kkkkkkkkkk/khaaaaaadk/kaaaaaaadk/kaaaaaaadk/.kaaaaadk/.kdaaaddk/..kdaadk/...kddk/....kk",
				],
			],
		},
		animate({ pulse, put, part }) {
			part(0, -pulse);
			if (pulse > 1) put(13, 6 - pulse, ".....h/....hh/h..hh/.hhh/..h");
		},
	},
	{
		profile: {
			name: "Pip",
			trait: "Python coils",
			accent: "#448bc1",
			shade: "#24467c",
			eyes: "#ffe074",
			personality: "Inquisitive",
			actions: "look wave hop",
			hello: "send",
			tap: "love",
			signature: "Ribbon weave",
			badge: "ooyy/yyoo",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			gear: [
				[8, 5, ".kkkkkk/.khuaak/.kakaaak/kkdddaak/kyaaakk/khyydkk/kyyyyddk/.kkkkkkk"],
				[16, 5, "..kkkkk/.khyyyk/kyyykyk/kyydddkk/.kkyaaak/.kyaahak/kddaaaak/kkkkkkk"],
			],
		},
		animate({ f, put }) {
			for (let i = 0; i < 16; i++) {
				const y = Math.round(2 * Math.sin((i + f) * 0.55));
				put(8 + i, 4 + y, "u/u");
				put(8 + i, 4 - y, "y/y");
			}
		},
	},
	{
		profile: {
			name: "Oxide",
			trait: "Rust gears",
			accent: "#ee8347",
			shade: "#993e29",
			eyes: "#ffc377",
			personality: "Protective",
			actions: "proud inspect catch",
			hello: "wave",
			tap: "wink",
			signature: "Gear spin",
			badge: ".oo./oyyo",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "square",
			gear: [
				[3, 12, "..kkk/.kaadk/kaaaadk/kadydak/kaaaadk/.kdddk/..kkk", true],
				[
					10,
					3,
					"....kkkk/.kkkaaaakkk/.kaahhaaaak/.kaakkkkaak/kadkbyybkdak/kadkbyybkdak/.kaakkkkaak/.kdaaaaaadk/.kkkddddkkk/....kkkk",
				],
			],
		},
		animate({ f, beat, put }) {
			for (let i = 0; i < 8; i++) {
				const a = ((f + i * 5) * Math.PI) / 20;
				put(15 + Math.round(6 * Math.cos(a)), 7 + Math.round(5 * Math.sin(a)), "ay/aa/dd");
			}
			put(1, 10 + beat, "y/.o", true);
		},
	},
	{
		profile: {
			name: "Rill",
			trait: "Go goggles",
			accent: "#40cbd8",
			shade: "#197c9b",
			eyes: "#a0fffa",
			personality: "Restless",
			actions: "walk hop look",
			hello: "hide",
			tap: "excited",
			signature: "Goroutine race",
			badge: "coco/ococ",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "round",
			gear: [
				[5, 6, ".kkkk/khaadk/kawwwk/kawkwk/.kdddk/..kkk", true],
				[13, 11, "kwwwwk/kddddk"],
				[14, 22, "khhk/kwwk/kkkk"],
			],
		},
		animate({ f, beat, put }) {
			const x = (f * 2) % 24;
			put(2 + x, 1, beat ? ".uu/uuu/.u/u.u" : ".uu/uuu/.u/uu");
			put(27 - x, 6, beat ? ".mm/mmm/.m/mm" : ".mm/mmm/.m/m.m");
		},
	},
	{
		profile: {
			name: "Roast",
			trait: "Java mug",
			accent: "#d95039",
			shade: "#88353a",
			eyes: "#7aeaff",
			personality: "Steadfast",
			actions: "coffee type yawn",
			hello: "send",
			tap: "shy",
			signature: "Steam curl",
			badge: ".ww./ooow",
		},
		head: {
			neutral: "cc....cc/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[
					9,
					6,
					"kkkkkkkkkkkk/kwhhhhhhhhwkkkk/kwttttttttwk..k/kwwwwwwwwwwk..k/.kwwwaaawwkkkk/.kbwwaawwbk/..kbbbbbbk/...kkkkkk",
				],
				[7, 12, "kwwwwwwww/kdddddddd", true],
			],
		},
		animate({ f, put }) {
			for (let i = 0; i < 6; i++) put(12 + Math.round(Math.sin((f + i * 3) / 4)), 6 - i, "w...h");
		},
	},
	{
		profile: {
			name: "Ripple",
			trait: "PHP pearl",
			accent: "#9992e8",
			shade: "#50458f",
			eyes: "#e3c5ff",
			personality: "Talkative",
			actions: "wave wink type",
			hello: "send",
			tap: "dance",
			signature: "Dollar waves",
			badge: ".cc./oooo",
		},
		head: {
			neutral: ".cc..cc/.cc..cc//...cc",
			shell: "round",
			gear: [
				[
					6,
					6,
					"......kkkk/..kkkkhaaa/.khaaaaaaa/khaadddddd/kadkssssss/kadkssssss/kaddkkkkkk/.kdddddddd/..kkkkkkkk",
					true,
				],
			],
		},
		animate({ pulse, put }) {
			put(13, 5, "..h/.hhhh/h.h/.hhh/..h.h/hhhh/..h");
			put(6 - pulse, 5, "..v/.v/v/v/v/.v/..v", true);
		},
	},
	{
		profile: {
			name: "Garnet",
			trait: "Ruby jewel",
			accent: "#eb4160",
			shade: "#991834",
			eyes: "#ffadc0",
			personality: "Elegant",
			actions: "love shy proud",
			hello: "send",
			tap: "love",
			signature: "Facet polish",
			badge: ".pp./poop",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			gear: [
				[
					8,
					4,
					"....kkkk/..kkhhpp/.khhhaap/khaaaaar/kaaaaarr/.kdaaarp/..kdaaar/...kdaar/....kdar/.....kdr/......kk",
					true,
				],
			],
		},
		animate({ f, beat, put }) {
			const x = 7 + Math.round(f * 0.45);
			put(x, 5 + beat, "..h/..h/hhyhh/..h/..h");
			if (f > 22) put(15, 2, ".h/hyh/.h");
		},
	},
	{
		profile: {
			name: "Plus",
			trait: "C++ charges",
			accent: "#5978eb",
			shade: "#2d389a",
			eyes: "#90eeff",
			personality: "Ambitious",
			actions: "proud hop stretch",
			hello: "wave",
			tap: "excited",
			signature: "Operator clash",
			badge: "c.c./o.o.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "square",
			gear: [
				[6, 6, ".kkkkk/kaacaak/kaacaak/kccccck/kaacaak/kaacaak/.kkkkk", true],
				[13, 10, "kkkkkk/khhhhk/kadddk"],
			],
		},
		animate({ pulse, put }) {
			put(2 + pulse * 2, 2, "..c/..c/ccccc/..c/..c", true);
			if (pulse === 4) put(13, 1, "y....y/.h..h/..hh/.hhhh/..hh/.h..h");
		},
	},
	{
		profile: {
			name: "Swoop",
			trait: "Swift feathers",
			accent: "#ff693b",
			shade: "#b33431",
			eyes: "#ffdba0",
			personality: "Daring",
			actions: "hop walk dance",
			hello: "wave",
			tap: "dance",
			signature: "Feather dive",
			badge: "..ww/ww..",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "round",
			moving: 1,
			gear: [
				[6, 7, ".kkk/khwwkk/kahwwwkk/.kaahwwwkk/..kdaahwwk/...kddaaak/....kkkkkk", true],
				[13, 4, "........kk/......kkhk/....kkhwk/..kkhhwk/.khwwkk/khwwk/kwwk/kwk/kk"],
			],
		},
		animate({ pulse, part, put }) {
			part(-pulse, -pulse);
			for (let i = 0; i < 3; i++) put(2 + i * 3, 6 + i * 2 + pulse, "..w/.wo/oo");
		},
	},
	{
		profile: {
			name: "Knot",
			trait: "Kotlin ribbons",
			accent: "#ae72fb",
			shade: "#692fc1",
			eyes: "#ffa0e1",
			personality: "Adaptable",
			actions: "dance catch wink",
			hello: "hide",
			tap: "wink",
			signature: "Ribbon fold",
			badge: "p..o/oppo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[
					6,
					5,
					"kk......kk/kpkk..kkvk/kpppkkvvvk/kppppvvvvk/kappvvvvvk/kavvvppppk/kavvkkpppk/kavk..kkpk/kk......kk",
					true,
				],
				[14, 7, "kkkk/khak/kadk/kkkk"],
			],
		},
		animate({ pulse, put }) {
			for (let i = 0; i < 7; i++) {
				put(4 + pulse * 2 + i, 3 + i, "pp");
				put(26 - pulse * 2 - i, 3 + i, "vv");
			}
		},
	},
	{
		profile: {
			name: "Sharp",
			trait: "C# blades",
			accent: "#9b55da",
			shade: "#522589",
			eyes: "#e6adff",
			personality: "Disciplined",
			actions: "nod inspect proud",
			hello: "wave",
			tap: "wink",
			signature: "Hash lock",
			badge: "ovov/vovo",
		},
		head: {
			neutral: ".cc..cc/.cc..cc//...cc",
			shell: "square",
			gear: [
				[
					8,
					4,
					"......kk/....kkha/..kkhaaa/kkhaaddd/kaddaaaa/kaddaaaa/kaddaaaa/kaddaaaa/kadddddd/kdaaaaaa/kkkkkkkk",
					true,
				],
			],
		},
		animate({ pulse, put }) {
			put(8 + pulse, 3, "cc/cc/cc/cc/cc/cc/cc/cc/cc", true);
			put(5 + pulse, 5, "vvvvvvvvvvvv");
			put(15 - pulse, 8, "vvvvvvvvvvvv");
		},
	},
	{
		profile: {
			name: "Bitty",
			trait: "C memory bank",
			accent: "#99b5cf",
			shade: "#506b98",
			eyes: "#b6f6ff",
			personality: "Pragmatic",
			actions: "type nod sit",
			hello: "hide",
			tap: "shy",
			signature: "Byte stack",
			badge: "owow/wowo",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "square",
			gear: [
				[
					6,
					7,
					".k.k.k.k.k/kkkkkkkkkk/khbbbbbbbb/kassssssss/kasccsccsc/kadddddddd/kkkkkkkkkk",
					true,
				],
				[5, 15, "kk/kb/kb/kk/kb/kb/kk", true],
			],
		},
		animate({ f, put }) {
			for (let i = 0; i < 8; i++) put(4 + i * 3, 3, i <= f / 3 ? "cc/cc/cc" : "bb/bs/bb");
		},
	},
	{
		profile: {
			name: "Moonie",
			trait: "Lua crescent",
			accent: "#5361ca",
			shade: "#30267c",
			eyes: "#fff499",
			personality: "Dreamy",
			actions: "nap look yawn",
			hello: "send",
			tap: "shy",
			signature: "Moon balance",
			badge: ".yy./y...",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			moving: 1,
			gear: [
				[7, 8, ".kkkkkkkk/khhaaaaaa/kaavvvvvv/kadaaaaaa/kkddddddd/.kkkkkkkk", true],
				[11, 4, "...kkkk/..kyykk/.kyyk/khyk/khyk..kk/kyyk..kyk/.kyykkyk/..kyyyk/...kkk"],
			],
		},
		animate({ f, pulse, part, put }) {
			part(Math.round(4 * Math.sin(f * 0.16)), -pulse);
			put(6, 6 - pulse, ".h/hyh/.h", true);
		},
	},
	{
		profile: {
			name: "Plot",
			trait: "R histogram",
			accent: "#4f97db",
			shade: "#35519c",
			eyes: "#bbf2ff",
			personality: "Analytical",
			actions: "inspect look type",
			hello: "hide",
			tap: "wink",
			signature: "Bar rise",
			badge: "..oc/.ooc",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[
					7,
					6,
					".kkkkkkkk/khaaaaaaa/kakkkkkkk/kakssssss/kakssssss/kakkkkkkk/kdddddddd/kkkkkkkkk",
					true,
				],
				[5, 12, "kkk/kck/kkk", true],
			],
		},
		animate({ pulse, put }) {
			put(10, 3, "w/w/w/w/w/w/w/w/wwwwwwwwwwwww");
			for (let i = 0; i < 4; i++)
				for (let j = 0; j < Math.round((pulse * (i + 1)) / 2); j++)
					put(12 + i * 3, 10 - j, i % 2 ? "cc" : "uu");
		},
	},
	{
		profile: {
			name: "Ziggy",
			trait: "Zig lightning",
			accent: "#ffb334",
			shade: "#bf5a14",
			eyes: "#ffe693",
			personality: "Fearless",
			actions: "walk shake hop",
			hello: "wave",
			tap: "excited",
			signature: "Zigzag dash",
			badge: "yy../..yy",
		},
		head: {
			neutral: "cc....cc/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[
					9,
					3,
					".....kkkkkkk/....khhaaak/...khhaaak/..khaaadk/.kaaaaaakkk/kkkkkaaaak/....kaaak/...kaaak/..kaadk/.kaadk/kaakk/kk",
				],
				[4, 12, "kkkk/kyak/.kak/..kk", true],
			],
		},
		animate({ f, put }) {
			const t = f % 20;
			put(t < 10 ? 6 + t * 2 : 44 - t * 2, 1 + Math.floor(t / 2), ".h/yhy/.h");
		},
	},
	{
		profile: {
			name: "Vial",
			trait: "Elixir droplet",
			accent: "#ad75d7",
			shade: "#613485",
			eyes: "#ffc2fa",
			personality: "Resilient",
			actions: "catch love stretch",
			hello: "send",
			tap: "love",
			signature: "Drop reunion",
			badge: ".vv./voov",
		},
		head: {
			neutral: ".cc..cc/.cc..cc//...cc",
			shell: "round",
			moving: 1,
			gear: [
				[8, 9, "kkkkkkkk/khhhhhhh/.kavaaaa/..kddddd/...kkkkk", true],
				[12, 2, "...kk/..khak/..khak/.khvaak/khvvaadk/khvaaadk/kvaaaadk/.kddddk/..kkkk"],
			],
		},
		animate({ pulse, part, put }) {
			if (pulse < 2) part(0, -pulse);
			else put(12 - 2 * pulse, 6 - pulse, "..a/.haa/haaad/vaaad/.ddd", true);
		},
	},
	{
		profile: {
			name: "Chime",
			trait: "Dart fins",
			accent: "#2fc5fe",
			shade: "#146cbd",
			eyes: "#a5fcff",
			personality: "Upbeat",
			actions: "hop catch wave",
			hello: "wave",
			tap: "dance",
			signature: "Target toss",
			badge: "..co/.co.",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			gear: [
				[6, 5, "kk/kuk/khuk/khauk/khauuk/khaauuk/khaaauuk/kdddddddk/kkkkkkkkk", true],
				[13, 10, "..kk/.khuk/khaauk/kddddk"],
			],
		},
		animate({ f, put }) {
			put(23, 2, ".ppppp/pwwwwwp/pwpppwp/pwpwpwp/pwpppwp/pwwwwwp/.ppppp");
			if (f < 25) put(Math.min(21, f + 3), 3, "uu/hhuu/hhhhhu/hhuu/uu");
			else put(25, 4, ".y/yhy/.y");
		},
	},
	{
		profile: {
			name: "Schema",
			trait: "SQL tables",
			accent: "#4cd0a5",
			shade: "#197669",
			eyes: "#fff0a2",
			personality: "Meticulous",
			actions: "debug inspect nod",
			hello: "hide",
			tap: "shy",
			signature: "Row sort",
			badge: "ococ/ococ",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "square",
			gear: [
				[8, 6, "kkkkkkkk/khyyyyyy/kddddddd/kwcckccw/kddddddd/kwcckccw/kddddddd/kkkkkkkk", true],
				[5, 14, "kkk/kak/kdk/kak/kkk", true],
			],
		},
		animate({ pulse, put }) {
			for (let i = 0; i < 4; i++) {
				const x = 9 + i * 4;
				put(x, 6 - pulse, "yyy");
				put(x, 8 - pulse, "ccc");
				put(x + (i % 2 ? 1 : -1) * (4 - pulse), 10 - pulse, "aaa");
			}
		},
	},
	{
		profile: {
			name: "Puck",
			trait: "Bash prompt",
			accent: "#57d980",
			shade: "#26744e",
			eyes: "#a7ff91",
			personality: "Resourceful",
			actions: "type wink debug",
			hello: "hide",
			tap: "wink",
			signature: "Shell script",
			badge: "c.../.cww",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[
					6,
					5,
					"..kkkkkkkk/.khbbbbbbb/kakkkkkkkk/kaksssssss/kakkkkkkkk/kakkkkkkkk/kakkkkkkkk/kakkkkkkkk/kadddddddd/kkkkkkkkkk",
					true,
				],
				[3, 13, ".kkk/kadk/kack/kadk/.kkk", true],
			],
		},
		animate({ f, beat, put }) {
			put(9, 9, "c/.c/c");
			const n = Math.min(3, Math.floor(f / 4));
			for (let i = 0; i < n; i++) put(12 + 2 * i, 10, "m/m");
			if (beat) put(12 + 2 * n, 9, "cc/cc/cc");
		},
	},
];
