export const everydayWave2 = [
	{
		profile: {
			name: "Keys",
			trait: "Vintage typewriter",
			accent: "#72cc84",
			shade: "#337d57",
			eyes: "#fff0a8",
			personality: "Literary",
			actions: "type nod inspect",
			hello: "send",
			tap: "wink",
			signature: "Carriage return",
			badge: "w.w./.w.w",
		},
		head: {
			neutral: "cc....cc/c.c..c.c/......../..cccc../........",
			shell: "square",
			moving: 0,
			gear: [
				[
					4,
					2,
					"......kkkkkkkkkkkk/.....khhhhhhhhhhwk/.....khwssswwsswwk/.kkk.khwwwwwwwwwbk/khhkkkhwsswwssswbk/.kkbbkwwwwwwwwwwbk/.kkkkkkkkkkkkkkkkkkkkkk/kbbkssbbbbbbbbbbbbsskssk/.kkkkkkkkkkkkkkkkkkkkkk",
				],
				[5, 11, "..kk/.kha/.kha/.kha/.kaa/khaa/kaa/kaa/kda/kda/kdd/kdd/.kd/..k", true],
				[6, 21, "kkkkkkkkkk/kshkhkhkhk/kkwkwkwwww/.kkkkkkkkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			let dx = 0;
			if (f <= 22) dx = -Math.min(3, Math.floor((f + 2) / 6));
			else if (f <= 26) dx = -3;
			else if (f <= 34) dx = Math.min(1, -3 + Math.floor((f - 26) * 0.6));
			const paperLift = f >= 27 && f <= 35 ? -1 : 0;
			part(dx, paperLift);
			if (f <= 22) {
				const typed = Math.min(8, Math.floor(f / 2));
				put(11 + dx, 7 + paperLift, "s".repeat(typed));
				put(8 + ((f * 2) % 14), 22 + (f % 2), beat ? "oo" : "ss");
			}
			if ((f >= 10 && f <= 14) || (f >= 22 && f <= 27)) {
				put(26, 2 + beat, ".o./yhy/.o.");
			}
			if (f >= 27 && f <= 33) {
				put(2, 5, "bh");
				put(1, 7, "hb");
			}
		},
		description: "Keys taps out a line of pixels, dings at the margin and zips the carriage back.",
	},
	{
		profile: {
			name: "Post",
			trait: "Corner mailbox",
			accent: "#4d78d6",
			shade: "#2a4388",
			eyes: "#ffe47a",
			personality: "Reliable",
			actions: "walk wave nod",
			hello: "send",
			tap: "wave",
			signature: "Flag up",
			badge: "wwww/wkkw",
		},
		head: {
			neutral: ".cc..cc./.c....c./......../.c....c./..cccc..",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					4,
					".....kkkkkk/...kkhhhhhh/..khaaaaaaa/.khaaaaayyy/.khaaaaaaaa/.kadddddddd/kkkkkkkkkkk/khbbbbbbbbb/kbskkkkkkkk/kkkkkkkkkkk/.kaakkkkkkk/.kaa/.kaa/.kaa/.kaa/.kaa/.kda/.kda/kddayyyyyyy/kdddddddddd/.kkkkkkkkkk",
					true,
				],
				[25, 15, ".kk/kyyk/kprk/.kprk/.kpprk/.kprrk/..kkk"],
			],
		},
		animate({ f, beat, put }) {
			if (f <= 6 || f >= 33) {
				put(25, 11, "...kkk/..kpprk/.kppkk/kprk/.kyyk/..kk");
			} else {
				const sway = beat ? 1 : 0;
				put(
					25,
					4 + sway,
					".kkkkk/.khhppk/.kpprrk/.kprkk/.kpk/.kpk/.kpk/.kpk/.kpk/.kpk/.kpk/.kpk/kyyk/.kk",
				);
			}
			if (f >= 9 && f <= 29) {
				const lift = Math.min(6, f - 8, 30 - f);
				put(11, 10 - lift, "kkkkkkkkkk/khhhhhhhhk/ksbwwwwbsk/kwsppppswk/kwwwwwwwwk/kkkkkkkkkk");
				put(6, 12, "bskkkkkkkkkkkkkkkkksb/kkkkkkkkkkkkkkkkkkkkk");
			}
			if (f >= 10 && f <= 26) {
				put(27, 1 + beat, ".o./yhy/.o.");
			}
		},
		description: "The side flag snaps upright as a sealed letter pops up from the mail slot.",
	},
	{
		profile: {
			name: "Bento",
			trait: "Tied lunchbox",
			accent: "#e54d4d",
			shade: "#8f2438",
			eyes: "#ffea91",
			personality: "Cozy",
			actions: "coffee love nap",
			hello: "send",
			tap: "love",
			signature: "Lid peek",
			badge: "wkwk/oook",
		},
		head: {
			neutral: ".cc..cc./c......c/......../..cccc../........",
			shell: "square",
			moving: 0,
			gear: [
				[
					5,
					4,
					".....kkk/....khhmk/....kmwmmkk/.....kkhwwm/.kkkkkkmwmm/khhhhhhkwwm/khaaaaakmwm/kaaddddkwwm/kkkkkkkkkkk",
					true,
				],
				[
					6,
					13,
					"kaaaaaaaaa/kaakkkkkkk/kaa/kaa/kaa/kaa/kda/kda/kddkkkkkkk/kddyyyykww/kddddddkmw/.kkkkkkkkk",
					true,
				],
				[26, 9, ".k.k/klklk/klklk/ktktk/ktktk/ktktk/kykyk/ktktk/ktktk/ktktk/krkrk/krkrk/.k.k"],
			],
		},
		animate({ f, beat, put, part }) {
			const lift = Math.min(4, Math.floor((f + 1) / 3), Math.floor((39 - f) / 3));
			if (lift > 0) {
				put(
					7,
					9,
					"..kkk..kkkk..kkk../.khhwkkyyookggppk./khwwwkkyoooykggppk/kwwkkwkyyookgkkppk/kkkkkkkkkkkkkkkkkk",
				);
			}
			part(0, -lift);
			if (f >= 6 && f <= 33) {
				const rise = (f >> 1) % 4;
				put(7 + beat, 6 - rise, ".b/hw");
				put(23 - beat, 5 - ((rise + 2) % 4), "b./wh");
			}
		},
		description: "The knotted lid lifts to reveal a steaming row of onigiri and tamago inside.",
	},
	{
		profile: {
			name: "Cord",
			trait: "Rotary telephone",
			accent: "#e8bd5a",
			shade: "#7c3f6e",
			eyes: "#72f5e0",
			personality: "Chatty",
			actions: "wave look nod",
			hello: "wave",
			tap: "excited",
			signature: "Line ring",
			badge: ".ww./wkkw",
		},
		head: {
			neutral: "cc....cc/c.c..c.c/......../.c....c./..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					3,
					4,
					".....kkkkkkkkkkkkkkkk/..kkkhhhhhhhhhhhhhhddkkk/.khaaaaaaaaaaaaaaaaaaaadk/khaaaaadddddddddddaaaaaadk/kaaaaakkkkkkkkkkkkkkaaaadk/kdddddk............kdddddk/.kkkkk..............kkkkk",
				],
				[
					5,
					8,
					"...kk/...kbk/..khhbkkkkk/.khaaaaaaaa/.khaaaaaaaa/khaaadddddd/kaaakkkkkkk/kaaa/kaaa/kaaa/kdaa/kdaa/kdda/kdddkkkkkkk/kdddkwskwww/.kddkkswkww/..kkkkkkkkk",
					true,
				],
				[1, 10, "..kk/.kdk/kdk/kakk/.kdak/kdkk/kak/.kdk/kdkk/kak/.kdkk/..kkk"],
			],
		},
		animate({ f, beat, put, part }) {
			const ringing = (f >= 2 && f <= 16) || (f >= 21 && f <= 35);
			if (ringing) {
				const dx = f % 2 === 0 ? -1 : 1;
				part(dx, -2 - beat);
				put(0, 2, beat ? "..o/.y./o../.y./..o" : ".o./y../y../.o.");
				put(29, 2, beat ? "o../.y./..o/.y./o.." : ".o./..y/..y/.o.");
				put(15, 11, beat ? "hh" : "oo");
			} else {
				part(0, 0);
			}
		},
		description:
			"The handset rattles up off the cradle in two quick bursts as ring waves ripple outward.",
	},
	{
		profile: {
			name: "Twist",
			trait: "Gumball dispenser",
			accent: "#ff6b8b",
			shade: "#b52853",
			eyes: "#7ff7e8",
			personality: "Sweet",
			actions: "hop dance wink",
			hello: "wave",
			tap: "dance",
			signature: "Candy drop",
			badge: "p.y./.c.v",
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../.c....c./..cccc..",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					1,
					".........kk/......kkkhy/....kkhhuuu/...khuuuuuu/..khuuuuuuu/..khmuuuuuu/..khmuuuuuu/..khuuuuuuu/..kbuuuuuuu/...kbuuuuuu/...kkbbbbbb/..khhhaaaaa/.khaaaaaaaa/.kaakkkkkkk/kaaa/kaaa/kaaa/kaaa/kdaa/kdaa/.kddkkkkkkk/.kddkhhhhbk/..kdkbsssbk/...kkkkkkkk",
					true,
				],
				[
					9,
					4,
					".hmm.yy.pp/hmmooyyvvppgg/huppooggvvyygg/.yyppmmggooyy/.yyvvmmpgoomm/.ggvvyyppuumm/..ggooyygguu",
				],
				[26, 16, "kkk/khhk/kbbk/kkk"],
			],
		},
		animate({ f, beat, put, part }) {
			if (f >= 2 && f <= 14) {
				put(26, 15, ".kk./khhk/kbbk/kssk/.kk.");
			}
			const drop = f >= 6 && f <= 30 ? 1 : 0;
			if (drop) {
				put(9, 5, "hmmooggvvppyy/huooyyppmmggo/.ppmmvvyyoogg/.ggvvppyyuumm/..ooyyggvvuu");
			} else {
				part(0, 0);
			}
			if (f >= 10 && f <= 32) {
				put(11, 22, "kkkkkkkkkk/kssssssssk");
			}
			if (f >= 10 && f <= 14) {
				put(14, 22, ".kk./kphk/kppk/.kk.");
				put(10, 21 - beat, "o");
				put(21, 21 - beat, "y");
			} else if (f >= 15 && f <= 32) {
				const t = f - 15;
				const gx = Math.max(1, 13 - Math.floor(t * 0.8));
				const hop = gx <= 5 ? Math.round(Math.abs(Math.sin(t * 0.55)) * 4) : 0;
				put(gx, 22 - hop, ".kk./kphk/kppk/.kk.");
				if (t >= 3 && t <= 15) {
					const rx = Math.min(27, 18 + Math.floor((t - 3) * 0.85));
					const rhop = rx >= 23 ? Math.round(Math.abs(Math.sin((t - 3) * 0.55)) * 4) : 0;
					put(rx, 22 - rhop, ".kk./kmhk/kmmk/.kk.");
				}
			}
		},
		description:
			"The chrome knob twists, the gumballs tumble and a bright candy pops out of the chute.",
	},
	{
		profile: {
			name: "Tally",
			trait: "Pocket calculator",
			accent: "#e2d4bc",
			shade: "#c95b3c",
			eyes: "#75f0b8",
			personality: "Precise",
			actions: "type inspect nod",
			hello: "send",
			tap: "wink",
			signature: "Total sum",
			badge: "ckck/r.rr",
		},
		head: {
			neutral: "ccc..ccc/c.c..c.c/ccc..ccc/......../..cccc..",
			shell: "square",
			moving: 3,
			gear: [
				[
					6,
					6,
					".kkkkkkkkk/khhhhhhhhh/khaaaaaaaa/khaaaaaaaa/kaaaaaaaaa/kaaaaaaaaa/kaaddddddd/kaskkkkkkk/kaskkkkkkk/kaa/kaa/kaa/kaa/kda/kda/kddkkkkkkk/kdkwkwkwkw/kdkbkbkbkb/.kkkkkkkkk",
					true,
				],
				[8, 8, "....kkkkkkkkkkkk/kdk.ktsktsktsktk/.k..kstkstkstksk/....kkkkkkkkkkkk"],
				[20, 22, "kodk/kddk"],
				[10, 4, "k.k.k.k.k.k/khwhwhwhwhk/ksssssssssk"],
			],
		},
		animate({ f, beat, put }) {
			const feed = Math.min(4, Math.floor((f + 1) / 3), Math.floor((39 - f) / 3));
			const top = 4 - feed;
			put(10, top, "k.k.k.k.k.k");
			for (let y = top + 1; y < 6; y++) {
				const row = y - top;
				put(
					10,
					y,
					row === 1
						? "khwwwwwwwwk"
						: row === 2
							? "kwsswssswwk"
							: row === 3
								? "kwwwwssswwk"
								: row === 4
									? "kwddggggddk"
									: "kwwwwwwwwwk",
				);
			}
			put(10, 6, "ksssssssssk");
			put(13 + (f % 10), 9, "h");
			if (f <= 10) {
				put(8 + ((f * 2) % 10), 22 + (f % 2), "g");
			} else if (f <= 29) {
				put(20, 22, beat ? "khyk/kood" : "kooy/kddk");
				put(26, 5 + beat, ".o./oyo/.o.");
			}
		},
		description: "The keypad taps out a sum and feeds a tiny printed receipt from the top slot.",
	},
	{
		profile: {
			name: "Seam",
			trait: "Sewing machine",
			accent: "#9ba8f8",
			shade: "#595ea8",
			eyes: "#ffe27a",
			personality: "Crafty",
			actions: "type inspect proud",
			hello: "send",
			tap: "shy",
			signature: "Zigzag stitch",
			badge: "y.y./.y.y",
		},
		head: {
			neutral: ".cc..cc./.c....c./......../..c..c../...cc...",
			shell: "square",
			moving: 1,
			gear: [
				[13, 2, "..kk/.kyhk/khpprk/kpprrk/khpprk/kpprrk/.kyyk/.kkkk"],
				[3, 15, "kbk/khk/.k/.b/.k"],
				[
					1,
					9,
					"...kkkkk/..khhaaa/.khaaaaa/.kyhaaak/.kyyaaak/.kbbkkkk/..kk...k/.......k/.......k/.......k/.......k/.......k/.kkkkkkk/khbbbbaa/kddddddd/.kkkkkkk",
				],
				[24, 11, "k.kkk/kkhyyk/kbykyk/kbyydk/kbykyk/kkyddk/k.kkk/kk/kyk/kdk/kkk/aak/ddk/kk"],
				[9, 22, "yy..........yy"],
			],
		},
		animate({ f, beat, put, part }) {
			if (f <= 34) {
				const down = f % 4 < 2 ? 2 : 0;
				part(0, down);
				put(26, 12, beat ? "yyk/kyk/hyk/kyy/ydd" : "hyy/yky/yyd/yky/ydd");
				put(4, 8, "pppppppppp");
				put(4, 9, "p");
				const len = Math.min(6, 2 + Math.floor(f / 4));
				const start = 7 - len;
				put(start, 19, "k" + "h".repeat(len - 1) + "k");
				let r1 = "k",
					r2 = "k";
				for (let i = 0; i < len - 1; i++) {
					const zig = (i + beat) % 2 === 0;
					r1 += zig ? "p" : "w";
					r2 += zig ? "w" : "p";
				}
				put(start, 20, r1 + "k");
				put(start, 21, r2 + "k");
				if (f >= 6 && f <= 30) put(1, 15 + beat, ".o/yo/.o");
			} else {
				part(0, 0);
			}
		},
		description:
			"The handwheel spins as the needle pumps a bright zigzag stitch across a strip of cloth.",
	},
	{
		profile: {
			name: "Globe",
			trait: "Desk snowglobe",
			accent: "#7ec8f2",
			shade: "#386b9e",
			eyes: "#fff4c2",
			personality: "Wistful",
			actions: "nap look stretch",
			hello: "hide",
			tap: "shy",
			signature: "Snow shake",
			badge: ".h.h/h.h.",
		},
		head: {
			neutral: ".cc..cc./.c....c./......../..cccc../........",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					2,
					".......kkkk/.....kkmuuu/...kkmmuuuu/..kmuuuuuuu/..kmuuuuuuu/..kmuuuuuuu/..kbuuuuuuu/..kbuuuuuuu/..kbuuuhhhh/..kbhwwwwww/...kwwwwwww/...kaaaaaaa/..kakkkkkkk/.kmu/.kmu/.kau/.kau/.kda/.kkdkkkkkkk/ktttttttyyy/ktttttttyhy/.kkkkkkkkkk",
					true,
				],
				[12, 4, "...kk/..khgk/..kggk/.khgggk/.kggdgk/khgggggk/kggdgdgk/.kkttkk"],
				[8, 4, ".hh/hh/h/h"],
				[6, 22, "ll/lt"],
			],
		},
		animate({ f, beat, put, part }) {
			const shaking = f <= 10;
			const dx = shaking ? Math.round(2 * Math.sin(f * 1.9)) : 0;
			part(dx, 0);
			if (f <= 14) {
				put(3, 5 + beat, "u/h/u", true);
			}
			if (!shaking && f <= 36) {
				put(14, 5, "hh/.h..h");
			}
			if (f >= 4 && f <= 37) {
				const flakes = [
					[9, 4, 0],
					[12, 5, 3],
					[17, 4, 6],
					[21, 5, 2],
					[10, 7, 5],
					[20, 7, 1],
					[13, 8, 4],
					[18, 9, 7],
					[15, 4, 9],
					[22, 8, 5],
				];
				for (let i = 0; i < flakes.length; i++) {
					const [bx, by, off] = flakes[i];
					const t = (f + off) % 10;
					const sx = Math.max(8, Math.min(23, bx + Math.round(Math.sin((f + off) * 0.6) * 2)));
					const sy = Math.min(11, by + Math.floor(t / 2));
					put(sx, sy, i % 3 === 0 ? "m" : "h");
				}
				put(7, 15 + (f % 4), beat ? "h" : "m", true);
			}
		},
		description:
			"The dome gives a brisk shake and fills with swirling snowflakes drifting over the tiny pine.",
	},
];
