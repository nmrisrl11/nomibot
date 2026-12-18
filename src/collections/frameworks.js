export const frameworksBots = [
	{
		profile: {
			name: "Nucleus",
			trait: "React",
			accent: "#35ddee",
			shade: "#177491",
			eyes: "#88fcff",
			personality: "Inventive",
			actions: "look type dance",
			hello: "send",
			tap: "excited",
			signature: "Atom spin",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[10, 6, "..cc....cc/.cuuccccuuc/.c..cyyc..c/..cccyyccc/.c..cccc..c/.cuu....uuc/..cc....cc"],
			],
		},
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) {
				const a = f * 0.3 + i * 2;
				put(15 + Math.round(9 * Math.cos(a)), 7 + Math.round(5 * Math.sin(a)), "cc/cc");
			}
		},
	},
	{
		profile: {
			name: "Sprig",
			trait: "Vue",
			accent: "#54ce8d",
			shade: "#237456",
			eyes: "#a0ffc8",
			personality: "Optimistic",
			actions: "love wave hop",
			hello: "send",
			tap: "love",
			signature: "Twin growth",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[12, 8, "kk....kk/kga..agk/.kgkkgk/..kaak/...kk"],
			],
		},
		animate({ pulse, put }) {
			put(9 - pulse, 9 - pulse, "ggg/ghgg/.ggg/..g", true);
		},
	},
	{
		profile: {
			name: "Angle",
			trait: "Angular",
			accent: "#fd5458",
			shade: "#99273c",
			eyes: "#ffac86",
			personality: "Commanding",
			actions: "proud inspect nod",
			hello: "wave",
			tap: "excited",
			signature: "Red rampart",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[12, 5, "...kk/...kk/.kaaaak/kaahhaak/kahaahak/khaddahk/.kaddak/..kddk"],
			],
		},
		animate({ pulse, put }) {
			put(7 - pulse, 10 - pulse, "..p/.p/p/p/p/p/.p/..p", true);
		},
	},
	{
		profile: {
			name: "Stitch",
			trait: "Svelte",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Nimble",
			actions: "dance wink hop",
			hello: "hide",
			tap: "wink",
			signature: "Loop stitch",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[12, 6, "..aaaaa/.aahhha/aaa..aa/.aaaaa/aa..aaa/ahhhaa./aaaaa"],
			],
		},
		animate({ f, beat, put }) {
			put(8 + (f % 13), 5 + beat, "..w/.w/w");
			put(7, 7 + beat, "o.o.o.o.o.o.o.o.o");
		},
	},
	{
		profile: {
			name: "Page",
			trait: "Next.js",
			accent: "#f7efdd",
			shade: "#737386",
			eyes: "#fff7e4",
			personality: "Driven",
			actions: "type inspect proud",
			hello: "wave",
			tap: "wink",
			signature: "Page portal",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[12, 7, "kkkkkkkk/kwhhkwdk/kwhhkwdk/kwhhkwdk/kwwwkwdk/kkkkkkkk"],
			],
		},
		animate({ pulse, put }) {
			put(10 + pulse * 2, 3, "wh/hh/hh/hh/hh/wh");
			put(6 - pulse, 5, ".w/w/w/w/.w", true);
		},
	},
	{
		profile: {
			name: "Dune",
			trait: "Nuxt",
			accent: "#54ce8d",
			shade: "#237456",
			eyes: "#a0ffc8",
			personality: "Calm",
			actions: "look shy nap",
			hello: "wave",
			tap: "dance",
			signature: "Summit rise",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[11, 7, "...kk/...kak/..khakk/.khadkak/khaakhaak/kkkkkkkkk"],
			],
		},
		animate({ pulse, put }) {
			put(6, 10 - pulse, "...m/..mg/.mgg/mggg", true);
		},
	},
	{
		profile: {
			name: "Aster",
			trait: "Astro",
			accent: "#b182ff",
			shade: "#6041a8",
			eyes: "#e5c0ff",
			personality: "Adventurous",
			actions: "hop walk dance",
			hello: "send",
			tap: "excited",
			signature: "Rocket boots",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[12, 6, "...kk/..kwwk/..kcck/.kwwwwk/.kwddwk/kwwddwwk/kkoyyokk"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(0, -pulse);
			put(13, 10 - pulse + beat, "oy..yo/.y..y");
			put(5, 18 + pulse, ".o/yy/.o", true);
		},
	},
	{
		profile: {
			name: "Forge",
			trait: "Laravel",
			accent: "#fd5458",
			shade: "#99273c",
			eyes: "#ffac86",
			personality: "Industrious",
			actions: "proud nod type",
			hello: "wave",
			tap: "excited",
			signature: "Step forge",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[12, 6, ".....kkk/.....kak/...kkkdk/...kaddk/.kkkdddk/.kaadddk/kkkkkkkk"],
			],
		},
		animate({ pulse, beat, put }) {
			put(8 + pulse, 1 + pulse, "wwwww/bbbbw/..t/..t/..t");
			put(5, 9 - beat, "y/.o", true);
		},
	},
	{
		profile: {
			name: "Biscuit",
			trait: "Django",
			accent: "#54ce8d",
			shade: "#237456",
			eyes: "#a0ffc8",
			personality: "Sensible",
			actions: "inspect nod look",
			hello: "wave",
			tap: "wink",
			signature: "Cookie lock",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[12, 6, "..tttt/.tllktt/tlklllt/tlllklt/tlklllt/.tlllt/..tttt"],
			],
		},
		animate({ pulse, put }) {
			put(10 + pulse, 5, "m/m/m/m/m/m/m", true);
			put(10, 8, "mmmmmmmmmmmm");
		},
	},
	{
		profile: {
			name: "Track",
			trait: "Ruby on Rails",
			accent: "#fd5458",
			shade: "#99273c",
			eyes: "#ffac86",
			personality: "Determined",
			actions: "walk wave nod",
			hello: "hide",
			tap: "wink",
			signature: "Rail ride",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[11, 8, "k.k.k.k.k/rrrrrrrrr/kwkwkwkwk/rrrrrrrrr/k.k.k.k.k"],
			],
		},
		animate({ f, put }) {
			put(3 + (f % 21), 4, "ppp/ppp.p/ppppp/k..k");
		},
	},
	{
		profile: {
			name: "Boot",
			trait: "Spring Boot",
			accent: "#54ce8d",
			shade: "#237456",
			eyes: "#a0ffc8",
			personality: "Dependable",
			actions: "stretch proud wave",
			hello: "send",
			tap: "excited",
			signature: "Spring leaf",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[12, 6, "...gggg/..ghhg/.ghgg/gggg/.gaak/.kwwkk/.kaaaak"],
			],
		},
		animate({ pulse, put, part }) {
			part(0, -pulse);
			put(14, 11 - pulse, "ggg/..g/ggg/g/ggg");
		},
	},
	{
		profile: {
			name: "Blink",
			trait: "Express.js",
			accent: "#f7efdd",
			shade: "#737386",
			eyes: "#fff7e4",
			personality: "Direct",
			actions: "walk dance wink",
			hello: "send",
			tap: "love",
			signature: "Fast route",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[
					8,
					8,
					"kkkk..kkkk..kkkk/kcck..kwwk..kcck/kkkk..kkkk..kkkk/..k.....k.....k/..kkkkkkkkkkkkk",
				],
			],
		},
		animate({ f, beat, put }) {
			put(4 + (f % 22), 6, "..c/ccc/..c");
			put(8, 10 - beat, "m.....m.....m");
		},
	},
	{
		profile: {
			name: "Flask",
			trait: "Flask",
			accent: "#42e5bb",
			shade: "#176f6b",
			eyes: "#8fffe6",
			personality: "Experimental",
			actions: "inspect look nod",
			hello: "hide",
			tap: "wink",
			signature: "Bubble test",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[12, 6, "..kkkk/...ww/...ww/..whhw/.wmmmmw/wmmmmmmw/.kkkkkk"],
			],
		},
		animate({ pulse, beat, put }) {
			put(10 + pulse, 6 - pulse, ".m/m.m/.m");
			put(18 + beat, 7 - pulse, "mm/mm");
		},
	},
	{
		profile: {
			name: "Quark",
			trait: "Quarkus",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Intense",
			actions: "hop shake debug",
			hello: "wave",
			tap: "excited",
			signature: "Core collapse",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[12, 6, "..uuu/.u...u/u..p..u/u.ppp.u/u..p..u/.u...u/..uuu"],
			],
		},
		animate({ pulse, beat, put }) {
			put(5 + 2 * pulse, 6, ".u/u/u/.u", true);
			put(15, 7 - beat, "hh/hh");
		},
	},
	{
		profile: {
			name: "Plume",
			trait: "Phoenix",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Resilient",
			actions: "dance hop proud",
			hello: "send",
			tap: "excited",
			signature: "Rekindle",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[12, 6, "...o/...oo/.o.oyo/.oyyyo/oywwyyo/oywwyyo/.ooooo"],
			],
		},
		animate({ pulse, beat, put }) {
			put(8 - pulse, 8 - pulse, "o/yo/oyo/.oyo/..oy", true);
			put(15, 5 - beat, "yy/ww");
		},
	},
	{
		profile: {
			name: "Sail",
			trait: "Tailwind CSS",
			accent: "#35ddee",
			shade: "#177491",
			eyes: "#88fcff",
			personality: "Breezy",
			actions: "walk dance stretch",
			hello: "wave",
			tap: "dance",
			signature: "Wind weave",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[12, 6, ".k/.ka/.kaa/.kaaa/.kaaaa/.kaaaaa/kkkkkkkk"],
			],
		},
		animate({ f, beat, put }) {
			put(2 + (f % 12), 3 + beat, "..ccc/cc...cc");
			put(12 + (f % 10), 10 - beat, "..uu/uu..uu");
		},
	},
	{
		profile: {
			name: "Kite",
			trait: "Flutter",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Buoyant",
			actions: "hop dance catch",
			hello: "send",
			tap: "love",
			signature: "Kite lift",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			moving: 1,
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[12, 6, "...u/..uhc/.uhccc/ucccccu/.cccuu/..ccu/...u"],
			],
		},
		animate({ pulse, put, part }) {
			part(pulse, -pulse);
			put(12 + pulse, 11 - pulse, "..w/.w/w/.u");
		},
	},
	{
		profile: {
			name: "Hopper",
			trait: "React Native",
			accent: "#35ddee",
			shade: "#177491",
			eyes: "#88fcff",
			personality: "Acrobatic",
			actions: "hop walk stretch",
			hello: "hide",
			tap: "wink",
			signature: "Screen hop",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[11, 8, "kkkk..kkkk/kcuk..kuck/kcuk..kuck/kcuk..kuck/kwkk..kkwk"],
			],
		},
		animate({ pulse, put }) {
			put(10 + pulse * 2, 7 - pulse, ".m/mmm/m.m");
		},
	},
	{
		profile: {
			name: "Nest",
			trait: "NestJS",
			accent: "#fd5458",
			shade: "#99273c",
			eyes: "#ffac86",
			personality: "Nurturing",
			actions: "love catch shy",
			hello: "wave",
			tap: "dance",
			signature: "Egg cradle",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[12, 6, "...ww/..whhw/..wwww/p.wwww.p/rppppppr/.rrrrrr/..rrrr"],
			],
		},
		animate({ pulse, beat, put }) {
			put(7 + pulse, 8 - beat, "p/.pp/..rrr", true);
			put(15, 6 - pulse, "pp/pp");
		},
	},
	{
		profile: {
			name: "Turbo",
			trait: "FastAPI",
			accent: "#42e5bb",
			shade: "#176f6b",
			eyes: "#8fffe6",
			personality: "Competitive",
			actions: "hop walk proud",
			hello: "wave",
			tap: "excited",
			signature: "Speed gate",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[12, 6, ".mmmmmm/mm....mm/m..ww..m/m.ww...m/m..www.m/mm..w.mm/.mmmmmm"],
			],
		},
		animate({ f, beat, put }) {
			put(1 + (f % 24), 4, "...m/mmmmm/...m");
			put(3, 9 - beat, "m.m", true);
		},
	},
];
