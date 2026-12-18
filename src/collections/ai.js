export const aiBots = [
	{
		profile: {
			name: "Muse",
			trait: "ChatGPT",
			accent: "#42e5bb",
			shade: "#176f6b",
			eyes: "#8fffe6",
			personality: "Imaginative",
			actions: "look type love",
			hello: "send",
			tap: "excited",
			signature: "Idea loop",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[12, 7, ".mmmm.mm/m...mm.m/m.mm..mm/mm..mm.m/m.mm...m/mm.mmmm"],
			],
		},
		animate({ pulse, put, part }) {
			part(0, -pulse);
			put(14, 7 - pulse, ".yy/yhhy/.yy/.ww");
		},
	},
	{
		profile: {
			name: "Lilt",
			trait: "Claude",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Thoughtful",
			actions: "nod look coffee",
			hello: "send",
			tap: "love",
			signature: "Amber insight",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[11, 7, ".kkk..kkk/kwhhkkhhwk/kwllwwllwk/kwllwwllwk/kwwwddwwwk/.kkk..kkk"],
			],
		},
		animate({ pulse, put }) {
			put(8 - pulse, 8 - pulse, "o..y/.o/.oy", true);
			put(15, 5 - pulse, "yy/yy");
		},
	},
	{
		profile: {
			name: "Duo",
			trait: "Gemini",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Versatile",
			actions: "dance stretch look",
			hello: "wave",
			tap: "dance",
			signature: "Twin fusion",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[10, 8, "..u.....v/.ucu...vhv/ucccu.vhhhv/.ucu...vhv/..u.....v"],
			],
		},
		animate({ pulse, put }) {
			put(6 + 2 * pulse, 4, ".c/ccc/.c");
			put(23 - 2 * pulse, 4, ".v/vvv/.v");
			if (pulse === 4) put(14, 2, "..h/.hhh/hhhhh/.hhh/..h");
		},
	},
	{
		profile: {
			name: "Codie",
			trait: "OpenAI Codex",
			accent: "#42e5bb",
			shade: "#176f6b",
			eyes: "#8fffe6",
			personality: "Autonomous",
			actions: "type debug inspect",
			hello: "wave",
			tap: "wink",
			signature: "Task compile",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[10, 7, "kkkkkkkkkkkk/kssssssssssk/ksmmsssssssk/ksssmmsssssk/ksmmssmmmmsk/kkkkkkkkkkkk"],
			],
		},
		animate({ pulse, put }) {
			put(8 + pulse, 9 - pulse, ".c/c/.c", true);
			put(14, 4, "...m/m.m/.m");
		},
	},
	{
		profile: {
			name: "Wing",
			trait: "GitHub Copilot",
			accent: "#f7efdd",
			shade: "#737386",
			eyes: "#fff7e4",
			personality: "Supportive",
			actions: "catch wave love",
			hello: "wave",
			tap: "excited",
			signature: "Pair assist",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[11, 9, ".kkkkkkkk/khhhkkhhhk/kuckkkkcuk/.kkk..kkk"],
			],
		},
		animate({ pulse, put }) {
			put(9 - pulse, 6 - pulse, "www/.ww/..w", true);
			put(14, 5, "c.c");
		},
	},
	{
		profile: {
			name: "Caret",
			trait: "Cursor",
			accent: "#f7efdd",
			shade: "#737386",
			eyes: "#fff7e4",
			personality: "Attentive",
			actions: "inspect type nod",
			hello: "hide",
			tap: "wink",
			signature: "Snap line",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[12, 4, "kk/kwk/kwwk/kwwwk/kwwwwk/kwwwwwk/kwkkwkk/kk.kwk/....k"],
			],
		},
		animate({ pulse, beat, put }) {
			put(8 + pulse * 2, 5, ".h/hh/.h");
			put(6, 11 - beat, "mmmmmmmmmmmmmmmmmmmm");
		},
	},
	{
		profile: {
			name: "Gust",
			trait: "Windsurf",
			accent: "#35ddee",
			shade: "#177491",
			eyes: "#88fcff",
			personality: "Freewheeling",
			actions: "walk dance hop",
			hello: "send",
			tap: "excited",
			signature: "Code surf",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[11, 6, "...uuuuu/..ucchhu/.ucuu.ccu/uccu...uu/uccc..uu/ucccccccc/..uuuuuu"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(-pulse, -beat);
			put(4 + pulse, 7 - pulse, "..mmm/.m..m/mm");
			put(19 - pulse, 6 + beat, "wwwww");
		},
	},
	{
		profile: {
			name: "Pincer",
			trait: "OpenClaw",
			accent: "#fd5458",
			shade: "#99273c",
			eyes: "#ffac86",
			personality: "Self-reliant",
			actions: "catch inspect look",
			hello: "wave",
			tap: "excited",
			signature: "Task grab",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[12, 8, "pp....pp/p.p..p.p/.pp..pp/..p..p/..k..k"],
			],
		},
		animate({ pulse, put }) {
			put(5 + pulse, 3, "pp/p/pp", true);
			put(14, 2 + pulse, "www/wmw/www");
		},
	},
	{
		profile: {
			name: "Weft",
			trait: "Lovable",
			accent: "#ff73a1",
			shade: "#ac3061",
			eyes: "#ffd0ec",
			personality: "Affectionate",
			actions: "love dance shy",
			hello: "send",
			tap: "love",
			signature: "Heart weave",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[12, 7, ".pp..pp/phppphpp/pppppppp/.pppppp/..pppp/...pp"],
			],
		},
		animate({ pulse, put }) {
			put(8, 4 + pulse, "w.w.w.w.w.w.w.w");
			put(10, 3, "wwwwwwwwwwww/w..........w", false);
		},
	},
	{
		profile: {
			name: "Sage",
			trait: "Mistral AI",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Composed",
			actions: "look nod sit",
			hello: "wave",
			tap: "dance",
			signature: "Step cyclone",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[12, 8, "yyyyyyyy/.oooooo/.rrrrrr/..oooo/...yy"],
			],
		},
		animate({ f, put }) {
			for (let i = 0; i < 4; i++) put(9 + i + ((f + i * 2) % 5), 2 + i * 2, "oooyyy");
		},
	},
	{
		profile: {
			name: "Seek",
			trait: "DeepSeek",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Investigative",
			actions: "inspect look wink",
			hello: "send",
			tap: "excited",
			signature: "Deep dive",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[12, 6, "...kkkk/..khhhhk/.khkuukk/.kuukkuk/..kkkkk/...k/...k"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(0, pulse);
			put(7, 9 - beat, "uu..uu..uu..uu..uu");
			put(5 + pulse, 7 - pulse, ".y/yhy/.y");
		},
	},
	{
		profile: {
			name: "Grin",
			trait: "Grok",
			accent: "#f7efdd",
			shade: "#737386",
			eyes: "#fff7e4",
			personality: "Witty",
			actions: "wink dance look",
			hello: "wave",
			tap: "dance",
			signature: "Question flip",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[12, 5, ".kkkkkk/kwhhhhwk/kkk..kwk/...kkwk/..kwwk/...kk/..kwk/...k"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(beat, -pulse);
			put(11, 9 - pulse, "p......p/.p....p/..pppp");
		},
	},
	{
		profile: {
			name: "Peri",
			trait: "Perplexity",
			accent: "#35ddee",
			shade: "#177491",
			eyes: "#88fcff",
			personality: "Scholarly",
			actions: "inspect catch look",
			hello: "wave",
			tap: "wink",
			signature: "Citation web",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[
					10,
					5,
					"kkkkk..kkkkk/kwhwk..kwhwk/kccck..kccck/kkkkk..kkkkk/....cccc/....kwwk/....kcck/....kkkk",
				],
			],
		},
		animate({ pulse, beat, put }) {
			put(6 + pulse, 4, "m/.m/..m/...m", true);
			put(15, 3 + beat, "mm/mm");
		},
	},
	{
		profile: {
			name: "Finch",
			trait: "Amazon Q Developer",
			accent: "#b182ff",
			shade: "#6041a8",
			eyes: "#e5c0ff",
			personality: "Diligent",
			actions: "debug inspect nod",
			hello: "hide",
			tap: "wink",
			signature: "Plan scan",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[
					10,
					5,
					"kk........kk/kwkkkkkkkkwk/kwuuuwuuuuuk/kwuwuwuwwwuk/kwuuuwuwuuuk/kwuwwwuwuwuk/kwuuuuuuuuwk/kkkkkkkkkkkk",
				],
			],
		},
		animate({ f, beat, put }) {
			put(11 + (f % 10), 5, "y/y/y/y/y/y/y");
			put(17, 8 + beat, "ww/w");
		},
	},
	{
		profile: {
			name: "Tabby",
			trait: "Tabnine",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Predictive",
			actions: "nap type wink",
			hello: "send",
			tap: "love",
			signature: "Tail complete",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[11, 8, "kk......kk/kok....kok/kppooooppk/kooooooook/.kddddddk"],
			],
		},
		animate({ pulse, put }) {
			put(19 + pulse, 8 - pulse, "oo/.o/.o/oo");
			put(8, 9, "c.c.c.cccc");
		},
	},
	{
		profile: {
			name: "Ampere",
			trait: "Amp",
			accent: "#fd5458",
			shade: "#99273c",
			eyes: "#ffac86",
			personality: "Proactive",
			actions: "type hop debug",
			hello: "wave",
			tap: "wink",
			signature: "Parallel charge",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[13, 7, "...yyy/..yyy/.yyy/yyyyyy/...yy/..yy"],
			],
		},
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) put(7 + i * 7, 8 - ((f + i * 2) % 7), "y/yy/y");
		},
	},
	{
		profile: {
			name: "Julesy",
			trait: "Google Jules",
			accent: "#b182ff",
			shade: "#6041a8",
			eyes: "#e5c0ff",
			personality: "Patient",
			actions: "coffee nod wave",
			hello: "send",
			tap: "love",
			signature: "Task delivery",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			moving: 1,
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[11, 7, "kkkkkkkkkk/khwwwwwwhk/kvhwwwwhvk/kvvhhhhvvk/kvvvvvvvvk/kkkkkkkkkk"],
			],
		},
		animate({ pulse, put, part }) {
			part(-pulse, 0);
			put(17 + pulse, 7 - pulse, "yyyyy/ootoo/ootoo/ooooo");
		},
	},
	{
		profile: {
			name: "Gander",
			trait: "Goose",
			accent: "#54ce8d",
			shade: "#237456",
			eyes: "#a0ffc8",
			personality: "Enterprising",
			actions: "walk inspect look",
			hello: "wave",
			tap: "excited",
			signature: "Tool draw",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[12, 6, "..kkkk/.kttttk/kllllllk/kttwwttk/ktkkkktk/kllllllk/.kkkkkk"],
			],
		},
		animate({ pulse, beat, put }) {
			put(13, 8 - pulse, beat ? "w.w/www/.w/.w" : "yyy/.t/.t/.t");
		},
	},
	{
		profile: {
			name: "Cello",
			trait: "Cline",
			accent: "#b182ff",
			shade: "#6041a8",
			eyes: "#e5c0ff",
			personality: "Methodical",
			actions: "nod type proud",
			hello: "wave",
			tap: "wink",
			signature: "Plan review",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[
					12,
					3,
					"...kk/.kkwwkk/kvkbbkvk/kvvvvvvk/kwvvbbvk/kvvvvvvk/kwvvbbvk/kvvvvvvk/kwvvbbvk/kkkkkkkk",
				],
			],
		},
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) {
				const age = f - i * 5;
				if (age > 0) put(12, 6 + i * 2, age < 3 ? "g/.g" : "..m/mm");
			}
		},
	},
	{
		profile: {
			name: "Wren",
			trait: "Aider",
			accent: "#54ce8d",
			shade: "#237456",
			eyes: "#a0ffc8",
			personality: "Cooperative",
			actions: "debug wave love",
			hello: "hide",
			tap: "wink",
			signature: "Line repair",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			moving: 1,
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[12, 5, "..kk..kk/..kwkkwk/..kwwwwk/...kwwk/..kwwk/.kwwk/kwwk/.kk"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(pulse, -beat);
			put(6, 10, "cccc......cccccccc");
			put(10, 10 - beat, "mmmmmm");
		},
	},
];
