export const devtoolsBots = [
	{
		profile: {
			name: "Fork",
			trait: "Git",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Exploratory",
			actions: "walk hop look",
			hello: "wave",
			tap: "wink",
			signature: "Branch merge",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[12, 6, "oo....oo/oo....oo/.o....o/..o..o/...oo/...oo/...oo"],
			],
		},
		animate({ pulse, beat, put }) {
			put(9 + pulse, 3 + pulse, "ww/ww", true);
			put(15, 9 - beat, "yy/yy");
		},
	},
	{
		profile: {
			name: "Octet",
			trait: "GitHub",
			accent: "#f7efdd",
			shade: "#737386",
			eyes: "#fff7e4",
			personality: "Collaborative",
			actions: "wave love look",
			hello: "send",
			tap: "excited",
			signature: "Pull approval",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[12, 7, "kk....kk/kwwwwwwk/kwwkkwwk/.wwwwww/..kwwk/.w.ww.w"],
			],
		},
		animate({ pulse, beat, put }) {
			put(7 - pulse, 7 - beat, "www/..w/..ww", true);
			put(14, 4, "...m/m.m/.m");
		},
	},
	{
		profile: {
			name: "Pounce",
			trait: "GitLab",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Agile",
			actions: "hop catch proud",
			hello: "send",
			tap: "love",
			signature: "Pipeline leap",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			moving: 1,
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[12, 7, "o......o/oo....oo/oyooooyo/.oyrryo/..oyyo/...oo"],
			],
		},
		animate({ pulse, put, part }) {
			part(pulse - 2, -pulse);
			put(7, 11, "ggg....yyy....ggg");
		},
	},
	{
		profile: {
			name: "Cargo",
			trait: "Docker",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Hardworking",
			actions: "catch love stretch",
			hello: "hide",
			tap: "wink",
			signature: "Box balance",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			moving: 1,
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[11, 7, "....uuu/.uuuuwu/.uwuuuu/uuuuuuuuu/uwuuwuuwu/uuuuuuuuu"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(beat, -pulse);
			put(11 - beat, 11 - pulse, "uuuuuuuuuu/uwuuwuuwuu");
		},
	},
	{
		profile: {
			name: "Skipper",
			trait: "Helm",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Confident",
			actions: "proud look wave",
			hello: "send",
			tap: "excited",
			signature: "Wheel turn",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[12, 6, "...ww/.uuwwuu/.u.ww.u/wwwuuwww/.u.ww.u/.uuwwuu/...ww"],
			],
		},
		animate({ f, put }) {
			for (let i = 0; i < 4; i++) {
				const a = f * 0.3 + i * 1.57;
				put(15 + Math.round(6 * Math.cos(a)), 7 + Math.round(6 * Math.sin(a)), "ww/ww");
			}
		},
	},
	{
		profile: {
			name: "Slate",
			trait: "VS Code",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Flexible",
			actions: "type nod inspect",
			hello: "wave",
			tap: "excited",
			signature: "Pane swap",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[11, 8, "uuuuuuuuu/uhhuhhhhu/uhhuhhhhu/uhhuhhhhu/uuuuuuuuu"],
			],
		},
		animate({ pulse, beat, put }) {
			put(10 + pulse * 2, 6, "u/u/u/u/u");
			put(11, 7 - beat, "cc....cc");
		},
	},
	{
		profile: {
			name: "Modal",
			trait: "Neovim",
			accent: "#54ce8d",
			shade: "#237456",
			eyes: "#a0ffc8",
			personality: "Quiet",
			actions: "type wink debug",
			hello: "hide",
			tap: "wink",
			signature: "Mode switch",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[12, 7, "gg....uu/ggg...uu/ggug..uu/gg.uu.uu/gg..uuuu/gg....uu"],
			],
		},
		animate({ f, beat, put }) {
			put(10 + (f % 9), 10, beat ? "mmm" : "uuu");
			put(8, 6 + beat, "g/g", true);
		},
	},
	{
		profile: {
			name: "Jet",
			trait: "JetBrains",
			accent: "#ff73a1",
			shade: "#ac3061",
			eyes: "#ffd0ec",
			personality: "Brilliant",
			actions: "debug proud hop",
			hello: "wave",
			tap: "excited",
			signature: "Debug beam",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[12, 7, "pppppppp/pkkkkkkp/okwhkkko/okkwkkko/ykwhhhky/yyyyyyyy"],
			],
		},
		animate({ f, beat, put }) {
			put(6 + (f % 19), 4, "y/p/v/u/c/m");
			put(6, 10 - beat, "pp", true);
		},
	},
	{
		profile: {
			name: "Courier",
			trait: "Postman",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Outgoing",
			actions: "wave walk wink",
			hello: "hide",
			tap: "wink",
			signature: "Request reply",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[12, 8, ".oooooo/owoooowo/oowoowoo/ooowwooo/.oooooo"],
			],
		},
		animate({ pulse, put }) {
			put(4 + pulse * 4, 6, "wwwww/wooww/wwwww");
			put(25 - pulse * 4, 3, "mm/m");
		},
	},
	{
		profile: {
			name: "Lensy",
			trait: "Chrome DevTools",
			accent: "#35ddee",
			shade: "#177491",
			eyes: "#88fcff",
			personality: "Observant",
			actions: "look inspect type",
			hello: "wave",
			tap: "dance",
			signature: "Pixel zoom",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[12, 6, "..kkkk/.khuuuk/.kuuuyk/.kuuuuk/..kkkk/......k/.......k"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(-pulse, -beat);
			put(17 + pulse, 9 - pulse, "yyy/yhy/yyy");
		},
	},
	{
		profile: {
			name: "Crate",
			trait: "npm",
			accent: "#fd5458",
			shade: "#99273c",
			eyes: "#ffac86",
			personality: "Busy",
			actions: "catch dance wave",
			hello: "wave",
			tap: "excited",
			signature: "Unpack",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[
					9,
					5,
					"kk..........kk/kppk......kppk/.kppkkkkkkppk/..krrrrrrrrk/..kpwwwpwwpk/..kpwpwpwwpk/..kpwpwppppk/..kkkkkkkkkk",
				],
			],
		},
		animate({ pulse, put }) {
			for (let i = 0; i < 3; i++) put(14 + (i - 1) * pulse * 2, 6 - pulse + (i % 2), "ppp/pwp/ppp");
		},
	},
	{
		profile: {
			name: "Skein",
			trait: "Yarn",
			accent: "#35ddee",
			shade: "#177491",
			eyes: "#88fcff",
			personality: "Crafty",
			actions: "type inspect nod",
			hello: "send",
			tap: "excited",
			signature: "Thread chain",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[12, 7, "..cccc/.chchcc/ccchhccc/cchcchcc/.cchccc/..cccc"],
			],
		},
		animate({ pulse, beat, put }) {
			for (let i = 0; i < 4; i++)
				put(5 + i * 5, 7 + (i % 2 ? beat : -beat) - pulse, ".cc/c..c/.cc");
		},
	},
	{
		profile: {
			name: "Bun",
			trait: "Bun",
			accent: "#f7efdd",
			shade: "#737386",
			eyes: "#fff7e4",
			personality: "Cheerful",
			actions: "hop dance type",
			hello: "send",
			tap: "love",
			signature: "Oven sprint",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			moving: 1,
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[11, 6, "....kk/...kllk/..kwwllk/.kwwhhhwk/kwwhwhwhwk/kllllllllk/.kkkkkkkk"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(pulse, -pulse);
			put(4, 8 - beat, "wwwww/..ww/wwww");
		},
	},
	{
		profile: {
			name: "Latch",
			trait: "pnpm",
			accent: "#ffcb41",
			shade: "#c6791c",
			eyes: "#fff0a1",
			personality: "Frugal",
			actions: "nod inspect sit",
			hello: "wave",
			tap: "wink",
			signature: "Store link",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[12, 8, "yy.yy.yy/yy.yy.yy/..kkkk/ss.yy.ss/ss.yy.ss"],
			],
		},
		animate({ pulse, beat, put }) {
			put(6 + pulse, 6, "y/.y/..y", true);
			put(14, 8 - beat, "yyyy/ywwy/yyyy");
		},
	},
	{
		profile: {
			name: "Whisk",
			trait: "Vite",
			accent: "#b182ff",
			shade: "#6041a8",
			eyes: "#e5c0ff",
			personality: "Electric",
			actions: "dance shake hop",
			hello: "wave",
			tap: "dance",
			signature: "Turbine bolt",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[12, 7, "vv....vv/.vvyvvv/.vyyyvv/..vyyv/...yv/...y"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(beat, -pulse);
			put(12 + pulse, 6 - beat, "..y/.yy/yyyy/.y/y");
			put(7 - pulse, 8, "v/vv", true);
		},
	},
	{
		profile: {
			name: "Bundle",
			trait: "Webpack",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Thorough",
			actions: "type inspect catch",
			hello: "wave",
			tap: "wink",
			signature: "Module cube",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[
					11,
					4,
					"....cc/..ccwwcc/ccwwwwwwcc/cuccwwccuc/cuuuccuuuc/cuuuccuuuc/cuuuccuuuc/.ccuccucc/...cccc",
				],
			],
		},
		animate({ pulse, beat, put }) {
			put(4 + pulse * 2, 4 + pulse, "ccc/cuc/ccc", true);
			put(15, 5 - beat, "ww/ww");
		},
	},
	{
		profile: {
			name: "Gale",
			trait: "Turborepo",
			accent: "#fd5458",
			shade: "#99273c",
			eyes: "#ffac86",
			personality: "Relentless",
			actions: "walk shake hop",
			hello: "wave",
			tap: "dance",
			signature: "Task rings",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[12, 6, "..pppp/.p....p/p..uu..p/p.u..u.p/p..uu..p/.p....p/..pppp"],
			],
		},
		animate({ f, put }) {
			for (let i = 0; i < 2; i++) {
				const a = f * (i + 1) * 0.2;
				put(
					15 + Math.round((6 + i * 3) * Math.cos(a)),
					7 + Math.round(5 * Math.sin(a)),
					i ? "pp/pp" : "uu/uu",
				);
			}
		},
	},
	{
		profile: {
			name: "Tick",
			trait: "ESLint",
			accent: "#b182ff",
			shade: "#6041a8",
			eyes: "#e5c0ff",
			personality: "Conscientious",
			actions: "debug inspect type",
			hello: "wave",
			tap: "wink",
			signature: "Lint stamp",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			moving: 1,
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[12, 7, "..vvvv/.vuuuuv/vu....uv/vu....uv/.vuuuuv/..vvvv"],
			],
		},
		animate({ pulse, put, part }) {
			part(0, Math.min(3, pulse));
			put(13, 6 + pulse, "....m/...mm/m.mm/.mm");
		},
	},
	{
		profile: {
			name: "Trace",
			trait: "Sentry",
			accent: "#ff73a1",
			shade: "#ac3061",
			eyes: "#ffd0ec",
			personality: "Watchful",
			actions: "look debug inspect",
			hello: "hide",
			tap: "wink",
			signature: "Fault trace",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[12, 8, "...pp/..p..p/.p.pp.p/p.p..p.p/pp....pp"],
			],
		},
		animate({ pulse, put }) {
			put(9 + pulse * 3, 3 + pulse * 2, ".p/yhy/.p");
			put(10, 5, "p/.p/..p/...p");
		},
	},
	{
		profile: {
			name: "Scope",
			trait: "Playwright",
			accent: "#54ce8d",
			shade: "#237456",
			eyes: "#a0ffc8",
			personality: "Theatrical",
			actions: "dance wave proud",
			hello: "send",
			tap: "love",
			signature: "Scene test",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[11, 8, "gggg.pppp/gkgg.pkpp/gggg.pppp/gkkg.pkkp/.gg...pp"],
			],
		},
		animate({ f, beat, put }) {
			put(8, 4, "wwwwwwwwwwwwwwww/w..............w");
			for (let i = 0; i < 3; i++) if (f > i * 4) put(10 + i * 5, 7 - beat, "..m/mm");
		},
	},
];
