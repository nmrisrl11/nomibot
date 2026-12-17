export const everydayWave1 = [
	{
		profile: {
			name: "Crema",
			trait: "Espresso machine",
			accent: "#cf8664",
			shade: "#814553",
			eyes: "#ffdf99",
			personality: "Hospitable",
			actions: "coffee wave love",
			hello: "send",
			tap: "love",
			signature: "Foam heart",
			badge: "wwww/kwwk",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../.c....c./..cccc..",
			shell: "square",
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
		},
		animate({ f, beat, put }) {
			put(12 + beat, 1, beat ? "w./.w/w." : ".w/w./.w");
			if (f > 9 && f < 35) put(15, 1, "p.p/ppp/.p.");
		},
		description: "A puff of steam curls above the cup and leaves a foam heart.",
	},
	{
		profile: {
			name: "Dial",
			trait: "Portable radio",
			accent: "#f1798e",
			shade: "#9e3e62",
			eyes: "#92f3ec",
			personality: "Nostalgic",
			actions: "dance look nod",
			hello: "wave",
			tap: "dance",
			signature: "Tune in",
			badge: "coco/kcck",
		},
		head: {
			neutral: "cc.....c/cc....cc/cc.....c/......../..cccc..",
			shell: "square",
			gear: [
				[4, 1, "kk/kbk/.kbk/..kbk/...kbk/....kbk/.....kbk/......kbk/.......kbk/........kk"],
				[15, 6, ".kkkkkkkkk/khbbbbbbbwk/kbk.....kbk/kbk.....kbk/kkk.....kkk"],
				[4, 13, "kkkkk/kbabk/ksssk/kaadk/ksssk/kaadk/ksssk/kbbbk/kkkkk", true],
				[10, 12, "kyyyyypyyyyk/kkkkkkkkkkkk"],
				[10, 22, "kyyksssskyyk"],
			],
		},
		animate({ f, pulse, put }) {
			put(11, 12, "yyyyyyyyyy");
			put(11 + pulse * 2, 11, "p/p/p");
			if (f > 10) put(24, 9 - Math.floor(f / 5), "..ccc/..c.c/..c../ccc../ccc..");
		},
		description: "A tuning needle sweeps the scale until a tiny note appears.",
	},
	{
		profile: {
			name: "Slot",
			trait: "Pocket console",
			accent: "#ff927a",
			shade: "#bf4758",
			eyes: "#ffe68d",
			personality: "Competitive",
			actions: "hop type dance",
			hello: "send",
			tap: "excited",
			signature: "Ready set go",
			badge: "ok.c/oo.c",
		},
		head: {
			neutral: ".c...cc./ccc..cc./.c....../......../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[
					10,
					5,
					".kkkkkkkkkk./khhhhhhhhhhk/kwddddddddwk/kwdyyyyyydwk/kwddddddddwk/kbbbbbbbbbbk/kkkkkkkkkkkk",
				],
				[5, 12, "kkk/kak/kak/kak/kak/kak/kak/kak/kak/kdk/kkk"],
				[24, 12, "kkk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kkk"],
				[
					6,
					21,
					"kaakaaaaaaaaaaaaaadk/kakkkaassssaaaakaadk/kdakdddddddddkdddddk/.kkkkkkkkkkkkkkkkkk.",
				],
			],
		},
		animate({ f, put, part }) {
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
		description: "The cartridge springs up, clicks back in and starts a pixel countdown.",
	},
	{
		profile: {
			name: "Snap",
			trait: "Pocket camera",
			accent: "#64d4c7",
			shade: "#267e88",
			eyes: "#96ffec",
			personality: "Observant",
			actions: "inspect look wink",
			hello: "wave",
			tap: "wink",
			signature: "Instant print",
			badge: "kcck/kcck",
		},
		head: {
			neutral: ".cc..cc./c..c.cc./.cc..cc./......../...cc...",
			shell: "square",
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
		},
		animate({ f, pulse, put }) {
			if (f < 14) put(23, 17, "ssss/kkkk/ssss");
			if (f > 7)
				put(
					9 - Math.min(pulse * 2, 8),
					8 - Math.floor(pulse / 2),
					"kkkkkk/kwwwwk/kwyawk/kwaawk/kwwwwk/kkkkkk",
				);
			if (f === 8 || f === 9) put(20, 4, "..h../.hhh./hhhhh/.hhh./..h..");
		},
		description: "The lens blinks shut and a tiny print slides out to the left.",
	},
	{
		profile: {
			name: "Spool",
			trait: "Cassette deck",
			accent: "#a3abff",
			shade: "#5655a3",
			eyes: "#ffbb75",
			personality: "Sentimental",
			actions: "dance nap yawn",
			hello: "hide",
			tap: "dance",
			signature: "Rewind",
			badge: "ckkc/occo",
		},
		head: {
			neutral: ".c....c./c.c..c.c/.c....c./......../..cccc..",
			shell: "square",
			gear: [
				[6, 3, "..kkkkk/.khwwwbk/khakkwabk/kwkcykawk/kwbykkadk/.kawwbdk/..kdddk/..kkkkk", true],
				[8, 10, "kbyyyyyyyyyyyybk/kssskssssssksssk"],
				[5, 12, "kkk/kbk/kdk/kdk/kbk/kkk", true],
				[9, 21, ".kkkkkkkkkkkk/kwwksssssskwbk/kbbkkyyyykkbbk/.kkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, put }) {
			put(
				9,
				5,
				["h../.h./..h", ".h./.h./.h.", "..h/.h./h..", ".../hhh/..."][Math.floor(f / 2) % 4],
				true,
			);
			for (let i = 0; i < 9; i++)
				put(11 + i, 8 + Math.round(Math.sin((i * Math.PI) / 8) * pulse), "y");
		},
		description: "The reels rewind a loose loop of tape into the deck.",
	},
	{
		profile: {
			name: "Toast",
			trait: "Twin-slot toaster",
			accent: "#ffae68",
			shade: "#d65b45",
			eyes: "#fff3b0",
			personality: "Sunny",
			actions: "hop stretch wave",
			hello: "wave",
			tap: "excited",
			signature: "Double pop",
			badge: "kyyk/yyyy",
		},
		head: {
			neutral: ".c....c./c.c..c.c/......../c......c/.cccccc.",
			shell: "square",
			moving: 0,
			gear: [
				[7, 4, ".kkkkkk/kyaaaayk/kawwwwak/.kawwak/.kawwak/.kawwak/kkkkkkkk", true],
				[6, 10, "kkkkkkkkkkkkkkkkkkkk/khbbbbbbbbbbbbbbbbwk/kkkkkkkkkkkkkkkkkkkk"],
				[24, 14, "kkk/kbk/kbk/kbkkkk/kbaadk/kbkkkk/kbk/kkk"],
				[7, 21, "kwppkwyyyyyyyyywbk"],
			],
		},
		animate({ f, put, part }) {
			const lift = Math.min(3, Math.floor(Math.min(f, 39 - f) / 3));
			part(0, -lift);
			if (lift > 1) put(9, 6 - lift, "k..k/.kk.", true);
		},
		description: "Two slices pop up with matching pixel smiles.",
	},
	{
		profile: {
			name: "Bell",
			trait: "Twin-bell alarm clock",
			accent: "#ff5963",
			shade: "#af2844",
			eyes: "#fff3d9",
			personality: "Punctual",
			actions: "hop nod wave",
			hello: "wave",
			tap: "excited",
			signature: "Wake-up call",
			badge: "y.y./.yy.",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../...cc.../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					4,
					3,
					".....kk/...kkhyk/..khyyykk/.khyyyyydk/khyydydkkk/kyyykkkbbk/kydk...kbk/.kk.....kk",
					true,
				],
				[13, 4, ".kkkk/kbbbbk/kkkkkk/..kk/..kk/..kk/..kk"],
				[
					7,
					11,
					".....kaaa/...kahhwk/..kawwwww/.kawkkkkk/.kak/kak/kak/kak/kak/.kak/.kawkkkkk/..kawwwww/...kdaawk/.....kkkk",
					true,
				],
			],
		},
		animate({ f, put, part }) {
			const ringing = f < 16 || (f > 21 && f < 36);
			const swing = ringing ? Math.round(3 * Math.sin(f * 1.6)) : 0;
			part(swing, 0);
			if (ringing) put(swing > 0 ? 1 : 27, 3 + (f % 3), "y.y/.y./..y");
		},
		description: "The hammer rattles between the bells in two short bursts.",
	},
	{
		profile: {
			name: "Whirl",
			trait: "Desktop fan",
			accent: "#55dbca",
			shade: "#247e87",
			eyes: "#acfaff",
			personality: "Carefree",
			actions: "dance stretch walk",
			hello: "wave",
			tap: "dance",
			signature: "Turbo breeze",
			badge: "o..o/.oo.",
		},
		head: {
			neutral: ".c....c./c.c..c.c/......../.c....c./..cccc..",
			shell: "round",
			gear: [
				[
					5,
					6,
					".......kkkk/.....kkhaaa/...kkhaaaad/..khaadddkk/.khaadkkkss/.kaadkssbaa/kaadkssbaaa/kadkssbaaad/kadkssbdddk/kadkbskkkkk/kadkbk/kadkbk/kadksk/kadksk/.kadksk/.kadksbkkkk/..kadkbbsss/...kadkkkss/....kkaddkk/......kkkkk",
					true,
				],
				[12, 8, ".kkk/khhak/kaaak/kdaak/.kddk/..kk"],
				[8, 15, "...kkkkk/..k/.ak/kaak/kaak/kddk/.kkk", true],
				[16, 21, ".kkk/khaak/kaadk/.kddk/..kk"],
				[2, 15, ".kk/kyyk/kyyk/kddk/.kk", true],
				[10, 21, "kaadkk/kaaaad/.kdddd/..kkkk", true],
			],
		},
		animate({ f, pulse, put }) {
			for (let i = 0; i < 4; i++) {
				const angle = (f * f) / 46 + (i * Math.PI) / 2;
				const x = Math.round(14 + 6 * Math.cos(angle)),
					y = Math.round(15 + 6 * Math.sin(angle));
				put(x, y, ".hh/haad/.ad");
			}
			for (let i = 0; i < 2; i++) put(5 - (((f >> 1) + 3 * i) % 6), 11 + i * 9 - pulse, ".g/gg");
		},
		description: "The blades spin up and blow a pair of leaves away.",
	},
	{
		profile: {
			name: "Lumi",
			trait: "Reading lamp",
			accent: "#ffcf48",
			shade: "#d9812d",
			eyes: "#fff085",
			personality: "Attentive",
			actions: "look inspect nod",
			hello: "hide",
			tap: "wave",
			signature: "Spotlight sweep",
			badge: ".yy./y..y",
		},
		head: {
			neutral: ".cc...cc/.cc...cc/......../.c..c.../..cc....",
			shell: "square",
			moving: 1,
			gear: [
				[
					19,
					3,
					"..kkkk/.khbbbk/.kbbkbk/..ksbbk/..kbsk/..kbsk/...kbsk/....kbsk/.....kbsk/......kbsk/......kbsk/......kssk/......kkkk",
				],
				[
					4,
					3,
					".........kkkkkk/........kbbbbbbk/.......kkssssskk/......khhhhhyyyk/.....khyyyyyyyydk/....khyyyyyyyyyydk/...khyyyyyyyyyyyydk/..khyyyyyyyyyyyyyydk/.khyyyyyyyyyyyyyyyydk/khyyyyyyyyyyyyyyyyyydk/kddddddddddddddddddddk/.kkkkkkkkkkkkkkkkkkkk",
				],
				[13, 14, "khhhhk/.kyyk/..kk"],
				[6, 15, "kyk/kyk/.k/./kk/kyk/kk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(-Math.floor(pulse / 2), 0);
			const x = 2 + Math.round(3 * Math.sin(f / 6) + 1);
			for (let y = 0; y < 14; y++)
				put(6 + Math.round(((x - 6) * y) / 14), 14 + y, y > 8 ? "lyy" : "yy");
			put(x - 1, 28, "yyyyy");
			if (pulse > 2) put(2, 25 - beat, ".h/yhy/.h");
		},
		description: "A warm beam sweeps across the ground and picks out a tiny star.",
	},
	{
		profile: {
			name: "Kettle",
			trait: "Enamel kettle",
			accent: "#68aff8",
			shade: "#3964b0",
			eyes: "#a9ebff",
			personality: "Comforting",
			actions: "coffee wave love",
			hello: "send",
			tap: "love",
			signature: "Steam whistle",
			badge: "w.w./.ww.",
		},
		head: {
			neutral: "......../cc....cc/......../..c..c../...cc...",
			shell: "round",
			moving: 4,
			gear: [
				[
					8,
					2,
					"....kkkkkkkk/..kkwwwwwwwwkk/.kwwkkkkkkkkwwk/kwkk........kkwk/kwk..........kwk/kwk...kkkk...kwk/kwk..kwwwwk..kwk/kwk...kbbk...kwk/..kkkkkkkkkkkk/..khhaaaaaaadk/.kddddddddddddk",
				],
				[1, 11, "kkkkkk/khwwbk/.kaadk/..kaadkk/..khaaaak/...kaaaak/....kaddk/.....kddk/......kkk"],
				[23, 12, ".kkkk/kwwwbk/kkk.wk/...kwk/...kwk/..kwbk/.kwbk/kbbk/kkk"],
				[10, 22, "kwwwww/..kbbb", true],
				[3, 4, "..b/.b/b/.b/..b"],
			],
		},
		animate({ f, pulse, beat, put }) {
			for (let i = 0; i < 2; i++) {
				const t = (f + 6 * i) % 12;
				put(2 + i * 2 + Math.round(Math.sin(t / 2)), 10 - t, ".b/bw");
			}
			if (pulse > 2) put(2, 2 + beat, "p.p/ppp/.p");
			put(12, 9 - beat, "kwwwwwwk");
		},
		description: "Two curls of steam puff from the spout and meet in a heart.",
	},
	{
		profile: {
			name: "Gram",
			trait: "Vinyl player",
			accent: "#d68c55",
			shade: "#88403b",
			eyes: "#ffca72",
			personality: "Soulful",
			actions: "dance nap wink",
			hello: "send",
			tap: "dance",
			signature: "Vinyl spin",
			badge: ".oo./.oo.",
		},
		head: {
			neutral: "ccc...cc/.c...c../.c...ccc/......../..cccc..",
			shell: "square",
			moving: 2,
			gear: [
				[
					7,
					2,
					"......kkkkkk/....kkbssssskk/..kkbsskkkkkskkk/.kbsskkkppkkksssk/kbsskkkpyypkkksssk/ksskkkkpyypkkksssk/.kssskkkppkkksssk/..kkssskkkkssskk/....kksssssskk/...kkkkkkkkkkkk",
				],
				[5, 11, "kkkkkkkkkkk/khlllllllla/ktttttttttt/kkkkkkkkkkk", true],
				[22, 3, "..kk/.kyyk/.kydk/.kbk/kbk/kbk/kk"],
				[6, 15, "ktk/kyk/ktk/kyk/ktk/kyk/ktk/kkk", true],
				[10, 22, ".yy.y.", true],
			],
		},
		animate({ f, pulse, put, part }) {
			part(-Math.min(2, pulse), 0);
			const t = f * 0.55;
			put(Math.round(15 + 6 * Math.cos(t)), Math.round(6 + 3 * Math.sin(t)), "hw");
			for (let i = 0; i < 2; i++) {
				const n = (f + 10 * i) % 20;
				put(i ? 26 : 1, 20 - n, i ? ".yy/.y/yy" : ".cc/.c/cc");
			}
		},
		description: "The needle drops and a highlight circles the record as notes drift up.",
	},
	{
		profile: {
			name: "Wash",
			trait: "Front-load washer",
			accent: "#95d8ff",
			shade: "#497abc",
			eyes: "#81f6ee",
			personality: "Energetic",
			actions: "hop dance type",
			hello: "wave",
			tap: "dance",
			signature: "Spin cycle",
			badge: "c.c./.cc.",
		},
		head: {
			neutral: ".c....c./c.c..c.c/......../.c....c./..cccc..",
			shell: "square",
			moving: 3,
			gear: [
				[
					6,
					5,
					".kkkkkkkkk/khhhhhhhhh/kwwwwwwwww/kwkkkkkkww/kwbbbbbbww/kwwwwwwwww/kbbbbbbbbb/kwbbbbbbbb/kwwbbkkkkk/kwwbkhhhhh/kwwkhkkkkk/kwbkhk/kwbkhk/kwbkhk/kwbkbk/kwwkbkkkkk/kwwbkbbbbb/kwwwbkkkkk/kbbbbbbbbb/.kkkkkkkkk",
					true,
				],
				[18, 7, "wwww.kk/wyywkuuk/wggwkudk/wwww.kk"],
				[11, 21, "ucc..cccu/uuuuuccuu"],
				[18, 19, ".pp/.pw/www"],
			],
		},
		animate({ f, beat, put, part }) {
			const angle = (Math.min(f, 30) * Math.PI) / 6;
			part(Math.round(4 * Math.cos(angle)) - 4, Math.round(3 * Math.sin(angle)) - 2);
			put(11, 21, beat ? "ucuuucccu" : "ccuucuucc");
			put(20, 8, beat ? "gg" : "yy");
		},
		description: "A pink sock tumbles around the drum and sticks to the glass.",
	},
];
