const hover = (f) => Math.round(2 * Math.sin((f * Math.PI) / 39));

export const transitB = [
	{
		profile: {
			name: "Heli",
			trait: "Chopper",
			accent: "#e85d4a",
			shade: "#982b3a",
			eyes: "#9cf2ff",
			personality: "Nimble",
			actions: "hop look catch",
			hello: "wave",
			tap: "excited",
			signature: "Rotor lift",
			badge: "w..w/.oo.",
			lift: hover,
		},
		head: {
			neutral: "ccc..ccc/cc....cc/......../..c..c../...cc...",
			shell: "round",
			moving: 0,
			gear: [
				[
					1,
					4,
					".............kkkk............./.kkkkkkkkkkkkhwbbkkkkkkkkkkkk./khwwwwwwwwwwwkbbkbbbbbbbbbbbsk/.kkkkkkkkkkkkksskkkkkkkkkkkkk./.............kbbk............./.............kssk.............",
				],
				[5, 12, "..k/.kwk/kwwk/kssk/kbbk/kssk/.kk", true],
				[4, 22, "....kk..kkkk/..kkbbkkbbbb/kkbbbbbbbbbb/.kkkkkkkkkkk", true],
				[10, 11, "hwwwwwwwwwwb"],
			],
		},
		animate({ f, pulse, beat, put }) {
			put(14, 7, "kbbk/kssk/kbbk");
			const phase = f % 4;
			if (phase === 0) {
				put(1, 5, "khhhhhhhhhhhhkbbkbbbbbbbbbbbbk");
			} else if (phase === 1) {
				put(5, 5, "khhhhhhhwkbbkbbbbbbbbk");
				put(2, 6, "w.h", true);
			} else if (phase === 2) {
				put(10, 5, "khhwkbbkbbbk");
				put(6, 6, "h.b", true);
			} else {
				put(5, 5, "kbbbbbbbbkbbkwhhhhhhhk");
				put(2, 6, "b.w", true);
			}
			put(14, 4, "kkkk/khbk");
			for (let i = 0; i < 2; i++) {
				const d = (f + i * 6) % 12;
				put(1 + i * 2, 11 + d, beat ? "u/m" : "b/h", true);
			}
			if (pulse >= 2) put(13, 2, "w.h.w");
		},
		description:
			"The twin overhead rotor blades blur into a rapid spin as the rescue chopper hovers aloft.",
	},
	{
		profile: {
			name: "Cable",
			trait: "Alpine gondola",
			accent: "#e0484e",
			shade: "#8f2136",
			eyes: "#fff09c",
			personality: "Scenic",
			actions: "look stretch nod",
			hello: "send",
			tap: "wave",
			signature: "Summit glide",
			badge: ".ww./o..o",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../.c....c./..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					0,
					1,
					"............kkkkkkkk............/kkkkkkkkkkkkkhyykhyykkkkkkkkkkkk/sssssssssssskybkyybkssssssssssss/............kssksskk............/..............kbbk............../..............kssk............../..............kbbk............../..............kssk..............",
				],
				[
					6,
					9,
					"..kkkkkkkkkkkkkkkk../.khhhhhhhhhhhhhhhhk./khwwwwwwwwwwwwwwwwbk/kkkkkkkkkkkkkkkkkkkk",
				],
				[5, 12, "kkk/kyk/kak/kak/kyk/kdk/kdk/kdk/kdk/kdk/kkk", true],
				[8, 22, "kbbbbbbbbbbbbbbk/.kssssssssssssk./..kkkkkkkkkkkk.."],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(0, 0);
			const shift = f % 6;
			for (let x = shift; x < 31; x += 6) {
				if (x < 12 || x > 20) put(x, 2, "hw");
			}
			put(13, 2, beat ? "yhkyhk" : "kyhkyh");
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 6) % 18;
				const sy = 6 + t;
				if (sy <= 24) {
					put(1 + ((i * 2 + (t >> 2)) % 4), sy, beat ? "u/h" : "h/u", true);
				}
			}
			if (pulse >= 2) put(1, 5, ".u/uhu/.u", true);
		},
		description:
			"Overhead pulley wheels spin along the steel cable as snowflakes drift past the alpine cabin.",
	},
	{
		profile: {
			name: "Tuktuk",
			trait: "Auto rickshaw",
			accent: "#2eb8a6",
			shade: "#1b6e78",
			eyes: "#ffe275",
			personality: "Zippy",
			actions: "walk dance hop",
			hello: "wave",
			tap: "dance",
			signature: "Street weave",
			badge: "y.p./oooo",
		},
		head: {
			neutral: ".c....c./c.c..c.c/......../.c....c./..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					4,
					4,
					"....kkkkkkkkkkkkkkkk..../..kkppywwppywwppywwpkk../.kpppyywwppywwppywwpprk./kppppywwppywwppywwppprrk/kpppyywwppywwppywwppprrk/kkkkkkkkkkkkkkkkkkkkkkkk/kpympympympympympympympk/.kkkkkkkkkkkkkkkkkkkkkk.",
				],
				[4, 12, ".kkk/kwwk/k.kk/..kk/..kk/..kk/..kk/..kk/..kk/..kk", true],
				[13, 21, ".kkkk./khyyyk/kyhhyk/.kddk./..kk.."],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const weave = Math.round(Math.sin(f / 3));
			part(weave, 0);
			put(14, 22, beat ? "hhhh/yyyy" : "yyyy/hhyh");
			for (let i = 0; i < 3; i++) {
				const t = (f * 2 + i * 5) % 16;
				put(0 + (t % 3), 10 + i * 5, i === 1 ? "pp" : i === 0 ? "yy" : "mm", true);
			}
			if (pulse >= 2) {
				put(26 + beat, 22 - (f % 4), ".b/bw");
				put(13, 2, "p.y.m.y");
			}
		},
		description:
			"The striped fabric canopy weaves briskly while the brass headlamp flashes and street ribbons zip past.",
	},
	{
		profile: {
			name: "Canoe",
			trait: "Cedar canoe",
			accent: "#c97640",
			shade: "#7a3b26",
			eyes: "#96f2e8",
			personality: "Steady",
			actions: "walk look nod",
			hello: "wave",
			tap: "wink",
			signature: "Paddle dip",
			badge: "y..y/.oo.",
		},
		head: {
			neutral: "ccc..ccc/c......c/......../..c..c../...cc...",
			shell: "round",
			moving: 0,
			gear: [
				[
					6,
					2,
					".kk................kk./khlk..............ktlk/klltk............klltk/.klltk..........klltk./..kkttk........kttkk../....kttk......kttk..../.....kttk....kttk...../......kttk..kttk....../.......kkkkkkkk.......",
				],
				[
					2,
					6,
					"kk..........................kk/khlk......................kttk/khllk....................klltk/.khllkk................kklltk./..khhllkkkkkkkkkkkkkkkkllttdk./...khhlllllaaaaaaaaaalllttdk../....khhhhlaaaaaaaaaaaalltdk.../.....kdddddddddddddddddddk..../......kkkkkkkkkkkkkkkkkkk.....",
				],
				[8, 22, "kmmuuuuuuuuuummk/.kddddddddddddk./..kkkkkkkkkkkk.."],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const dipX = Math.round(2 * Math.sin(f / 4.5));
			const dipY = Math.round(Math.abs(Math.cos(f / 4.5)));
			part(dipX, dipY);
			for (let i = 0; i < 2; i++) {
				const t = (f + i * 8) % 14;
				const wy = 13 + Math.floor(t * 0.8);
				if (wy <= 24) {
					put(1 + (t % 3), wy, beat ? "u/m" : "m/h", true);
				}
			}
			if (pulse >= 2) {
				put(1 + beat, 22, "u.m.h", true);
			}
		},
		description:
			"Crossed birch paddles dip rhythmically above the varnished cedar prow as lake ripples splash outward.",
	},
	{
		profile: {
			name: "Sled",
			trait: "Snow toboggan",
			accent: "#d96b43",
			shade: "#87352c",
			eyes: "#b8f7ff",
			personality: "Spirited",
			actions: "hop walk stretch",
			hello: "wave",
			tap: "excited",
			signature: "Slope rush",
			badge: "p.w./w.p.",
		},
		head: {
			neutral: "cc....cc/.cc..cc./......../.c....c./..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					3,
					21,
					"....kkkkkkkkkkkkkkkkkk..../.kkkppwwppwwppwwppwwppk.../kppwprrrppwwppwwppwwprk.../.krrkkkkkkkkkkkkkkkkkkk.../..kk......................",
				],
				[
					4,
					4,
					"....kkkkkkkkkkkkkkkk..../..kkhllllllllllllttdkk../.khhllttttttttttttttddk./khllttkkkkkkkkkkkkttdddk/khlltkllllllllllllkttddk/khhlltaaaaaaaaaaaattdddk/.kddddddddddddddddddddk./..kkkkkkkkkkkkkkkkkkkk..",
				],
				[2, 12, "..kkk/.kwwk/kbbk/kssk/kbbk/kssk/kbbk/kssk/kbbk/kwwk/.kkk", true],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const flutter = Math.round(Math.abs(Math.sin(f / 3)));
			part(-flutter, -beat);
			for (let i = 0; i < 3; i++) {
				const t = (f * 2 + i * 7) % 20;
				const sy = Math.max(1, 22 - t);
				put(0 + ((i * 2 + (t % 2)) % 3), sy, beat ? "u/h" : "h/u", true);
			}
			if (pulse >= 2) put(12 + beat, 1, "u.h.u.h");
		},
		description:
			"The knitted scarf flutters back in a brisk downhill rush as snow spray and frost flakes zip past.",
	},
	{
		profile: {
			name: "Drift",
			trait: "Hot-air balloon",
			accent: "#ff8c42",
			shade: "#b54238",
			eyes: "#fff29e",
			personality: "Lofty",
			actions: "nap stretch look",
			hello: "send",
			tap: "love",
			signature: "Burner rise",
			badge: "ypyp/oooo",
			lift: hover,
		},
		head: {
			neutral: "......../.cc..cc./c......c/......../..cccc..",
			shell: "round",
			moving: 1,
			gear: [
				[
					4,
					2,
					".......kkkkkkkkkk......./....kkkhppyyuuoopkkk..../..kkhhppyywuuwooppddkk../.khhppyywwuuwwppyyooddk./khhppyywwuuwwppyyooodddk/khhppyywwuuwwppyyooodddk/kppyywwuuwwppyyooodddddk/.kppyywwuuwwppyyooodddk./..kppyywwuuwwppyyooddk../...kddddddddddddddddk.../....kkkkkkkkkkkkkkkk....",
				],
				[14, 11, ".yy./yhyy/.oo."],
				[
					8,
					21,
					"kssssssssssssssk/ktltltltltltltlk/kltttttttttttttk/.kddddddddddddk./..kkkkkkkkkkkk..",
				],
			],
		},
		animate({ f, pulse, beat, put }) {
			if (pulse >= 1) {
				put(
					13,
					10 - Number(pulse >= 3),
					beat ? "..h../.yhy./oyhyo/.ooo." : "..y../.hhy./oyyyo/.ooo.",
				);
			}
			for (let i = 0; i < 2; i++) {
				const t = (f + i * 9) % 18;
				const cy = 5 + t;
				if (cy <= 24) {
					put(1 + (i % 2), cy, ".ww/hwwu", true);
				}
			}
			if (pulse >= 2) {
				put(12 + beat, 6, "h..h..h");
			}
		},
		description:
			"The throat burner flares bright gold and lifts the striped balloon canopy past drifting clouds.",
	},
	{
		profile: {
			name: "Signal",
			trait: "Rail semaphore",
			accent: "#e8ecf2",
			shade: "#7c8599",
			eyes: "#6ef59a",
			personality: "Vigilant",
			actions: "nod inspect proud",
			hello: "wave",
			tap: "wave",
			signature: "Track clear",
			badge: "kwwk/wkkw",
		},
		head: {
			neutral: "ccc..ccc/c.c..c.c/......../..c..c../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[18, 4, "kkkkkkkkkkk/kppwwppwwpk/krrwwrrwwrk/kkkkkkkkkkk"],
				[13, 1, "..kk../.khyk./.kddk./.kkkk./.kwwk./.kkkk./.kwwk./.kkkk./.kwwk./.kkkk."],
				[3, 12, ".kkkk./kssssk/ksrrsk/ksrrsk/kssssk/kssggk/kssggk/kssssk/.kkkk."],
				[8, 22, "kwwkkwwkkwwkkwwk/.kkkkkkkkkkkkkk."],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			if (f < 5 || f > 34) {
				part(0, 0);
				put(5, 14, "pp/rr");
			} else if (f < 9 || f > 30) {
				put(18, 3, "......kkkk/....kkpppk/..kkwwrrk./kkppwwkk../krrkk...../kkk.......");
				put(5, 14, "yy/yy");
			} else {
				put(
					18,
					1,
					"........kkk/......kkppk/....kkwwrrk/..kkppwwkk./kkrrwwkk.../kwwkk....../kkk........",
				);
				put(5, 17, beat ? "hh/mm" : "mm/gg");
				put(0 + beat, 16, "m.h/..m/m.h");
			}
			if (pulse >= 2) {
				put(14, 0, "yhy");
				put(1 + ((f >> 1) % 3), 14 + (f % 4), "m");
			}
		},
		description:
			"The striped semaphore arm pivots upward to clear the track as the signal lamp switches to bright green.",
	},
	{
		profile: {
			name: "Trunk",
			trait: "Travel suitcase",
			accent: "#b56a45",
			shade: "#6b3729",
			eyes: "#ffdf85",
			personality: "Worldly",
			actions: "walk inspect proud",
			hello: "send",
			tap: "wink",
			signature: "Sticker pop",
			badge: "y..y/oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../..c..c../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[10, 4, "..kkkkkkkk../.khlllllltk./khlkkkkkktdk/kttk....ktdk/kyyk....kyyk/kkkk....kkkk"],
				[6, 10, "kkkk/khyk/kyok/kkk", true],
				[6, 21, "kkk/kyok/khyk/kkkk", true],
				[4, 14, ".kkk/kttk/kllk/kttk/kllk/kttk/.kkk", true],
				[24, 15, "kppk/kyyk/kggk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const pop = Math.round(2 * Math.abs(Math.sin((f * Math.PI) / 19.5)));
			part(0, -pop);
			const rise = Math.min(5, Math.floor(pulse * 1.4));
			put(3, Math.max(1, 9 - rise), "kkkk/kuhk/kmmk/kkkk");
			put(25, Math.max(1, 8 - rise), "kkkk/kphk/kppk/kkkk");
			if (f >= 10 && f <= 28) {
				put(13 + beat, Math.max(0, 2 - Number(pulse >= 3)), "kkkk/kgyk/kggk/kkkk");
			}
			if (pulse >= 2) put(1 + beat, 4, ".o/yhy/.o", true);
		},
		description:
			"The stitched leather handle bounces eagerly as colorful travel stickers pop out around the brass corners.",
	},
	{
		profile: {
			name: "Pass",
			trait: "Passport book",
			accent: "#3a5799",
			shade: "#223163",
			eyes: "#ffe078",
			personality: "Official",
			actions: "inspect nod type",
			hello: "wave",
			tap: "wink",
			signature: "Border stamp",
			badge: ".yy./.yy.",
		},
		head: {
			neutral: "ccc..ccc/cc....cc/......../......../..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					11,
					3,
					".kkkkkkkkkkkkkk./kppppppppppppppk/khhhhhhhhhhhhhhk/khwwswwswwswwhwk/khwwwwwwwwwwwwbk/khwwsswswsswwbbk/kkkkkkkkkkkkkkkk",
				],
				[5, 10, "kkk/kdk/kyk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kyk/kdk/kkk"],
				[24, 11, "kkk/kwhk/kwbk/kwhk/kwbk/kwhk/kwbk/kwhk/kwbk/kwhk/kwbk/kwhk/kkk"],
				[13, 10, ".yyyy./y.yy.y/.yyyy."],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const slide = Math.min(2, Math.floor(pulse / 2));
			part(0, -slide);
			if (f < 16) {
				const drop = Math.min(4, Math.floor(f / 3));
				put(14, drop, "..kk../.kttk./kttttk/kddddk");
			} else if (f < 22) {
				put(14, 4, "..kk../.kttk./kttttk/kddddk");
				put(11 + beat, 2, "y..y/.hh.");
			} else {
				const lift = Math.min(4, Math.floor((f - 22) / 3));
				if (4 - lift >= 0) put(14, 4 - lift, "..kk../.kttk./kttttk");
			}
			if (f >= 15 && f <= 36) {
				put(16, 6 - slide, ".pp./p..p/.pp.");
			}
			if (pulse >= 2) put(2 + beat, 6, ".y/yhy/.y");
		},
		description:
			"The peeking boarding pass slides up as a customs stamp drops down and leaves a bright entry mark.",
	},
	{
		profile: {
			name: "Jeep",
			trait: "Safari cruiser",
			accent: "#c4a35a",
			shade: "#785d32",
			eyes: "#fff29e",
			personality: "Rugged",
			actions: "walk hop proud",
			hello: "wave",
			tap: "excited",
			signature: "Trail bounce",
			badge: "y..y/ssss",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../.c....c./..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					5,
					4,
					"...kkkk......kkkk.../..khyyk......khyyk../..kkkkk......kkkkk../.kkkkkkkkkkkkkkkkkk./khllllllllllllllttdk/klltaaaataaaataaattk/kddddddddddddddddddk/.kkkkkkkkkkkkkkkkkk.",
				],
				[24, 13, ".kkkk./kssssk/ksbbsk/ksbask/ksbask/ksbbsk/kssssk/kssssk/.kkkk."],
				[3, 10, "kkk/ksk/ksk/ksk/ksk/ksk/ksk/ksk/ksk/ksk/kkk"],
				[8, 22, "kskskskskskskskk/.kbbbbbbbbbbbbk./..kkkkkkkkkkkk.."],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const bump = Math.round(2 * Math.abs(Math.sin((f * Math.PI) / 19.5)));
			part(0, -bump);
			put(7, Math.max(0, 3 - bump), "yhy", true);
			if (pulse >= 1) {
				put(5, Math.max(0, 1 - bump), "h.y/.y.", true);
			}
			for (let i = 0; i < 2; i++) {
				const t = (f + i * 6) % 12;
				put(0 + (t % 3), 24 - Math.floor(t / 3), beat ? "l/t" : "w/l", true);
			}
		},
		description:
			"The safari roof bounces over rugged trail bumps with twin floodlights beaming and dust kicking up.",
	},
];
