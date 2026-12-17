const hover = (f) => Math.round(2 * Math.sin((f * Math.PI) / 39));
const lowHover = (f) => Math.round(Math.sin((f * Math.PI) / 39));

export const transitA = [
	{
		profile: {
			name: "Loco",
			trait: "Steam engine",
			accent: "#d64545",
			shade: "#7c2030",
			eyes: "#ffea82",
			personality: "Steady",
			actions: "walk proud nod",
			hello: "wave",
			tap: "excited",
			signature: "Chug puff",
			badge: "y..y/ksbk",
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../..c..c../...cc...",
			shell: "square",
			gear: [
				[11, 2, ".kkkkkkkk/khhyyyyhk/.ksssssk/..ksssk/..ksssk/.kkssskk/khhssssdk"],
				[6, 8, ".kkkkkkkkkkkkkkkkkk/khhaaaaaayyaaaaaadk/kaaaaaakyhhykaaaaadk/kaaaaaakyyyykaaaaadk"],
				[4, 12, ".kkk/khyk/kssk/kask/kssk/kask/kssk/kddk/kssk/.kkk", true],
				[
					6,
					21,
					"kssssssssssssssssssk/ksbksbksbksbksbksbsk/.ksbksbksbksbksbksbk/..kkkkkkkkkkkkkkkk",
				],
			],
		},
		animate({ f, pulse, beat, put }) {
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 11) % 24;
				if (t < 18) {
					const sx = Math.min(27, 14 + Math.floor(t / 2));
					const sy = Math.max(0, 3 - Math.floor(t / 5));
					put(sx, sy, t < 7 ? ".ww/whw/.b" : t < 13 ? ".hww/wbbw/.bb" : ".b/b.");
				}
			}
			if (beat || pulse > 2) put(14, 10, "hh/yh");
			if (f % 8 < 5) put(1 + beat, 18, "w./hw", true);
		},
		description: "Rhythmic white steam clouds puff from the brass funnel as the headlamp flares.",
	},
	{
		profile: {
			name: "Tram",
			trait: "Streetcar",
			accent: "#f7c443",
			shade: "#b56e28",
			eyes: "#fff4c2",
			personality: "Cheerful",
			actions: "walk wave nod",
			hello: "wave",
			tap: "dance",
			signature: "Bell ding",
			badge: "ywwy/yyyy",
		},
		head: {
			neutral: ".c....c./c.c..c.c/......../.c....c./..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[9, 1, "..kkkkkkkkkk/..khhhhhhhhk/....kb..bk/...kb....bk/....kb..bk/.....kbbk/....kkkkkk"],
				[
					5,
					7,
					"..kkkkkkkkkkkkkkkkkk/.khhwwwwwwwwwwwwwwbk/khwwwwkkkoookkkwwwwbk/khhhaaaaaaaaaaaaaaddk",
				],
				[4, 11, ".kkk/khwk/kwak/kwak/kwak/kwwk/kaak/kadk/kddk/kddk/.kkk", true],
				[7, 22, "kddyyyyyyyyyyyyddk/.kbbssssssssssbbk/..kkkkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const up = f > 4 && f < 34 ? -1 : 0;
			part(0, up);
			if (up) {
				put(12 + beat * 4, 0, beat ? "hch/.c." : ".c./hch");
				put(1, 9 + (f % 3), beat ? "y./.y/y." : ".h/y./.h", true);
			}
			if (pulse > 2) put(13, 9, "hhwwhh");
		},
		description:
			"The overhead pantograph taps the wire with bright sparks as the streetcar bell rings.",
	},
	{
		profile: {
			name: "Vespa",
			trait: "Retro scooter",
			accent: "#6ee0b8",
			shade: "#2c8778",
			eyes: "#fff3a6",
			personality: "Breezy",
			actions: "walk dance wink",
			hello: "send",
			tap: "dance",
			signature: "Scooter zip",
			badge: "w..w/.cc.",
			lift: lowHover,
		},
		head: {
			neutral: "......../.cc..cc./c......c/......../..cccc..",
			shell: "round",
			gear: [
				[1, 5, ".kkkk/khubk/kbbbk/..kbk/...kbk/....kbk/.....kk", true],
				[
					7,
					4,
					"......kkkkkk/....kkhbbbbkk/...khbbhhwwbbk/..khbbhyyyhbbk/.khhaabbbbbbaadk/khhaaaaaaaaaaaadk/kaaaaawwwwaaaaadk",
				],
				[4, 13, "..kk/.khwk/khwak/kwwak/kwwak/kwwdk/.kwdk/..kdk/...kk", true],
				[9, 22, "kwwbbbbbbbbwwk/.kddddddddddk/..kkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			put(13, 6, beat ? "hwhh/hhyh" : "yhyh/hhwh");
			const t = f % 12;
			put(Math.max(0, 6 - Math.floor(t / 2)), 11 + beat, "hm");
			put(Math.min(29, 24 + Math.floor(t / 2)), 12 - beat, "hw");
			const puff = f % 10;
			put(
				Math.min(29, 26 + Math.floor(puff / 3)),
				20 - Math.floor(puff / 4),
				puff < 6 ? ".w/wb" : "b",
			);
			if (pulse > 2) put(14, 2, "y..y");
		},
		description:
			"The retro headlamp beams ahead as breeze lines and little exhaust puffs zip behind.",
	},
	{
		profile: {
			name: "Blimp",
			trait: "Airship",
			accent: "#f5e6cc",
			shade: "#ad8c68",
			eyes: "#ff6670",
			personality: "Lofty",
			actions: "nap look stretch",
			hello: "send",
			tap: "shy",
			signature: "Sky cruise",
			badge: "wppw/wwww",
			lift: hover,
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../......../..c..c..",
			shell: "round",
			gear: [
				[
					3,
					3,
					"........kkkkk/.....kkhhaaaa/...kkhhaaaadd/..khhaaaaddaa/.khhaaaaaddaa/khhpppppprraa/kpppppprrraaa/kddaaaaaadkkk/.kddaaaadk/..kdddddk",
					true,
				],
				[0, 10, ".kk/kppk/kprk/kprk/kddk/.kk", true],
				[8, 21, "k..............k/kbbppwwwwwwppbbk/.kssbbbbbbbbssk/..kkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const cx = 28 - ((f * 2) % 30);
			if (cx >= 0 && cx <= 27) put(cx, 2, ".hh/hwwh");
			const cx2 = (f * 2) % 28;
			if (cx2 < 7 || cx2 > 22) put(cx2, 18 + beat, ".w/ww");
			put(9, 22, beat ? "hh" : "pp", true);
			if (pulse > 2) put(14, 2, "w..w");
		},
		description:
			"Soft clouds drift past the striped canopy as the gondola beacons blink in flight.",
	},
	{
		profile: {
			name: "Ferry",
			trait: "Riverboat",
			accent: "#edf2f7",
			shade: "#7c91ad",
			eyes: "#4fe8ff",
			personality: "Dependable",
			actions: "wave nod proud",
			hello: "wave",
			tap: "wave",
			signature: "Horn blast",
			badge: "rwwr/c..c",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../.c....c./..cccc..",
			shell: "square",
			gear: [
				[12, 1, ".kkkkkk/kssssssk/kppppppk/kprrrrpk/kssssssk/kwwwwwwk/kbbbbbbk"],
				[6, 7, ".kkkkkkkkkkkkkkkkkk/khhwwwwwwwwwwwwwwbk/khwwkuukkuukkuukwbk/kbbbbwwwwwwwwwwbbbk"],
				[4, 12, ".kkk/khwk/kwpk/kppk/kwpk/kwwk/kbbk/kbbk/kddk/.kkk", true],
				[6, 22, "kwwuuuuuuuuuuuuwwk/.kddddddddddddddk/..kkkkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const t = f % 14;
			if (t < 11) {
				put(14 + Math.floor(t / 4), Math.max(0, 1 - Math.floor(t / 6)), t < 6 ? ".ww/whw" : "b.w");
			}
			const r = f % 10;
			if (f > 5 && f < 33) {
				const dx = Math.floor(r / 3);
				put(Math.max(0, 3 - dx), 8, beat ? "y./.y/y." : "c./.c/c.", true);
			}
			put(9 + beat, 22, "h..c..h..c");
			if (pulse > 2) put(13, 0, "w....w");
		},
		description:
			"The striped funnel puffs steam as curved horn blasts ripple over the harbor waterline.",
	},
	{
		profile: {
			name: "Taxi",
			trait: "City cab",
			accent: "#ffc833",
			shade: "#c47918",
			eyes: "#6cfaff",
			personality: "Hustling",
			actions: "walk hop look",
			hello: "wave",
			tap: "excited",
			signature: "Meter start",
			badge: "yyyy/kwkw",
			lift: lowHover,
		},
		head: {
			neutral: "ccc..ccc/.c....c./......../..cccc../........",
			shell: "square",
			moving: 0,
			gear: [
				[9, 3, "..kkkkkkkkkk/.khhwwwwwwhhk/khwyykkyywwbk/kdddddddddddk/kkkkkkkkkkkkk"],
				[6, 8, ".kkkkkkkkkkkkkkkkkk/khhaaaaaaaaaaaaaadk/kaaaaaaaaaaaaaaaaadk"],
				[4, 12, ".kkk/khak/kwkk/kkwk/kwkk/kkwk/kaak/kddk/kddk/.kkk", true],
				[7, 22, "khhwkwkwkwkwkwkhhk/.kbbddddddddddbbk/..kkkkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			put(
				9,
				3,
				beat
					? "..kkkkkkkkkk/.khhhhhhhhhhk/khhwwhhwwhhhk/khyyyyyyyyyhk/kkkkkkkkkkkkk"
					: "..kkkkkkkkkk/.khhwwwwwwhhk/khhyyhhhyyhhk/khyyyyyyyyyhk/kkkkkkkkkkkkk",
			);
			const down = f >= 10 && f <= 29;
			if (down) {
				put(25, 8, "kk/kppk/krrk/kk");
			} else {
				put(26, 4, ".kk/kppk/krrk/.kbk/.kbk");
			}
			if (pulse > 1) put(7, 2, "y.h", true);
			if (down) put(11 + beat * 2, 9, "g.g.g");
		},
		description: "The taxi roof sign lights up bright gold as the fare meter flag clicks down.",
	},
	{
		profile: {
			name: "Metro",
			trait: "Bullet train",
			accent: "#eef3fa",
			shade: "#7c94bd",
			eyes: "#4da6ff",
			personality: "Punctual",
			actions: "walk proud type",
			hello: "wave",
			tap: "excited",
			signature: "Express zoom",
			badge: "wccw/cwwc",
			lift: lowHover,
		},
		head: {
			neutral: "ccc..ccc/..c..c../......../......../..cccc..",
			shell: "round",
			gear: [
				[
					5,
					4,
					"......kkkkk/....kkhhwww/...khhwwwwa/..khwwwwuuu/.khwwuuuddd/khwuuddaaaa/khuddaaaaaa/kudaaaaaaaa",
					true,
				],
				[3, 12, "..kk/.khwk/khuwk/khuak/kuuak/kuudk/.kudk/..kdk/...kk", true],
				[6, 20, "kkk/khhk/khhkddk/.kkdddd/..kkkkk", true],
			],
		},
		animate({ f, pulse, beat, put }) {
			put(7, 21, beat ? "hh/mm" : "mm/hh", true);
			for (let i = 0; i < 3; i++) {
				const t = (f * 3 + i * 9) % 10;
				const y = 7 + i * 5;
				put(Math.max(0, 5 - Math.floor(t / 2)), y, i === 1 ? "huu" : "hm");
				put(Math.min(28, 25 + Math.floor(t / 2)), y + 1, i === 1 ? "uuh" : "mh");
			}
			if (pulse > 2) put(13, 2, "g.h.g");
		},
		description:
			"Dual LED headlamps flare bright cyan while high-speed blue slipstreams streak past.",
	},
	{
		profile: {
			name: "Prop",
			trait: "Biplane",
			accent: "#c97942",
			shade: "#783f26",
			eyes: "#96f2ff",
			personality: "Adventurous",
			actions: "hop stretch proud",
			hello: "wave",
			tap: "excited",
			signature: "Propeller spin",
			badge: "o..o/.yy.",
			lift: hover,
		},
		head: {
			neutral: "c......c/cc....cc/......../.c....c./..cccc..",
			shell: "round",
			moving: 2,
			gear: [
				[6, 5, ".....kkkkk/...kkhhaaa/..khhaaaaa/.khhaaaaaa/khaaaaaaaa", true],
				[
					7,
					7,
					".kkkkkk..kkkkkk/klyyyylkklyyyylk/kyhuucykkyhuucyk/kyucccykkyucccyk/.klyylk..klyylk/..kkkk....kkkk",
				],
				[7, 2, ".......kkkk/kkkkkkklyylkkkkkkk/khaaaalyhhylaaaadk/kdddddklyylkdddddk/.......kkkk"],
				[4, 14, "..kk/.khak/khadk/kaadk/kaadk/kaddk/.kddk/..kkk", true],
				[8, 22, "khhwwwwwwwwwwhhk/.kbbbbwwwwbbbbk/..kkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const phase = f % 4;
			if (phase === 0) {
				put(5, 3, "hwwwhhhklyylkhhhwwwh/.wwbbhhklyylkhhbbww");
			} else if (phase === 1) {
				put(8, 2, "hww..kk..wwh/..whklyylkhw../....klyylk..../..whklyylkhw..");
			} else if (phase === 2) {
				put(6, 3, "hbhwhwwklyylkwwhwhbh/.hhwwhhklyylkhhwwhh");
			} else {
				put(12, 2, "..hhkkhh../..wklyylkw../...klyylk.../..wklyylkw..");
			}
			const w = f % 8;
			put(Math.max(0, 3 - Math.floor(w / 3)), 15 + beat, "hu", true);
			if (pulse > 2) put(10, 22, beat ? "hwwwwwwwwhh" : "wwwwwwwwwww");
		},
		description:
			"The wooden nose propeller blurs to full speed as wind streams past the aviator goggles.",
	},
	{
		profile: {
			name: "Wagon",
			trait: "Camper van",
			accent: "#4dc4b0",
			shade: "#267473",
			eyes: "#ffe680",
			personality: "Easygoing",
			actions: "nap coffee stretch",
			hello: "send",
			tap: "love",
			signature: "Road trip",
			badge: "w..w/ccoo",
		},
		head: {
			neutral: ".c....c./c.c..c.c/......../..c..c../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[
					4,
					2,
					"....kkkkkkkkkkkkkkkk/..kkhhhooooyyyyppphkk/khhooooyyyyppppooooodk/..kkddddddddddddddddkk/....kbk..........kbk/....kbk..........kbk",
				],
				[
					5,
					7,
					"..kkkkkkkkkkkkkkkkkk/.khhwwwwwwwwwwwwwwbk/khwwwwwwwwwwwwwwwwbk/khhhaaaaaaaaaaaaaaddk",
				],
				[4, 11, ".kkk/khwk/kwwk/kaak/kaak/kaak/kadk/kadk/kddk/kddk/.kkk", true],
				[6, 22, "kbbhhbbbbbbbbbbhhbbk/.kssbbssssssssbbssk/..kkkkkkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(0, beat ? -1 : 0);
			if (f > 5 && f < 34) {
				put(12, 0, beat ? "y..h..y" : ".y.h.y.");
				put(2, 5 + (f % 4), beat ? "m" : "h", true);
			}
			put(9, 22, beat ? "hh" : "yy", true);
			if (pulse > 2) put(26, 15 - beat, ".h/mhm/.h");
		},
		description:
			"The roof surfboard bounces along under golden sunbeams as the headlights twinkle.",
	},
	{
		profile: {
			name: "Bike",
			trait: "City cruiser",
			accent: "#ff7a6b",
			shade: "#ad3b48",
			eyes: "#7cf5d4",
			personality: "Breezy",
			actions: "walk hop wave",
			hello: "wave",
			tap: "dance",
			signature: "Pedal chime",
			badge: "b..b/.oo.",
			lift: lowHover,
		},
		head: {
			neutral: "cc....cc/.cc..cc./......../c......c/.cccccc.",
			shell: "round",
			moving: 1,
			gear: [
				[1, 6, "....kkkkkkk/..kkhbbbbbb/.khbkkkhhbb/kaak...kbbk/kddk....kbk/.kk.....kkk", true],
				[22, 4, ".kkk/khyyk/kyyyk/.kbk"],
				[5, 13, "..kk/.khak/khaak/kaaak/kaadk/.kddk/..kkk", true],
				[6, 21, "k................k/klytlytlytlytlytlk/.ktyltyltyltyltyk/..kkkkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(beat ? 1 : 0, 0);
			if (f > 4 && f < 34) {
				put(27, 2 + (f % 2), beat ? ".y/y./.y" : "h./.y/h.");
				put(2, 13 - Math.floor((f % 10) / 2), beat ? "m" : "h");
			}
			const t = f % 14;
			if (t < 10) put(2 + Math.floor(t / 4), Math.max(2, 19 - t), t < 5 ? "p" : "y");
			if (pulse > 2) put(21, 2, "h.y");
		},
		description:
			"The brass handlebar bell chimes merrily while petals flutter up from the woven basket.",
	},
];
