export const cloudBots = [
	{
		profile: {
			name: "Peak",
			trait: "Vercel",
			accent: "#f7efdd",
			shade: "#737386",
			eyes: "#fff7e4",
			personality: "Decisive",
			actions: "proud catch nod",
			hello: "wave",
			tap: "excited",
			signature: "Summit launch",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[11, 7, "....kk/...kwk/..kwhhk/.kwhhhhk/kwwwwwwwwk/kkkkkkkkkk"],
			],
		},
		animate({ pulse, put }) {
			put(15, 6 - pulse, ".h/hhh/.h");
			put(9 - pulse, 10, "ww", true);
		},
	},
	{
		profile: {
			name: "Mesh",
			trait: "Netlify",
			accent: "#35ddee",
			shade: "#177491",
			eyes: "#88fcff",
			personality: "Sociable",
			actions: "wave type dance",
			hello: "wave",
			tap: "wink",
			signature: "Node link",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[11, 7, "uu......uu/ucuu..uucu/..uccccu/..uccccu/ucuu..uucu/uu......uu"],
			],
		},
		animate({ pulse, beat, put }) {
			put(5 + pulse, 4, "m/.m/..m/...m/..m/.m/m", true);
			put(15, 7 - beat, "hh/hh");
		},
	},
	{
		profile: {
			name: "Ray",
			trait: "Cloudflare",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Vigilant",
			actions: "inspect look proud",
			hello: "send",
			tap: "excited",
			signature: "Solar shield",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[11, 8, "...yyyy/..yooooy/.yooooooy/yooooooooy/wwwwwwwwww"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(0, -pulse);
			put(7 - pulse, 8, ".y/y/y/.y", true);
			put(1 + beat, 6, "o", true);
		},
	},
	{
		profile: {
			name: "Parcel",
			trait: "Render",
			accent: "#b182ff",
			shade: "#6041a8",
			eyes: "#e5c0ff",
			personality: "Helpful",
			actions: "catch type wave",
			hello: "hide",
			tap: "wink",
			signature: "Air mail",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			moving: 1,
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[
					11,
					4,
					"..kk..kk/..kpkppk/...kppk/kkkkkkkkkk/klllpplllk/ktttpptttk/klllpplllk/klllpplllk/kkkkkkkkkk",
				],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(0, -pulse);
			put(10, 10 - pulse + beat, "w/w/.w", true);
		},
	},
	{
		profile: {
			name: "Nimbus",
			trait: "Google Cloud",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Sunny",
			actions: "look wave hop",
			hello: "send",
			tap: "love",
			signature: "Cloud gather",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[10, 7, "....kkk/..kkwwwkk/.kwwhhhhwk/kwwwhhhhhwk/kwwwwwwwwwk/.kukykpkgk"],
			],
		},
		animate({ pulse, beat, put }) {
			put(5 + pulse, 12 - pulse, "uu/.g");
			put(25 - pulse, 12 - pulse, "yy/p");
			put(15, 7 - beat, "hh/hh");
		},
	},
	{
		profile: {
			name: "Cobalt",
			trait: "Microsoft Azure",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Resolute",
			actions: "proud nod stretch",
			hello: "wave",
			tap: "excited",
			signature: "Sky bridge",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[11, 8, ".uu....uu/.uh....hu/.uhhuuhhu/.uuuhhuuu/uuu....uuu"],
			],
		},
		animate({ pulse, beat, put }) {
			put(4 + pulse, 8 - pulse, "..c/.ccc/ccccc", true);
			put(12, 7 - beat, "cccccccc");
		},
	},
	{
		profile: {
			name: "Atlas",
			trait: "Amazon Web Services",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Powerful",
			actions: "proud stretch hop",
			hello: "wave",
			tap: "wink",
			signature: "Triple balance",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			moving: 1,
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[10, 9, "yyy.ooo.yyy/oto.oto.oto/ooo.ooo.ooo/.wwwwwwwww"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(beat, -pulse);
			put(10, 10 - pulse, "w/w/w/w", true);
		},
	},
	{
		profile: {
			name: "Station",
			trait: "Railway",
			accent: "#f7efdd",
			shade: "#737386",
			eyes: "#fff7e4",
			personality: "Punctual",
			actions: "walk hop wave",
			hello: "wave",
			tap: "dance",
			signature: "Departure",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[11, 6, "..kkkkk/..kgggk/..krrrk/..kyyyk/..kkkkk/....k/kkkkkkkkk"],
			],
		},
		animate({ f, beat, put }) {
			put(15, 5 - beat, "mm/mm");
			put(3 + (f % 21), 10, "wwww/kuuk/wwww/k..k");
		},
	},
	{
		profile: {
			name: "Bloom",
			trait: "Heroku",
			accent: "#b182ff",
			shade: "#6041a8",
			eyes: "#e5c0ff",
			personality: "Welcoming",
			actions: "love wave dance",
			hello: "send",
			tap: "love",
			signature: "App bloom",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[12, 7, "vv....vv/vv....vv/vvvvvvvv/vwwwwwwv/vv....vv/vv....vv"],
			],
		},
		animate({ pulse, beat, put }) {
			put(13, 8 - pulse, "vvvvvv/whhhhw/wwwwww");
			put(8, 8 - beat, "vv/.v", true);
		},
	},
	{
		profile: {
			name: "Float",
			trait: "DigitalOcean",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Relaxed",
			actions: "nap look stretch",
			hello: "send",
			tap: "excited",
			signature: "Bubble ride",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[12, 6, "...uu/..uhuu/.uhhuuu/uhhuuuuu/uuuuuuuu/.uuuuuu/..uuuu"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			put(7 - pulse, 10 - pulse, ".u/u.u/.u", true);
			put(11, 6 - pulse, "cc", true);
		},
	},
	{
		profile: {
			name: "Aviator",
			trait: "Fly.io",
			accent: "#b182ff",
			shade: "#6041a8",
			eyes: "#e5c0ff",
			personality: "Fearless",
			actions: "walk hop dance",
			hello: "hide",
			tap: "wink",
			signature: "World flight",
			badge: "c..c/oooo",
		},
		head: {
			neutral: "cc.....c/cc....cc//...ccc",
			shell: "square",
			gear: [
				[5, 14, "kk/kck/kdk/kk", true],
				[12, 6, "..vvvv/.vuuuvv/vugguuvv/vuuuggvv/vguuguuv/.vuuuvv/..vvvv"],
			],
		},
		animate({ f, put }) {
			const a = f * 0.2;
			put(14 + Math.round(10 * Math.cos(a)), 6 + Math.round(5 * Math.sin(a)), ".w/wwww/.w");
		},
	},
	{
		profile: {
			name: "Plum",
			trait: "UpCloud",
			accent: "#ff73a1",
			shade: "#ac3061",
			eyes: "#ffd0ec",
			personality: "Poised",
			actions: "dance look nod",
			hello: "send",
			tap: "excited",
			signature: "Balloon lift",
			badge: ".cc./cooc",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, ".kk/kaak/kcck/.kk", true],
				[12, 5, "..pppp/.phpppp/pppppppp/.pppppp/..pppp/...tt/..kkkk/..kcck"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(0, -pulse);
			put(8, 10 - pulse + beat, "w/.w", true);
		},
	},
	{
		profile: {
			name: "Sprout",
			trait: "Supabase",
			accent: "#54ce8d",
			shade: "#237456",
			eyes: "#a0ffc8",
			personality: "Generous",
			actions: "love hop wave",
			hello: "send",
			tap: "love",
			signature: "Seed charge",
			badge: "p..p/.oo.",
		},
		head: {
			neutral: ".c....c/cc....cc//..c..c/...cc",
			shell: "square",
			gear: [
				[5, 14, "kk/kak/.kk", true],
				[13, 6, ".....m/....mm/...mmm/.mmmmm/...mm/..mm/..m"],
			],
		},
		animate({ pulse, put }) {
			put(9, 9 - pulse, "ggg/.gg/..g", true);
			put(15, 10 - pulse, "mm/mm/mm/mm");
		},
	},
	{
		profile: {
			name: "Fuse",
			trait: "Firebase",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Excitable",
			actions: "hop type dance",
			hello: "wave",
			tap: "excited",
			signature: "Device spark",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[13, 7, ".y...o/.yo.oo/.yyoyo/oyyyyo/oywwyo/.oooo"],
			],
		},
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) put(5 + i * 9, 8 - ((f + 3 * i) % 6), "yyy/ywy/yyy");
		},
	},
	{
		profile: {
			name: "Pod",
			trait: "Kubernetes",
			accent: "#4899ff",
			shade: "#2658ad",
			eyes: "#93efff",
			personality: "Strategic",
			actions: "inspect debug hop",
			hello: "wave",
			tap: "wink",
			signature: "Pod orbit",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[12, 6, "...uu/.uuwwuu/uwuwwuwu/uuuhhuuu/uwuwwuwu/.uuwwuu/...uu"],
			],
		},
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) {
				const a = f * 0.2 + i * 2;
				put(14 + Math.round(9 * Math.cos(a)), 6 + Math.round(5 * Math.sin(a)), "uuu/uhu/uuu");
			}
		},
	},
	{
		profile: {
			name: "Den",
			trait: "Coolify",
			accent: "#b182ff",
			shade: "#6041a8",
			eyes: "#e5c0ff",
			personality: "Independent",
			actions: "type coffee nap",
			hello: "wave",
			tap: "dance",
			signature: "House lights",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[
					10,
					5,
					".....kk.kk/....kvvkkk/...kvvvvvk/..kvvvvvvvk/.kvvvvvvvvvk/kkwwkkkkwwkk/..wwkddkww/..wwkddkww",
				],
			],
		},
		animate({ pulse, beat, put }) {
			put(11, 10 - pulse, "yy/yy", true);
			put(14, 4 - beat, ".v/vvv");
		},
	},
	{
		profile: {
			name: "Stack",
			trait: "OpenStack",
			accent: "#fd5458",
			shade: "#99273c",
			eyes: "#ffac86",
			personality: "Sturdy",
			actions: "proud nod inspect",
			hello: "wave",
			tap: "wink",
			signature: "Plate tower",
			badge: "ococ/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc//..cccc",
			shell: "square",
			gear: [
				[5, 14, "kkk/kak/kck/kak/kkk", true],
				[12, 6, "pppppppp/prrrrrrp/......../pppppppp/prrrrrrp/......../pppppppp"],
			],
		},
		animate({ pulse, put }) {
			for (let i = 0; i < 3; i++) put(11, 10 - i * (1 + pulse), "pppppppppp/rrrrrrrrrr");
		},
	},
	{
		profile: {
			name: "Quilt",
			trait: "Cloudinary",
			accent: "#35ddee",
			shade: "#177491",
			eyes: "#88fcff",
			personality: "Artistic",
			actions: "type dance wink",
			hello: "hide",
			tap: "wink",
			signature: "Image fold",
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
					"kkkkkkkkkkkk/kwwwwwwwwwwk/kwuyyuuuugwk/kwuuuuuggdwk/kwugguugddwk/kwgggggdddwk/kwwwwwwwwwwk/kkkkkkkkkkkk",
				],
			],
		},
		animate({ pulse, beat, put }) {
			put(6 + pulse * 2, 5, ".w/w/w/w/.w", true);
			put(15, 6 - beat, "yh/hy");
		},
	},
	{
		profile: {
			name: "Lift",
			trait: "AWS Lambda",
			accent: "#ff813f",
			shade: "#b64221",
			eyes: "#ffd76a",
			personality: "Spontaneous",
			actions: "nap hop type",
			hello: "wave",
			tap: "dance",
			signature: "Wake pulse",
			badge: "..cc/cc..",
		},
		head: {
			neutral: "cc....cc/c.....c//..cccc",
			shell: "round",
			moving: 1,
			gear: [
				[5, 14, "kkk/.ka/..k", true],
				[12, 7, ".ooo/...o/..ooo/..o.o/.oo.oo/oo...oo"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(0, -pulse);
			put(8 + pulse, 6 - beat, "y/yy/y", true);
			if (pulse === 4) put(14, 3, ".h/hhh/.h");
		},
	},
	{
		profile: {
			name: "Port",
			trait: "Portainer",
			accent: "#35ddee",
			shade: "#177491",
			eyes: "#88fcff",
			personality: "Responsible",
			actions: "inspect catch nod",
			hello: "wave",
			tap: "excited",
			signature: "Bay guide",
			badge: "oyyo/.oo.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc",
			shell: "round",
			gear: [
				[5, 14, "kkk/kdk/kak/kak/kdk/kkk", true],
				[12, 7, ".kkkkkk/.kcwwck/.k....k/.k....k/.k....k/kkkkkkkk"],
			],
		},
		animate({ pulse, beat, put }) {
			put(14, 2 + pulse, "cccc/cwwc/cccc");
			put(8, 10 - beat, "yy", true);
		},
	},
];
