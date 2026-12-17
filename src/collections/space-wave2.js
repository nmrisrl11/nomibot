const hover = (f) => Math.round(2 * Math.sin((f * Math.PI) / 39));
const glideLift = (f) => Math.round(Math.sin((f * Math.PI) / 39));

export const spaceWave2 = [
	{
		profile: {
			name: "Luna",
			trait: "Crescent moon",
			accent: "#5cd8c0",
			shade: "#297478",
			eyes: "#fff1a8",
			personality: "Dreamy",
			actions: "nap love yawn",
			hello: "send",
			tap: "shy",
			signature: "Tide chime",
			badge: "..yy/.ww.",
			lift: hover,
		},
		head: {
			neutral: "..c..c../.cc..cc./c......c/......../...cc...",
			shell: "round",
			moving: 2,
			gear: [
				[
					3,
					2,
					".........kkkkkkkk/......kkkhwwwwwwkk/....kkhhwwwwwwwwwkk/...khhwwwwwwllwwwwkk/..khwwwwllkkkkkkllwwk/.khwwwllkk......kkllwk/.khwwllk..........kkwk/khwwwlk............kkk/khwwlk/khwwlk/khwwlk/khwwlk/khwwlk/khwwk/khwwk/khwwk/khwwk/kwllk/.kwllkk/.kwllkk/..kwllkk......kk/...kwwllkkkkkkllk/....kkwwwwwwlllk/......kkkkkkkkk",
				],
				[
					17,
					11,
					"aaa/aaaad/aaaadd/.....dk/.....dk/.....dk/.....dk/.....dk/.....dk/....ddk/....ddk/...ddk",
				],
				[24, 9, "..k/..b/..k/.kyk/kyhyk/.kyk/..k"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const swing = Math.round(2 * Math.sin(f * 0.45));
			const sway = Math.max(-1, Math.min(2, swing));
			part(sway, 0);
			if (beat || pulse > 2) put(25 + sway, 11, ".h/hwh/.h");
			for (let i = 0; i < 2; i++) {
				const t = (f + i * 12) % 24;
				if (t < 16) {
					const r = Math.floor(t / 4);
					put(Math.min(30, 27 + r), 10 + Math.floor(r / 2), t < 8 ? "h/m" : "m/u");
					put(Math.max(0, 2 - Math.floor(r / 2)), 14 + r, t < 8 ? "m" : "u");
				}
			}
			const drift = f % 16;
			put(1 + beat, 12 - Math.floor(drift / 2), drift < 8 ? ".h/m." : "y");
			if (pulse > 1) put(24 + beat, 3, ".y/yhy/.y");
		},
		description:
			"The dangling star swings like a wind chime and sends moonlit ripples through the air.",
	},
	{
		profile: {
			name: "Radar",
			trait: "Deep-space dish",
			accent: "#dde4ee",
			shade: "#7d8ca3",
			eyes: "#52f5b8",
			personality: "Alert",
			actions: "inspect look nod",
			hello: "wave",
			tap: "wink",
			signature: "Dish sweep",
			badge: ".cc./c..c",
		},
		head: {
			neutral: "ccc..ccc/c.c..c.c/.c....c./......../..cccc..",
			shell: "square",
			moving: 2,
			gear: [
				[4, 12, ".kkk/khbk/kbsk/kbck/kbsk/kbsk/kbgk/kbdk/kssk/.kkk", true],
				[11, 9, "..kkkkkk/.kbbssbbk/kssssssssk"],
				[
					5,
					0,
					"................kk/...............kchk/..............kckk/........kk...kbk....kk/......kkhwk..kbk...khk/....kkhwwwbk.ksk..khwk/...khwwwwwbbkkbkkbhwdk/...khbbbbwwwwwwwwbbddk/....kddddbbbbbbbbddddk/......kkkkkkkkkkkkkkk",
				],
				[9, 22, "kddbbbbbbbbddk/.kdsbsbsbsbdk/..kkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const phase = f < 10 || f > 29 ? 0 : f < 15 || f > 24 ? 1 : 2;
			if (phase === 0) {
				put(
					5,
					0,
					"................kk/...............kchk/..............kckk/........kk...kbk....kk/......kkhwk..kbk...khk/....kkhwwwbk.ksk..khwk/...khwwwwwbbkkbkkbhwdk/...khbbbbwwwwwwwwbbddk/....kddddbbbbbbbbddddk/......kkkkkkkkkkkkkkk",
				);
			} else if (phase === 1) {
				put(
					6,
					0,
					".........kk/........kchk/.........kbk/..kk.....kbk.....kk/.khwk....ksk....kwdk/kwwwwbbk.kbk.kbbwwwdk/kdbbbbbwwwwwwwbbbbddk/.kdddddbbbbbbbdddddk/...kkkkkkkkkkkkkkk",
				);
			} else {
				put(
					5,
					0,
					"...kk/..kchk/..kkck/.kk...kbk...kk/khk...kbk..kwhkk/kwhk..ksk.kbwwwhkk/kdwhbkkbkkbbwwwwwhk/kddbbwwwwwwwwbbbbhk/.kddddbbbbbbbbddddk/..kkkkkkkkkkkkkkk",
				);
			}
			const r = f % 10;
			if (phase === 0) {
				if (r < 8) put(23 + Math.floor(r / 3), Math.max(0, 2 - Math.floor(r / 4)), ".c/..c/.c");
				if (r > 2) put(25 + Math.floor(r / 3), 0, "m./.m/m.");
			} else if (phase === 1) {
				put(13, 0, beat ? "m....m" : "c....c");
				if (r > 3) put(11, 0, "h........h");
			} else {
				if (r < 8)
					put(Math.max(0, 6 - Math.floor(r / 3)), Math.max(0, 2 - Math.floor(r / 4)), "c./c/c.");
				if (r > 2) put(Math.max(0, 3 - Math.floor(r / 3)), 0, ".m/m./.m");
			}
			put(6, 15 + (beat ? 3 : 0), "h", true);
			if (pulse > 2) put(phase === 2 ? 0 : 28, 5 + beat, ".y/yhy/.y");
		},
		description: "The overhead dish sweeps across the sky and pings back with emerald radar arcs.",
	},
	{
		profile: {
			name: "Gyro",
			trait: "Orbital stabilizer",
			accent: "#68e0b8",
			shade: "#2f8374",
			eyes: "#ffd86b",
			personality: "Balanced",
			actions: "nod inspect proud",
			hello: "wave",
			tap: "excited",
			signature: "Ring lock",
			badge: "c.yy/yy.c",
			lift: hover,
		},
		head: {
			neutral: "......../ccc..ccc/......../.c....c./..cccc..",
			shell: "round",
			moving: 1,
			gear: [
				[
					3,
					2,
					"...........kk/..........khy/..........kyt/........kkhly/......kkhlyyt/.....khlytkkk/....khlytk/...khlytk/...klytk/..klytk/..klytk/..klytk/.kkklytk/khyklytk/hbwklytk/kttklytk/.kkklytk/..klytk/..klytk/...klytk/...klytk/....klytk/.....ktytkk/......kkkkkk",
					true,
				],
				[
					1,
					10,
					"....kk/..kkhmk/.khmkk/khmk/kmdk/.kdk/..k/.........................k/........................kdk/.......................kmdk/......................khmkk/.....................kkhmk/......................kk",
				],
				[11, 22, "ktyyyyyytk/.kttttttk/..kkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const locked = f >= 14 && f <= 26;
			if (locked) {
				put(14, 2, ".kk/khmk/kmhk/.kk");
				put(0, 15, "m/hm/m", true);
				put(2, 11, ".kk/khmk/kmdk/.kk", true);
				put(2, 20, ".kk/kmdk/khmk/.kk", true);
				if (beat || f === 15 || f === 20) {
					put(1, 6, ".h/m.", true);
					put(1, 23, "m./.h", true);
				}
			} else {
				const step = Math.floor(f / 2) % 4;
				if (step === 0) {
					put(1, 10, "...kk/.kkhmk/khmk/kmdk");
					put(25, 19, "..kdk/.kmdk/khmkk/.kk");
				} else if (step === 1) {
					put(25, 10, "kk/kmhkk/.kmhk/.kdm");
					put(1, 19, "kdk/kmdk/.kmhk/..kk");
				} else if (step === 2) {
					put(0, 14, "khm/kmd/khm", true);
					put(11, 6, "khhmmmmhhk");
				} else {
					put(2, 12, "khm/kdk", true);
					put(11, 23, "kmmhhhhmmk");
				}
				const a = f * 0.55;
				put(Math.round(15 + 14 * Math.cos(a)), Math.round(15 + 10 * Math.sin(a)), "hm");
			}
			if (pulse > 2) put(15, 2, "hh");
		},
		description:
			"The brass gimbal ring spins around the chassis before snapping into a glowing cardinal lock.",
	},
	{
		profile: {
			name: "Probe",
			trait: "Deep-space voyager",
			accent: "#3b69d4",
			shade: "#233882",
			eyes: "#ffdc62",
			personality: "Farsighted",
			actions: "look inspect type",
			hello: "send",
			tap: "wave",
			signature: "Golden pulse",
			badge: ".yy./ywwy",
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../......../...cc...",
			shell: "square",
			moving: 3,
			gear: [
				[
					5,
					1,
					"..........kk/.........kyyk/..........kk/........kkbbkk/.......kbk..kbk/..kkkkkbbk..kbbkkkkk/.khwwwwwwbbbbwwwwwwk/khhwwwwwwwwwwwwwwwbbk/kbbbbwwwwwwwwwwwbbbbk/.kdddddddddddddddddk/..kkkkkkkkkkkkkkkkk",
				],
				[5, 12, "kkk/khyk/kyyk/klyk/kyyk/ktyk/kyyk/klyk/kyyk/ktyk/kddk/kkk", true],
				[0, 15, ".kk/kyak/kddk/kbbkkkk/kwbkkkk/.kk"],
				[24, 14, "..kkk/.khyyk/khylyyk/kyyklyk/kyylytk/.ktytk/..kkk"],
				[9, 22, "kddyyyyyyyyddk/.kttttttttttk/..kkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(f > 5 && f < 34 ? 1 : 0, 0);
			const wave = f % 12;
			if (wave < 9) {
				const rx = Math.min(30, 29 + Math.floor(wave / 4));
				put(rx, 14 - Math.floor(wave / 4), "y/h/y/y");
			}
			const r = Math.floor((f % 16) / 3);
			put(Math.max(1, 13 - r * 2), Math.max(0, 3 - Math.floor(r / 2)), "y.h");
			put(Math.min(28, 16 + r * 2), Math.max(0, 3 - Math.floor(r / 2)), "h.y");
			if (pulse > 1) put(14, 0, ".h./yhy");
			put(1 + (f % 4), 17, beat ? "h" : "m");
			if (pulse > 2) put(26, 11 - beat, ".h/yhy/.h");
		},
		description:
			"The golden record gleams and broadcasts rhythmic golden pulses from the high-gain dish.",
	},
	{
		profile: {
			name: "Glide",
			trait: "Orbital shuttle",
			accent: "#edf0f7",
			shade: "#8d98b5",
			eyes: "#5eeeff",
			personality: "Daring",
			actions: "hop walk proud",
			hello: "wave",
			tap: "excited",
			signature: "Heat reentry",
			badge: "w..w/oooo",
			lift: glideLift,
		},
		head: {
			neutral: ".cc..cc./cc....cc/......../......../..cccc..",
			shell: "square",
			moving: 2,
			gear: [
				[
					8,
					1,
					"......kkk/.....kshwk/.....ksoak/.....kshwk/.....kswwk/.....kswwk/.....kdaak/....kkdaakk/.kkhhaaaaaddkk/khaaaaaaaaaaadk",
				],
				[
					0,
					13,
					".......kk/......ksk/.....ksak/....kshwk/...kswwwk/..kshwwwk/.kswwwwwk/kswwwwwwk/kpwwwwddk/kdddddddd/kkkkkkkkk",
					true,
				],
				[7, 22, "kskskskskskskskskk/.ksbsbsbsbsbsbsbk/..kkkkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const hot = f > 6 && f < 31;
			put(
				7,
				22,
				hot
					? beat
						? "koyhyoyhyoyhyoyhyk/.koyoyoyoyoyoyoyk/..krrkrrrrrrkrrk"
						: "kyoyhyoyhyoyhyoyok/.krroorroorroorrk/..krrkrrrrrrkrrk"
					: "kskrkskrkskrkskskk/.krsrsrsrsrsrsrsk/..kkkkkkkkkkkkkk",
			);
			const reach = Math.min(8, Math.floor(f / 2), Math.floor((39 - f) / 2));
			for (let i = 0; i < reach; i++) {
				const x = Math.max(0, 6 - i);
				const y = Math.max(9, 22 - Math.floor(i * 1.5) + beat);
				put(x, y, i < 3 ? "hy/oy" : i < 6 ? "oy/ro" : "o", true);
			}
			if (hot) {
				put(12, 2, beat ? "o....y" : "y....o");
				put(2 + beat, 13 - (f % 4), "y/o", true);
			}
			if (pulse > 2) put(10, 24, "yhyhyhyhyhyh");
		},
		description:
			"The thermal tiles glow white-hot as reentry plasma streams up over both delta wings.",
	},
	{
		profile: {
			name: "Quasar",
			trait: "Twin-jet pulsar",
			accent: "#eb5ce6",
			shade: "#7c2999",
			eyes: "#6cfaff",
			personality: "Intense",
			actions: "dance hop debug",
			hello: "send",
			tap: "excited",
			signature: "Polar jet",
			badge: ".cc./p..p",
			lift: hover,
		},
		head: {
			neutral: ".c....c./cc....cc/.c....c./......../..c..c..",
			shell: "round",
			moving: 1,
			gear: [
				[11, 6, "kk......kk/kdk....kdk/kdvkkkkvdk/.kddvvddk"],
				[13, 6, ".kmmk/.mhhm/..mm"],
				[0, 10, "....kkkk/..kkhpppk/.kppvmkk/kppvkk/kdvk/.kkk"],
				[23, 15, ".....kkk/....kvdk/..kkvppk/.kkmvppk/kppphkk/.kkkk"],
				[9, 22, "kppvvmmvvppk/.kkddvvddkk/....kkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const firing = (f >= 3 && f <= 18) || (f >= 21 && f <= 35);
			if (firing) {
				for (let y = 3; y < 9; y++) {
					put(14, y, (y + f) % 3 === 0 ? "chhc" : "mhhm");
				}
				put(14, 2, ".hh.");
				const ringY = 8 - (f % 6);
				put(11, ringY, "vp..hh..pv");
				put(13, 23, beat ? "mhhm/.cc" : "chhc/.mm");
			} else {
				put(13, 6, ".kcck/.chhc/..cc");
			}
			const t = f % 12;
			put(Math.max(0, 6 - Math.floor(t / 2)), 10 + Math.floor(t / 4), beat ? "h" : "p");
			put(Math.min(30, 25 + Math.floor(t / 2)), 20 - Math.floor(t / 4), beat ? "m" : "h");
			if (pulse > 2) put(9, 4, "v", true);
		},
		description:
			"Relativistic cyan plasma jets erupt from the polar vents with climbing magenta shock rings.",
	},
	{
		profile: {
			name: "Crater",
			trait: "Bumpy asteroid",
			accent: "#969cb0",
			shade: "#51556e",
			eyes: "#ff9642",
			personality: "Stoic",
			actions: "nod nap catch",
			hello: "hide",
			tap: "shy",
			signature: "Core scan",
			badge: ".bb./bs.b",
		},
		head: {
			neutral: "......../ccc..ccc/cc....cc/......../..cccc..",
			shell: "round",
			moving: 4,
			gear: [
				[
					5,
					6,
					"...kkkkk....kkkkk/..khhbbakkkhhaaaakk/.khhaadssdaaaaaaaadk/khaaadssssdaaaaaaddk/kbaaaaddddaaaaaaaadk/.kbaaaaaaaaaaaaaadk",
				],
				[3, 12, "..kkk/.khhak/khaadk/kbaadk/kbaadsk/.kbaadk/khaaddk/kbaaddk/.kddddk/..kkkk"],
				[23, 12, "kkk/kaadk/kadddk/kddssdk/kdsssdk/kddssdk/kadddk/kdddk/kddk/kkk"],
				[
					6,
					21,
					"..kk...........kk/.kbaak.......kdddk/kbaadddkkkkkddddk/.kkddddddddddddk/...kkkkkkkkkkkk",
				],
				[14, 1, ".kk/koyk/khyk/.kk/.kbk/.kbk/kbsk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			put(14, 1, beat ? ".kk/kyhk/khhk/.kk/.kbk/.kbk/kbsk" : ".kk/koyk/kyok/.kk/.kbk/.kbk/kbsk");
			if (beat || pulse > 2) put(12, 0, "y....y");
			const scanY = f < 20 ? 8 + Math.floor((f * 15) / 20) : 23 - Math.floor(((f - 20) * 15) / 19);
			if (scanY < 14 || scanY > 21) {
				put(8, scanY, "mhhmmmmmmmmhhm");
			} else {
				put(5, scanY, "mhm");
				put(24, scanY, "mhm");
			}
			if (scanY >= 9 && scanY <= 18) put(10, 8, ".m/mhm");
			if (scanY >= 13 && scanY <= 22) {
				put(6, 15, "m/hm");
				put(25, 16, "hm/m");
			}
			if (pulse > 2) put(13, 0, "h....h");
		},
		description:
			"The survey beacon blinks as a laser scan reveals glowing crystal veins inside the rock.",
	},
	{
		profile: {
			name: "Nebula",
			trait: "Starlight cloud",
			accent: "#f28ac4",
			shade: "#7d4ea8",
			eyes: "#ffe878",
			personality: "Whimsical",
			actions: "dance love nap",
			hello: "send",
			tap: "love",
			signature: "Star nursery",
			badge: ".pv./y.vp",
			lift: hover,
		},
		head: {
			neutral: ".c....c./c.c..c.c/.c....c./......../..c..c..",
			shell: "round",
			moving: 4,
			gear: [
				[
					3,
					4,
					"..........kkkkkk/........kkhhaaaakk/...kkkkkhhaaaappppkk/..khhaaaappppaaavvvkk/.khhhaappaaavvvvaaaadk/khaaaavvvvaaaadddaaadk/khaavvvvaaaaaaddddaadk/.kdvvvaaaaaadddddddk",
				],
				[1, 11, "..kkkk/.khaavk/khavvpk/kavvpdk/kappddk/kappddk/.kadddk/..kdddk/...kddk/....kk"],
				[22, 11, ".kkkk/kvaaak/kpvvak/kdvvak/kddpak/kddpak/kdddk/kddk/kdk/kk"],
				[6, 21, "kk..............kk/kppkk........kkvvk/.kddddvvvvvvddddk/..kkkkkkkkkkkkkk"],
				[2, 5, ".y/yhy/.y"],
				[26, 4, ".h/yhy/.h"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const spots = [
				[3, 5],
				[25, 4],
				[27, 16],
				[2, 16],
			];
			spots.forEach(([sx, sy], i) => {
				const t = (f + i * 9) % 24;
				const liftY = Math.max(2, sy - Math.floor(t / 7));
				if (t < 6) put(sx, liftY, ".y/yhy/.y");
				else if (t < 15)
					put(Math.max(0, sx - 1), Math.max(2, liftY - 1), "..h../.yhy./hhyhh/.yhy./..h..");
				else if (t < 20) put(sx, liftY, ".h/mhm/.h");
				else put(sx + 1, liftY, "w");
			});
			put(10 + beat * 3, 2, beat ? "m" : "v");
			put(18 - beat * 2, 2, beat ? "h" : "m");
			if (pulse > 2) put(14, 24, "m.h.m");
		},
		description:
			"Newborn golden stars ignite inside the pastel cloud puffs and drift upward in stardust.",
	},
];
