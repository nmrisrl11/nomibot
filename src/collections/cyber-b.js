const lowHover = (f) => Math.round(Math.sin((f * Math.PI) / 39));

export const cyberB = [
	{
		profile: {
			name: "Reel",
			trait: "Mainframe tape",
			accent: "#5278a8",
			shade: "#2d4468",
			eyes: "#78f5c8",
			personality: "Methodical",
			actions: "debug type nod",
			hello: "wave",
			tap: "wink",
			signature: "Tape seek",
			badge: "w..w/kcck",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../..cccc../........",
			shell: "square",
			moving: 0,
			gear: [
				[
					4,
					1,
					"...kkkk.../.kkhwwbkk./.khwttwbk./khwtsswtbk/kwtbkkbtbk/kwtbkkbtbk/kbwtsswtbk/.kbwttbsk./.kkbssbkk./...kkkk...",
					true,
				],
				[
					4,
					9,
					"..........kk/..kkkkkkkhhb/.khhbbbbhbbk/khbaaaaaabsk/khbaaa/kbsaaa/khbaaa/kbsaaa/khbaaa/kbsaad/khbadd/kbsddd/.kssdd/..kdddaapdyk/..kddddddddk/...kkkkkkkkk",
					true,
				],
			],
		},
		animate({ f, pulse, beat, put }) {
			const frames = [
				"...kkkk.../.kkhwwbkk./.khwttwbk./khwtsswtbk/kwtbkkbtbk/kwtbkkbtbk/kbwtsswtbk/.kbwttbsk./.kkbssbkk./...kkkk...",
				"...kkkk.../.kkhwwbkk./.khwtwtbk./khtwssbwtk/kwtbkkbtbk/kwtbkkbtbk/kbtwssbwsk/.kbwtwbsk./.kkbssbkk./...kkkk...",
				"...kkkk.../.kkhwwbkk./.khsttwbk./kwwtbbtwsk/khwbkkbwbk/khwbkkbwbk/kbwtbbtwsk/.kbwttssk./.kkbssbkk./...kkkk...",
				"...kkkk.../.kkhwwbkk./.khtwtwbk./kbtwssbwtk/kwtbkkbtbk/kwtbkkbtbk/khtwssbwsk/.kbwtwtsk./.kkbssbkk./...kkkk...",
			];
			const rev = f >= 23;
			const step = rev ? (39 - f) % 4 : f % 4;
			const opp = (4 - step) % 4;
			put(4, 1, frames[step]);
			put(18, 1, frames[opp]);
			const readGlow = f >= 12 && f <= 24;
			put(14, 9, readGlow ? "kmhm/khhk" : beat ? "ktyt/kbsk" : "kttk/kbsk");
			const led = Math.floor(f / 3) % 4;
			put(10 + led * 3, 22, readGlow ? "hh" : rev ? "mm" : "yy");
			if (readGlow) {
				put(14, 2 + beat, beat ? "h.m." : ".m.h");
				put(15, 5 - beat, "hm");
			} else if (pulse > 1) {
				put(14, 3 + beat, rev ? "m..m" : "y..y");
			}
			if (f >= 7 && f <= 31) {
				put(1 + beat, 5, rev ? "m" : "y", true);
			}
		},
		description:
			"Twin magnetic tape spools whip into a counter-rotating seek as the mainframe read head flashes.",
	},
	{
		profile: {
			name: "Vault",
			trait: "Cyber safe",
			accent: "#7e8ca3",
			shade: "#455066",
			eyes: "#5effa8",
			personality: "Guarded",
			actions: "nod inspect proud",
			hello: "hide",
			tap: "shy",
			signature: "Code unlock",
			badge: "b..b/kcck",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../..c..c../...cc...",
			shell: "square",
			moving: 3,
			gear: [
				[
					5,
					6,
					".kkkkkkkkkk/khhhhhhhhhh/khkaaaaaaaa/khaaaaaaaaa/khaaakkkkkk/khaaa/khaaa/khkaa/khaaa/khaaa/khaaa/khkad/kaadd/kaadd/kdkaa/kdddd/kddddaaaaaa/kdddddddddd/.kkkkkkkkkk",
					true,
				],
				[3, 11, "kkk/khbk/kbsk/kssk/kkk/..../..../kkk/khbk/kbsk/kssk/kkk"],
				[
					9,
					3,
					".kkkkkkkkkkkk/khhbbbbbbbbdk/kbkssskksskbk/kbksbskkrpkbk/kbkssskksskbk/kbksbskkbbkbk/kbkkkkkkkkkbk/kdddddddddddk/.kkkkkkkkkkkk",
				],
				[25, 12, "kkkkk/hbyyk/ssddk/kkkkk/...../...../kkkkk/hbyyk/ssddk/kkkkk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			if (f < 15) {
				part(0, 0);
				const key = Math.floor(f / 3) % 4;
				const kx = 12 + (key % 2) * 2;
				const ky = 5 + Math.floor(key / 2) * 2;
				put(kx, ky, beat ? "h" : "m");
				put(17, 6, beat ? "pp" : "rr");
				const dial = f % 4;
				put(17 + (dial % 2), 8, dial < 2 ? "h" : "y");
				if (f >= 6) put(13, 1, beat ? "u..u" : ".m..");
			} else if (f <= 29) {
				const pull = Math.min(2, f - 15, 29 - f);
				part(-pull, 0);
				put(12, 5, "m.m/g.g/m.m");
				put(17, 6, beat ? "hh" : "mm");
				put(17, 8, "gg");
				if (pull >= 1) {
					put(13, 0, beat ? "..h../.gmg./g.h.g" : "...g./..gh./m.g..");
					put(2, 6 + beat, ".h/mhm/.h", true);
				}
			} else {
				const ease = Math.max(0, 32 - f);
				part(-ease, 0);
				put(17, 6, "gg");
				if (pulse > 1) put(14, 1, "m..m");
			}
		},
		description:
			"The biometric keypad taps out a sequence, flashes green, and retracts the titanium deadbolts.",
	},
	{
		profile: {
			name: "Node",
			trait: "Patch hub",
			accent: "#3e4663",
			shade: "#252a40",
			eyes: "#68f6e2",
			personality: "Connected",
			actions: "type debug inspect",
			hello: "send",
			tap: "excited",
			signature: "Packet burst",
			badge: "c..y/y..c",
		},
		head: {
			neutral: "cc....cc/.c....c./......../..c..c../........",
			shell: "square",
			gear: [
				[
					5,
					6,
					".kkkkkkkkkk/khhhhhhhhhh/kbmkbybkbmk/kaskkskkask/kbaaaaaaaaa/kbaaa/kbaaa/kbsaa/kbsaa/kbsaa/kbsaa/kbsaa/kbsad/kbsad/kbsdd/kssdd/kddddaaaaaa/kddddssdddd/.kkkkkkkkkk",
					true,
				],
				[
					2,
					3,
					"...kkkkkk/..khhmmmmk/.khmuukkmmk/.kmuk...kk/kmuk/kmuk/kmuk/kmuk/kmuk/kmuk/kmuk/kmuk/kmuk/kmuk/.kmuk/..kmk/..kkk",
				],
				[
					21,
					3,
					"kkkkkk.../khyyyykk./koykkyyok/kk...kyok/.....kyok/.....kyok/.....kyok/.....kyok/.....kyok/.....kyok/.....kyok/.....kyok/.....kyok/.....kyok/....kyok./....kok../....kkk..",
				],
			],
		},
		animate({ f, pulse, beat, put }) {
			const leftPath = [
				[9, 5],
				[8, 4],
				[6, 4],
				[4, 5],
				[3, 7],
				[3, 9],
				[3, 11],
				[3, 13],
				[3, 15],
				[4, 17],
			];
			const rightPath = [
				[22, 5],
				[23, 4],
				[25, 4],
				[27, 5],
				[28, 7],
				[28, 9],
				[28, 11],
				[28, 13],
				[28, 15],
				[27, 17],
			];
			const p1 = f % leftPath.length;
			const p2 = (f + 5) % leftPath.length;
			const [lx1, ly1] = leftPath[p1];
			const [lx2, ly2] = leftPath[p2];
			put(lx1, ly1, "h");
			put(lx2, ly2, "m");
			const r1 = (rightPath.length - 1 - (f % rightPath.length)) % rightPath.length;
			const r2 = (r1 + 5) % rightPath.length;
			const [rx1, ry1] = rightPath[r1];
			const [rx2, ry2] = rightPath[r2];
			put(rx1, ry1, "h");
			put(rx2, ry2, "y");
			const ports = [7, 10, 14, 17, 21, 24];
			const activePort = Math.floor(f / 2) % ports.length;
			ports.forEach((px, i) => {
				if (i === activePort) put(px, 8, "h");
				else if ((i + beat) % 2 === 0) put(px, 8, i < 3 ? "m" : "y");
			});
			if (f >= 6 && f <= 32) {
				const rise = f % 4;
				put(12 + (f % 3), Math.max(0, 3 - rise), beat ? "hm" : "hy");
				put(18 - (f % 3), Math.max(0, 2 - (rise % 3)), beat ? "hy" : "hm");
			}
			if (pulse > 2) put(15, 0, beat ? "h." : ".h");
		},
		description:
			"Cyan and amber data packets race through the arching fiber patch cords as link LEDs ripple.",
	},
	{
		profile: {
			name: "Volt",
			trait: "Analog meter",
			accent: "#e8d8b7",
			shade: "#9e8767",
			eyes: "#ff7a3d",
			personality: "Charged",
			actions: "hop inspect shake",
			hello: "wave",
			tap: "excited",
			signature: "Peak surge",
			badge: "wrrw/.yy.",
			lift: lowHover,
		},
		head: {
			neutral: "cc....cc/cc....cc/......../.c....c./..cccc..",
			shell: "round",
			moving: 2,
			gear: [
				[
					5,
					3,
					"....kkkkkkk/..kkhhwwwww/.khwwggggyy/.khwggwwwww/khwgwwwwwww/khwwwwwwwww/khhwwwwwwww/kbbbbbbbbbb/ktttttttttt/.khaa/khaa/khaa/khaa/khaa/khaa/khaa/khaa/kdad/.kdad/..kdddddddd/...kddddddd/....kkkkkkk",
					true,
				],
				[3, 15, "kkk/khpk/kprk/krrk/kkk"],
				[11, 6, "p.../pp../.pr./..rr/...kk"],
				[25, 15, "kkk/khbk/kbsk/kssk/kkk"],
				[18, 5, "yypp/..rr"],
			],
		},
		animate({ f, beat, put }) {
			const needles = [
				[11, 6, "p.../pp../.pr./..rr/...kk"],
				[13, 5, "p../.p./.pr/..r/..kk"],
				[15, 5, "p/p/r/r/kk"],
				[16, 5, ".p/.p/r./r./kk"],
				[16, 5, "..p/.p./rp./r../kk"],
				[16, 6, "...p/..pp/.rp./rr../kk"],
			];
			let idx;
			if (f < 13) idx = Math.min(5, Math.floor(f / 2));
			else if (f <= 26) idx = f % 2 === 0 ? 5 : 4;
			else idx = Math.max(0, 5 - Math.floor((f - 26) / 2));
			if (f >= 10 && f <= 28) {
				put(10, 6, beat ? "hhyyyyyyhhpp" : "wwhhhhhhyypp");
			}
			const [nx, ny, pat] = needles[idx];
			put(nx, ny, pat);
			if (f >= 12 && f <= 27) {
				put(1, 12 + beat, beat ? ".y/hy/y." : "h./yh/.h");
				put(29, 12 + (1 - beat), beat ? "h./yh/.h" : ".y/hy/y.");
				put(21, 1 + beat, beat ? ".h./ypy" : "p.h/.y.");
			} else if (f >= 5 && f <= 33) {
				put(1, 13 + beat, "y", true);
			}
		},
		description:
			"The crimson meter needle sweeps hard into the redline while voltage arcs crackle off the terminals.",
	},
	{
		profile: {
			name: "Holo",
			trait: "Holo emitter",
			accent: "#40c4d6",
			shade: "#1e6a87",
			eyes: "#80fff0",
			personality: "Dreamy",
			actions: "look dance inspect",
			hello: "send",
			tap: "wink",
			signature: "Holo project",
			badge: ".cc./c..c",
			lift: lowHover,
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../..c..c../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					4,
					9,
					"...kkkkkkkkk/..khhlyyyyhm/.khlytttttmm/.ktttttttttt/..khaa/kkhaaa/khbaaa/kbsaaa/kbsaaa/kbsaaa/kbsaad/.kssdd/..kdd/..kdddddddd/...kddddddd/....kkkkkkk",
					true,
				],
				[11, 2, "....kk..../...khhk.../..kmuumk../.kmh..hmk./..kmuumk../...kddk.../....kk...."],
			],
		},
		animate({ f, pulse, beat, put }) {
			const bob = f % 8 < 4 ? 0 : 1;
			const py = 1 + bob;
			const spin = Math.floor(f / 3) % 4;
			const shapes = [
				"....kk..../...khhk.../..kmuumk../.kmh..hmk./..kmuumk../...kddk.../....kk....",
				"....kk..../...khhk.../...kmmk.../..kmuumk../...kmmk.../...kddk.../....kk....",
				"....kk..../...khhk.../..kmhhmk../.kmhkkhmk./..kmuumk../...kddk.../....kk....",
				"....kk..../...khhk.../..kmuumk../kmhh..hhmk/..kmuumk../...kddk.../....kk....",
			];
			put(11, 8, beat ? "u..m..m..u" : "m..u..u..m");
			put(12, 9, beat ? "hmmmmmmh" : "mhhhhhhm");
			put(11, py, shapes[spin]);
			const span = Math.min(3, Math.floor(pulse / 2) + 1);
			put(Math.max(4, 9 - span), 3 + beat, beat ? "m./m./m." : "u./h./u.", true);
			if (f >= 8 && f <= 30) {
				put(6, 7 - beat, "h", true);
			}
		},
		description:
			"The brass projector ring casts cyan light upward to spin a floating wireframe prism.",
	},
	{
		profile: {
			name: "Sentry",
			trait: "Security dome",
			accent: "#f0eef5",
			shade: "#9b9db5",
			eyes: "#ff5268",
			personality: "Vigilant",
			actions: "look inspect nod",
			hello: "hide",
			tap: "shy",
			signature: "Sector sweep",
			badge: "wrrw/.ww.",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../...cc.../........",
			shell: "round",
			moving: 1,
			gear: [
				[
					4,
					3,
					".....kkkkkkk/...kkhhhhhhh/..khhwwwwwww/.khwwaaaaaaa/.kwaakkkkkkk/kwaaksssssss/kwaakkkkkkkk/kwaaksssssss/kbbbbbbbbbbb/kddddddddddd/kkhaaa/khpaaa/krpaaa/krpaaa/krpaaa/krpaad/kssaad/kssddd/.kkddd/..kdddddddd/...kddddddd/....kkkkkkk",
					true,
				],
				[14, 7, "rppr/phhp/rppr"],
			],
		},
		animate({ f, beat, put }) {
			let ex;
			if (f < 10) ex = Math.round(14 - (f / 9) * 5);
			else if (f < 26) ex = Math.round(9 + ((f - 10) / 15) * 10);
			else ex = Math.round(19 - ((f - 26) / 12) * 5);
			const trailX = f < 10 ? ex + 2 : f < 26 ? ex - 2 : ex + 2;
			if (trailX >= 9 && trailX <= 21) put(trailX, 8, "rr");
			put(ex, 7, "rppr/phhp/rppr");
			if (f >= 14 && f <= 22) {
				put(13, 0, beat ? "p....p/..hh../p....p" : ".p..p./..pp../.p..p.");
				put(5, 14, beat ? "h/p/p" : "p/h/p", true);
			} else {
				const rx = Math.max(2, Math.min(27, ex - 1));
				put(rx, 0 + beat, beat ? "p.h.p" : ".p.p.");
				put(2 + beat, 7, f < 14 ? "p/r" : "r/p");
				put(28 - beat, 7, f >= 14 ? "p/r" : "r/p");
			}
		},
		description:
			"Its crimson optical eye glides smoothly across the armored dome slot to sweep the sector.",
	},
	{
		profile: {
			name: "Scan",
			trait: "Barcode reader",
			accent: "#f2bd3a",
			shade: "#a66f1f",
			eyes: "#ff4f66",
			personality: "Snappy",
			actions: "inspect nod catch",
			hello: "wave",
			tap: "excited",
			signature: "Line beep",
			badge: "kwkw/krrk",
		},
		head: {
			neutral: "ccc..ccc/......../......../..c..c../...cc...",
			shell: "square",
			moving: 1,
			gear: [
				[
					4,
					4,
					"..kkkkkkkkkk/.khhhaaaaaaa/khaaakkkkkkk/khssksssssss/khsskkkkkkkk/ksssksssssss/kssskkkkkkkk/kddddddddddd/kkhaaa/khskaa/khakaa/khskaa/khakaa/khskaa/khskad/ksskad/ksskdd/.kkkdd/..kdddaaaagk/..kddddddddk/...kkkkkkkkk",
					true,
				],
				[9, 8, "rrrrpphhpprrrr"],
			],
		},
		animate({ f, beat, put }) {
			if (f < 26) {
				put(10, 0, "kkkkkkkkkkkk/kwwkwwkkwkwk/kwwkwwkkwkwk/kkkkkkkkkkkk");
				if (f >= 5) {
					const sy = 1 + (Math.floor(f / 3) % 2);
					put(9, sy, beat ? "ppphhhhhhppppp" : "rrppphhhhpprrr");
					put(9, 8, beat ? "ppphhhhhhppppp" : "rrppphhhhpprrr");
					const dot = 10 + ((f * 2) % 10);
					put(dot, 4, "pp");
					put(dot, 7, "hh");
				} else {
					put(9, 8, "rrrrpphhpprrrr");
				}
			} else if (f <= 35) {
				put(9, 8, "mmmmhhhhhhmmmm");
				put(20, 22, beat ? "hh" : "gg");
				const wave = Math.min(2, Math.floor((f - 26) / 3));
				put(Math.max(0, 3 - wave), 5, beat ? ".g/h./.g" : ".m/g./.m", true);
				put(12, 1, beat ? "..h../.ghg./g...g" : "..g../.mhm./.....");
			} else {
				put(9, 8, "rrrrpphhpprrrr");
			}
		},
		description:
			"A crisp red laser line sweeps across a floating barcode until the green indicator chimes ok.",
	},
	{
		profile: {
			name: "Plug",
			trait: "Power adapter",
			accent: "#d9d4e3",
			shade: "#7d7b99",
			eyes: "#5cf2a4",
			personality: "Reliable",
			actions: "nod proud stretch",
			hello: "wave",
			tap: "excited",
			signature: "Power link",
			badge: "y..y/wccw",
		},
		head: {
			neutral: "cc....cc/cc....cc/cc....cc/......../..cccc..",
			shell: "square",
			gear: [
				[8, 1, ".kkk./khyyk/khkyk/khyyk/khyyk/khyyk/kyytk/kyytk/ktttk", true],
				[
					5,
					9,
					".kkkkkkkkkk/khhhhhhhhhh/khaaaaaakyy/khaaaaaakss/khaaa/khkaa/khaaa/khkaa/khaaa/khkaa/khaaa/khkad/kaadd/kddddaaaaaa/kdddddddddd/.kkkkkkkkkk",
					true,
				],
			],
		},
		animate({ f, pulse, beat, put }) {
			if (f < 8) {
				put(13, 3 + beat, beat ? "h." : ".y", true);
				put(14, 11, beat ? "hyyh" : "yyyy");
			} else if (f <= 28) {
				const bolt = f % 3;
				put(
					13,
					2,
					bolt === 0
						? "h....h/.yhmy./..mh.."
						: bolt === 1
							? ".y..y./hmhhmh/.u..u."
							: "..hh../yh..hy/..mm..",
				);
				const gleamY = 2 + (f % 5);
				put(9, gleamY, "hh", true);
				put(14, 11, beat ? "hmmh" : "mhhm");
				const ring = Math.min(3, Math.floor((f - 8) / 4));
				put(Math.max(2, 6 - ring), 2 + beat, beat ? ".m/h./.m" : ".y/h./.y", true);
			} else {
				put(14, 11, "gmmg");
				if (pulse > 0) put(13, 2 + beat, "y....y");
			}
		},
		description:
			"Electric sparks arc cleanly between the twin brass power prongs as the status LED locks green.",
	},
	{
		profile: {
			name: "Cell",
			trait: "Fusion battery",
			accent: "#34b87a",
			shade: "#1b664b",
			eyes: "#85ffba",
			personality: "Energetic",
			actions: "hop dance proud",
			hello: "wave",
			tap: "excited",
			signature: "Full charge",
			badge: ".bb./cooc",
			lift: lowHover,
		},
		head: {
			neutral: "cc....cc/cc....cc/......../.c....c./..cccc..",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					1,
					"......kkkkk/.....khhbbb/.....kbbsss/.kkkkkkkkkk/khhhhhhhhhh/khwkkkkkkkk/khwkkkkkkkk/khwkkkkkkkk/khwkkkkkkkk/khwkkkkkkkk/kbbbbbbbbbb/kdddddddddd/khaa/khga/khaa/khga/khaa/khga/khgd/kaad/.kdd/..kdddddddd/...kddddddd/....kkkkkkk",
					true,
				],
				[8, 6, "hhh.ggg.sss.sss/ggg.ggg.sss.sss/ggg.ggg.sss.sss/ggg.ggg.sss.sss"],
			],
		},
		animate({ f, beat, put }) {
			const bars = f < 5 ? 1 : f < 10 ? 2 : f < 15 ? 3 : f <= 30 ? 4 : f <= 34 ? 3 : 2;
			const sweep = f % 4;
			const cols = [
				[8, bars >= 4 ? (sweep === 0 ? "hhh" : "mmm") : "ggg"],
				[12, bars >= 2 ? (bars >= 4 && sweep === 1 ? "hhh" : "ggg") : "sss"],
				[16, bars >= 3 ? (bars >= 4 && sweep === 2 ? "hhh" : "mmm") : "sss"],
				[20, bars >= 4 ? (sweep === 3 ? "hhh" : "mmm") : "sss"],
			];
			for (const [cx, fill] of cols) {
				const top = fill === "sss" ? "sss" : "hhh";
				put(cx, 6, `${top}/${fill}/${fill}/${fill}`);
			}
			for (let s = 0; s < bars; s++) {
				const sy = 18 - s * 2;
				if (sy >= 14) put(7, sy, bars === 4 && beat ? "h" : "m", true);
			}
			if (bars === 4) {
				put(12, 2, beat ? "hhhhhh" : "hmmmmh");
				const sp = f % 3;
				put(2, 5 + sp, beat ? ".m./hgh/.m." : ".h./mgm/.h.", true);
				put(1, 13 + (1 - beat), beat ? "y/h" : "m/h", true);
			} else if (f >= 4) {
				put(3, 8 + (f % 3), "g", true);
			}
		},
		description:
			"Neon charge bars fill up behind the ribbed glass chamber until the fusion cell hits overdrive.",
	},
	{
		profile: {
			name: "Term",
			trait: "Amber terminal",
			accent: "#4d4542",
			shade: "#2d2829",
			eyes: "#ffb838",
			personality: "Focused",
			actions: "type debug coffee",
			hello: "send",
			tap: "wink",
			signature: "Prompt blink",
			badge: "c.yy/.c..",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../....cc../........",
			shell: "square",
			moving: 1,
			gear: [
				[
					4,
					4,
					".kkkkkkkkkkk/khhllaaaaaaa/khaakkkkkkkk/khaaksssssss/khaakkkkkkkk/khaakkkkkkkk/khaakkkkkkkk/kddaksssssss/kdddaaaaaaaa/khaa/khka/khaa/khka/khaa/khka/khad/kdkd/kddd/.kdddddddddd/.kdwkwkwkwwd/.kdddddddddd/..kkkkkkkkkk",
					true,
				],
				[9, 8, "y..yy/.y.yy/y..yy"],
			],
		},
		animate({ f, beat, put }) {
			if (f < 9) {
				put(9, 8, "y/.y/y");
				if (f % 4 < 2) put(12, 8, "hh/yy/yy");
			} else if (f <= 24) {
				const typed = Math.min(5, Math.floor((f - 9) / 3) + 1);
				put(9, 8, "y/.y/y");
				for (let i = 0; i < typed; i++) {
					put(12 + i * 2, 9, i % 2 === 0 ? "y" : "o");
				}
				const cx = Math.min(21, 12 + typed * 2);
				if (beat || f % 3 !== 0) put(cx, 8, "hh/yy/yy");
				const keyX = 7 + ((f * 2) % 16);
				put(keyX, 23, "h");
			} else if (f <= 34) {
				put(9, 8, beat ? "hh.yy.hh.yy.hh" : "yy.hh.yy.hh.yy");
				put(9, 10, beat ? "oo.oo.oo.oo.oo" : "yy.yy.yy.yy.yy");
				const rise = Math.min(3, Math.floor((f - 25) / 3));
				put(12 + beat, Math.max(0, 3 - rise), beat ? "h.y.h" : "y.h.y");
				put(18 - beat, Math.max(0, 2 - rise), "o");
			} else {
				put(9, 8, "y/.y/y");
				if (beat) put(12, 8, "yy/yy/yy");
			}
		},
		description:
			"An amber block cursor blinks across the hooded terminal prompt as retro keycaps tap out a command.",
	},
];
