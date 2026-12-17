const hover = (f) => Math.round(2 * Math.sin((f * Math.PI) / 39));
const glide = (f) => Math.round(Math.sin((f * Math.PI) / 39));
const swell = (f) => Math.round(Math.abs(Math.sin((f * Math.PI) / 19.5)));

export const oceanBots = [
	{
		profile: {
			name: "Beacon",
			trait: "Striped lighthouse",
			accent: "#ff625c",
			shade: "#a82a3d",
			eyes: "#fff082",
			personality: "Watchful",
			actions: "look proud nod",
			hello: "wave",
			tap: "wave",
			signature: "Harbor sweep",
			badge: "oooo/wwww",
		},
		head: {
			neutral: "ccc..ccc/.c....c./......../..c..c../...cc...",
			shell: "square",
			gear: [
				[
					8,
					1,
					".......kk......./......khyk....../....kkhaadkk..../...khaaaaaadk.../..kkkkkkkkkkkk../..kwkyhhyykwbk../..kwkyhhhykwbk../..kbbkyyykbbbk../kkkkkkkkkkkkkkkk/kskhwwwwwwwwbksk/.kkkkkkkkkkkkkk.",
				],
				[7, 12, "khwwwwwwwwwwwwwwbk/kbbbbbbbbbbbbbbbbk"],
				[
					5,
					14,
					"..kak/..kak/..kwk/..kbk/..kak/.kkak/.khwk/.kbbk/khaaaaaaaaa/kdddddddddd/.kkkkkkkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put }) {
			const dir = Math.sin((f * Math.PI) / 19.5);
			const len = Math.round(Math.abs(dir) * 13);
			put(14, 6, Math.abs(dir) > 0.25 ? "hhhh/hhhh" : "yyyy/yyyy");
			for (let i = 0; i < len; i++) {
				const x = dir >= 0 ? 18 + i : 13 - i;
				put(x, i < 3 ? 6 : i < 7 ? 5 : 4, i < 3 ? "h/h" : i < 7 ? "l/h/y/l" : "l/y/h/y/y/l");
			}
			if (len >= 8) put(dir >= 0 ? 28 : 1, 1 + beat, ".o./yhy/.o.");
		},
		description: "The lantern flares bright and sweeps a golden beam across the harbor.",
	},
	{
		profile: {
			name: "Buoy",
			trait: "Harbor bell buoy",
			accent: "#ff7d47",
			shade: "#b83b36",
			eyes: "#8ef7ff",
			personality: "Steadfast",
			actions: "hop wave nod",
			hello: "wave",
			tap: "excited",
			signature: "Swell clang",
			badge: "owwo/o..o",
			lift: swell,
		},
		head: {
			neutral: "cc....cc/cc....cc/......../.c....c./..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[13, 5, "..kk../.khyk./khyydk/kddddk/..ky.."],
				[
					9,
					1,
					"......k/.....kc/...kkkk/..khakk/..kak../.khk.../.kak.../kkwk.../kwwk.../kbbkkkk",
					true,
				],
				[8, 12, ".khwwwww/khbbbbbb", true],
				[4, 16, ".kkk/kbbk/kskk/.kkk/..kkka/..khhw/.kkhwwwwwwww/.kdddddddddd/..kkkkkkkkkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			const swing = Math.round(2 * Math.sin(f * 0.7));
			part(swing, 0);
			put(14, 2, beat ? "hh" : "cc", true);
			if (Math.abs(swing) >= 1)
				put(
					swing > 0 ? 23 : 6,
					4 + beat,
					swing > 0 ? ".o./..y/y.o/..y/.o." : ".o./y../o.y/y../.o.",
				);
			for (let i = 0; i < 3; i++) put(3 + ((f + i * 9) % 24), 24 + ((i + beat) % 2), "ucm");
		},
		description: "Rolling swells rock the float as the hanging bell clangs inside the cage.",
	},
	{
		profile: {
			name: "Helm",
			trait: "Wooden ship wheel",
			accent: "#d48c52",
			shade: "#7c4335",
			eyes: "#ffe178",
			personality: "Resolute",
			actions: "proud look wave",
			hello: "wave",
			tap: "wave",
			signature: "Hard starboard",
			badge: ".yy./yooy",
		},
		head: {
			neutral: "ccc..ccc/.cc..cc./......../..c..c../...cc...",
			shell: "round",
			moving: 0,
			gear: [
				[
					1,
					2,
					".............kk/............khl/............ktl/.............kt/....kk.......ky/...khlk......kt/...ktdk......kt/....kkak....kkt/......kyk....../.......kak...../.............../.............../.............../.kk............/khlkkk........./ktlytak......../kddkkk........./.kk............/.............../......kyk....../....kkak......./...khlk......../...ktdk......../....kk......kkt",
					true,
				],
				[
					7,
					11,
					"...kkhlla/..khllyya/.khlaaaat/.ky....../kla....../kta....../kya....../kta....../kda....../.ky....../.kd....../..kdtddtt/...kdyyd./....kkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put }) {
			const rot = Math.sin((f * Math.PI) / 39) * Math.PI * 0.75;
			for (let i = 0; i < 8; i++) {
				const ang = (i * Math.PI) / 4 + rot;
				const cos = Math.cos(ang);
				const sin = Math.sin(ang);
				const ry = sin < 0 ? 0.92 : 0.62;
				for (const [r, ch] of [
					[8.5, "kt"],
					[9.5, "ky"],
					[10.5, "ka"],
				]) {
					const x = Math.max(1, Math.min(29, Math.round(15 + r * cos)));
					const y = Math.max(1, Math.min(24, Math.round(17 + r * ry * sin)));
					put(x, y, ch);
				}
				const kx = Math.max(0, Math.min(28, Math.round(14 + 12.2 * cos)));
				const ky = Math.max(1, Math.min(22, Math.round(15.5 + 12.2 * ry * sin)));
				put(kx, ky, ".kk./khlk/ktdk/.kk.");
			}
			if (f > 14 && f < 25) put(14, 1 + beat, ".o./yhy/.o.");
			else put(f < 19 ? 23 : 5, 3 + beat, f < 19 ? "o../.y./..h/.o." : "..o/.y./h../.o.");
		},
		description: "The eight wooden spokes spin hard to starboard before locking back on course.",
	},
	{
		profile: {
			name: "Naut",
			trait: "Brass diving helmet",
			accent: "#e5b34c",
			shade: "#94612c",
			eyes: "#7df5e8",
			personality: "Intrepid",
			actions: "inspect walk nod",
			hello: "send",
			tap: "wink",
			signature: "Deep bubble",
			badge: "y..y/oooo",
		},
		head: {
			neutral: ".cc..cc./cc....cc/.cc..cc./......../...cc...",
			shell: "round",
			gear: [
				[
					7,
					3,
					".......kkkk......./......khbbk......./....kkhhhhakkk..../...khhhaaaaaadk.../..khhaaaaaaaaadk../.khhayaaaaaaayadk./.khaaaaaaaaaaaadk./khhkkkkkkkkkkkkddk/khayyhayyhayydyddk/khaaakkkkkkkkkaddk/kyaaaaaaaaaaaaaydk",
				],
				[
					4,
					15,
					".kkk/khykk/kyckk/kddkk/.kkk/..kk/...kk/..kkhaaaaaaa/.kkyaydyaydy/.kdddddddddd/..kkkkkkkkkk",
					true,
				],
				[25, 12, "kkk/kbskk/..kbsk/...kbk/...ksk/...kbk/...ksk/...kbk/..kbsk/.kbsk/kbsk/kkk"],
			],
		},
		animate({ f, beat, put }) {
			if (f < 30) put(14, 2, ".kk./khbk/kssk");
			put(5, 17, beat ? "h" : "c", true);
			for (let i = 0; i < 4; i++) {
				const t = (f + i * 7) % 20;
				const by = 6 - Math.floor(t / 3);
				const bx = (i % 2 ? 18 : 10) + Math.round(2 * Math.sin(t / 2.2 + i));
				if (by >= 0 && by <= 6)
					put(bx, by, t < 6 ? ".u/ch/.u" : t < 14 ? ".kk./khck/kuck/.kk." : "u.u/.c./u.u");
			}
		},
		description: "The top exhaust valve pops open and releases a stream of deep-sea bubbles.",
	},
	{
		profile: {
			name: "Sub",
			trait: "Mini bathysphere",
			accent: "#ffd046",
			shade: "#c27b24",
			eyes: "#78f7ff",
			personality: "Adventurous",
			actions: "inspect look hop",
			hello: "hide",
			tap: "excited",
			signature: "Periscope up",
			badge: ".cc./oooo",
		},
		head: {
			neutral: ".cc..cc./c.c..c.c/.cc..cc./......../..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[14, 4, ".kkkkk/kbbhck/ksskkk/kbk..."],
				[10, 7, "..kkkkkkkk../.khhhaaaadk./.kaaccyaadk./kkddddddddkk/khyaaaaaaydk"],
				[
					2,
					15,
					"..kkkk/.khbbkk/kbbssak/kssddak/.kkkkak/.....kdk/......kk/.......kpooooo/........krrrrr/.........kkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put }) {
			const rise = Math.min(3, Math.floor(f / 3), Math.floor((39 - f) / 3));
			const py = 4 - rise;
			const left = f >= 15 && f < 27;
			for (let y = py + 3; y <= 7; y++) put(14, y, "kbk");
			put(left ? 11 : 14, py, left ? ".kkkkk/kchbbk/kkkssk" : ".kkkkk/kbbhck/ksskkk");
			if (rise === 3) {
				const ring = (f - 9) % 6;
				put(
					left ? 8 - ring : 20 + ring,
					py,
					left ? (ring < 3 ? ".u/ch/.u" : "u../.c./u..") : ring < 3 ? "u./hc/u." : "..u/.c./..u",
				);
				put(14, 9, beat ? "hh" : "cc");
			}
			put(3, 17, beat ? "cc" : "yy", true);
		},
		description: "The periscope telescopes upward, scans both ways and sends a sonar ping.",
	},
	{
		profile: {
			name: "Jelly",
			trait: "Glowing sea nettle",
			accent: "#d88bff",
			shade: "#7c44b5",
			eyes: "#79ffe9",
			personality: "Drifting",
			actions: "nap dance stretch",
			hello: "send",
			tap: "shy",
			signature: "Drift pulse",
			badge: ".vv./c.c.",
			lift: hover,
		},
		head: {
			neutral: "......../cc....cc/.c....c./......../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					3,
					4,
					"........kkkkk/......kkhhhaa/....kkhhaaamm/...khaamhaaaa/..khhaaavaaaa/.khaavaaaappv/.khaaappvvppp/khhppvvvppvvv/kaappvppvvppv/kddkddkddkddd/.kk.kk.k.....",
					true,
				],
				[3, 15, "kpk/.kpk/.kmk/kpk/kvk/.kpk/.kmk/.kvk/..kk", true],
				[9, 22, "kdpvvvm/.kddddd", true],
			],
		},
		animate({ f, pulse, beat, put }) {
			const band = 5 + ((f >> 1) % 8);
			put(8, band, "mh.hm", true);
			if (pulse >= 3) put(11, 5, "h.m.h", true);
			for (let row = 0; row < 10; row++) {
				const sway = Math.round(1.5 * Math.sin(f * 0.45 - row * 0.65));
				put(3 + sway, 15 + row, row % 3 === beat ? "kmk" : row % 2 ? "kpk" : "kvk", true);
			}
			put(1 + beat, 11 - (f % 8), "p/u", true);
			put(6, 2 + ((f >> 2) % 2), beat ? ".v/vm" : ".p/ph", true);
		},
		description: "A neon glow ripples down the bell as trailing tentacles sway in the current.",
	},
	{
		profile: {
			name: "Pearl",
			trait: "Open clam shell",
			accent: "#f7b2c4",
			shade: "#a85c82",
			eyes: "#fff6c4",
			personality: "Graceful",
			actions: "shy love wink",
			hello: "hide",
			tap: "love",
			signature: "Shell gleam",
			badge: ".hh./pwwp",
		},
		head: {
			neutral: "......../.cc..cc./c......c/......../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					3,
					4,
					".........kkkk/......kkkhhaw/....kkhhaawaa/..kkhhawaaada/.khhawaadaaaw/.khawadaawaad/khawadaaawada/kdwadaaaaawad/kdddaaaaaaddd/.kddkkkkkkkkk/..kk.........",
					true,
				],
				[13, 6, ".kkkk./khhwwk/khwwwk/kwwllk/.kllk./..kk.."],
				[
					5,
					15,
					".kk/kwa/kad/kwa/kad/.kad/.kkad/..kkhaaaawa/...kdaadaad/....kdddddd/.....kkkkkk",
					true,
				],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const rise = Math.min(3, Math.ceil(pulse * 0.75));
			part(0, -rise);
			if (rise >= 1) {
				const ray = Math.min(3, rise);
				put(15, Math.max(0, 6 - rise - ray), "y/h", true);
				put(14, 11 - rise, "yc", true);
				put(12 - ray, 8 - rise, "yh");
				put(18 + ray, 8 - rise, "hy");
			}
			put(2 + ((f >> 1) % 4), 2 + beat * 2, beat ? ".u./uhu/.u." : ".y./yhy/.y.", true);
			put(5 + beat, 13 - (f % 3), "y", true);
		},
		description: "The pearl rises above the scalloped crest and scatters a burst of nacre light.",
	},
	{
		profile: {
			name: "Anchor",
			trait: "Iron fluke crest",
			accent: "#7a95bd",
			shade: "#43567d",
			eyes: "#ffd96e",
			personality: "Grounded",
			actions: "proud nod stretch",
			hello: "wave",
			tap: "wave",
			signature: "Drop anchor",
			badge: ".bb./boob",
		},
		head: {
			neutral: "ccc..ccc/cc....cc/......../......../..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					8,
					1,
					".....kkk/....khb./....kbs./.....kkk/.kkkkkkk/khbbaaab/.kkkkkdd/......ka/......kd",
					true,
				],
				[
					2,
					11,
					".....kltltltlt/.....kdddddddd/.....k......../..kk........../.khhk........./khabk........./kkdak........./..kadk......../..kaadk......./...kaddk....../....kddk....../.....kktltltlt/......kddddddd/.......kkkkkkk",
					true,
				],
			],
		},
		animate({ f, put, part }) {
			const drop = f < 7 ? -1 : f < 10 ? 0 : f < 24 ? 2 : f < 31 ? 1 : 0;
			part(0, drop);
			if (f >= 10 && f < 26) {
				const s = f - 10;
				const sy = Math.max(3, 13 - Math.min(8, s));
				put(Math.min(2, s >> 2), sy, s < 6 ? ".u./uhc/duu" : "u.m/.h./.u.", true);
				if (f < 18) put(11, 10 - (f % 2), "o.y", true);
			}
			if (f >= 24) put(15, f % 2, "b/s/b", true);
		},
		description: "The iron crossbar drops with a splash of foam before winching back upright.",
	},
	{
		profile: {
			name: "Coral",
			trait: "Reef branch",
			accent: "#ff8373",
			shade: "#b84452",
			eyes: "#79f8dc",
			personality: "Lively",
			actions: "dance love hop",
			hello: "send",
			tap: "dance",
			signature: "Reef shimmer",
			badge: "o..c/.oc.",
		},
		head: {
			neutral: ".c....c./c.c..c.c/......../..c..c../...cc...",
			shell: "round",
			moving: 3,
			gear: [
				[
					2,
					2,
					"....kk..../...khhk.../.kkkaak.../khhkaadk../kaakkadk../.kadkaadk./..kadkaadk/...kkhaadk/.....kaddk/......kddk",
				],
				[
					13,
					2,
					"...........kk.../.kk.......khhk../khhk..kk..kaakkk/kmmk.khhk.kadhak/kmgk.kaak.kaadk./.kgdkkadkkaadk../..kgkkaadaadk.../..kggkaaaaadk.../..kkkkdddddk....",
				],
				[4, 16, ".kk./kmmk/kggk/.kk./..../..../.....khaaamg/......kdddgg/.......kkkkk", true],
				[10, 4, ".h/hc/.u"],
			],
		},
		animate({ f, beat, put }) {
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 7) % 14;
				const by = 9 - Math.floor(t * 0.65);
				const bx = [9, 17, 22][i] + ((t >> 2) % 2);
				put(bx, by, t < 9 ? ".u/uh/.u" : "u.u");
			}
			const tips = [
				[5, 2],
				[13, 3],
				[18, 4],
				[23, 2],
			];
			for (let i = 0; i < 4; i++) {
				if ((Math.floor(f / 3) + i) % 4 < 2)
					put(tips[i][0], tips[i][1], i % 2 ? ".u./uhu/.u." : ".o./yhy/.o.");
			}
			put(5, 17, beat ? "hh" : "cc", true);
		},
		description: "Luminous polyps twinkle across the coral antlers while sea bubbles float up.",
	},
	{
		profile: {
			name: "Squid",
			trait: "Deep-sea squid",
			accent: "#6f86f5",
			shade: "#3c469e",
			eyes: "#72fff0",
			personality: "Elusive",
			actions: "wink look shy",
			hello: "hide",
			tap: "wink",
			signature: "Ink puff",
			badge: "c.c./.oo.",
			lift: glide,
		},
		head: {
			neutral: "c......c/.cc..cc./.cc..cc./......../...cc...",
			shell: "round",
			gear: [
				[
					4,
					1,
					"...........k/..........kh/.........kha/........khaa/......kkhaac/....kkhhaaam/..kkhaaaacaa/.khaaadaaaca/khaddkkkaaaa/.kkkk..khaaa/.......khaac/......khaaaa/.....khaaaaa",
					true,
				],
				[4, 18, ".kk./khak/kack/.kadk/..kkdaaaaca/...kddddddd/....kkkkkkk", true],
			],
		},
		animate({ f, beat, put }) {
			put(14, 11 - ((f >> 1) % 7), beat ? "h" : "m", true);
			put(6, 8, beat ? "hc" : "cm", true);
			if (f >= 4 && f <= 34) {
				const t = f - 4;
				const cx = Math.max(0, 4 - Math.floor(t / 4));
				const cy = 16 - Math.floor(t / 5);
				put(
					cx,
					cy,
					t < 7
						? ".vvv./vkskv/vsdcv/.vvv."
						: t < 22
							? "..vvv../.vkkdv./vskckdv/vsdkskv/.vssdv./..vvv.."
							: ".v..c/v.s.v/.c.v.",
				);
			}
			if (f >= 8 && f <= 30) {
				const rx = Math.min(26, 23 + Math.floor((f - 8) / 5));
				const ry = 16 - Math.floor((f - 8) / 6);
				put(rx, ry, f < 22 ? ".vvv./vkskv/vscdv/.vvv." : "v..c/.v.v");
			}
		},
		description: "Cyan mantle spots flash as twin glowing ink puffs billow into the deep.",
	},
	{
		profile: {
			name: "Crab",
			trait: "Tidepool crab",
			accent: "#ff5d47",
			shade: "#b52a38",
			eyes: "#ffe87a",
			personality: "Snappy",
			actions: "walk dance hop",
			hello: "wave",
			tap: "excited",
			signature: "Claw snap",
			badge: "o..o/oyyo",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../c......c/.cccccc.",
			shell: "round",
			moving: 0,
			gear: [
				[1, 10, ".kk..kk/khk.khk/kak.kak/kaakak./khaaaak/kaaaadk/.kaddk./..kadkk/...kkdk", true],
				[
					5,
					5,
					".....kkk.../....khwkk../....kwkkk../.....kak.../.....kak.../.....kdkkkk/.....khhhaa/....khaaaaa/...khaaaadd",
					true,
				],
				[5, 20, ".kkk/kadk/.kkdaaaaa/kadkddddd/.kk.kkkkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			const first = f >= 8 && f <= 14;
			const second = f >= 22 && f <= 29;
			const shut = first || second;
			const up = shut ? -2 - Number(f === 11 || f === 25) : -beat;
			if (shut) {
				const age = first ? f - 8 : f - 22;
				put(1, 10 + up, "..kkk../.khhhk./khaaak./khaaaak/kaaaadk/.kaddk./..kadkk/...kkdk", true);
				put(
					1 + Math.min(2, age >> 1),
					Math.max(1, 5 - (age >> 1)),
					age < 4 ? ".o./yhy/.o." : "o.y/.h.",
					true,
				);
				put(10, 6, beat ? "hh" : "yy", true);
			} else {
				part(0, up);
				if (f > 14 && f < 22) put(3, 9 - (f - 14), ".u/h.", true);
			}
		},
		description: "Both raised pincers snap shut twice with bright sparks above the tips.",
	},
	{
		profile: {
			name: "Bottle",
			trait: "Message bottle",
			accent: "#66d9c4",
			shade: "#2b8085",
			eyes: "#fff1a8",
			personality: "Romantic",
			actions: "love look nap",
			hello: "send",
			tap: "love",
			signature: "Tide letter",
			badge: ".ww./cppc",
		},
		head: {
			neutral: ".cc..cc./c......c/......../.c....c./..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[13, 1, ".kkkk./kllttk/kltttk/.kttk."],
				[
					6,
					5,
					".....kkkkkkkkkk...../.....khhaaaaddk...../......khlwwddk....../......khlwpddk....../....kkhhaaaaddkk..../..kkhhhaaaaaadddkk../.khhaaaaaaaaaaaaddk./.khaaammmmmaaaaaddk.",
				],
				[
					7,
					13,
					"khh............ddk/kh.............ddk/kh.............ddk/kw.............ddk/kh.............ddk/ka.............ddk/ka.............ddk/ka.............ddk/kd.............ddk/kdlwwwwpprwwwwlddk/.kddddddddddddddk./..kkkkkkkkkkkkkk..",
				],
			],
		},
		animate({ f, beat, put, part }) {
			if (f < 6 || f > 33) {
				part(beat ? 1 : 0, -1);
				return;
			}
			put(13, 5, "kssssk");
			const t = Math.min(10, f - 6, 33 - f);
			const cx = 13 - Math.min(9, t + 1);
			const cy = Math.max(0, 1 + Math.round((t * (t - 7)) / 10));
			put(cx, cy, ".kkkk./kllttk/kltttk/.kttk.");
			if (f >= 9 && f <= 31) {
				const u = Math.min(5, f - 8, 32 - f);
				put(
					u < 3 ? 13 : 12,
					u < 3 ? 5 - u : Math.max(0, 4 - u),
					u < 3
						? ".kkkk./kwwwlk/klppwk/.kkkk."
						: "kkkkkkkk/kwwwwwwk/kwsssswk/kwsppswk/kllllllk/kkkkkkkk",
				);
			}
			if (f >= 12 && f <= 28) put(22 + beat, 1 + (f % 3), ".o./yhy/.o.");
		},
		description: "The cork pops free as a tiny sealed scroll unfurls above the glass neck.",
	},
	{
		profile: {
			name: "Whale",
			trait: "Pocket whale",
			accent: "#4c90eb",
			shade: "#284f9e",
			eyes: "#99f6ff",
			personality: "Gentle",
			actions: "love nap wave",
			hello: "send",
			tap: "love",
			signature: "Spout mist",
			badge: "c..c/owwo",
		},
		head: {
			neutral: "......../cc....cc/......../.c....c./..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[13, 3, ".u..u./uh..hu/..cu.."],
				[
					6,
					6,
					"....kkkkkk/..kkhhhaas/.khhhaaaaa/.khaaaaaaa/khaaaaaaaa/kaaaaaaaaa/kaaaaaaaaa/kaaaaaaaad/.kad",
					true,
				],
				[
					2,
					15,
					".kk.../khhk../kaadk./.kaadk/..kddk/...kk./......kk../.......kwwlwwl/........kbbwbb/.........kkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put }) {
			const rise = Math.min(5, Math.floor(f / 2), Math.floor((39 - f) / 2));
			for (let i = 0; i < rise; i++) put(15, 5 - i, i % 2 === beat ? "ch" : "uh", true);
			if (rise >= 3) {
				put(12, 1, ".uuh", true);
				put(10, 2, ".uc.", true);
				put(8, 3 + beat, "u.c", true);
				put(6 + beat, 4 + (f % 5), "u/h", true);
			}
			if (rise === 5) put(4, 12 + beat, ".u/hc/.u", true);
		},
		description: "A sparkling twin-arc water spout erupts from the blowhole and rains sea mist.",
	},
	{
		profile: {
			name: "Shell",
			trait: "Nautilus spiral",
			accent: "#f7d8b5",
			shade: "#c47762",
			eyes: "#82f2e8",
			personality: "Timeless",
			actions: "look nap inspect",
			hello: "hide",
			tap: "shy",
			signature: "Spiral glow",
			badge: "owwo/rwwr",
		},
		head: {
			neutral: ".c....c./.cc..cc./......../..c..c../...cc...",
			shell: "round",
			gear: [
				[
					5,
					2,
					"......kkkkkkkkkk....../....kkhhhaaaadddkk..../..kkhhawaaadaaaaddkk../.khhawaadkkkkddaaaddk./.khaaadkkhhwwkkdaaadk./khaaadkhwakkkwdkdaaadk/khaaakkhwkotkwkddaaadk/kdhaadkkhwwkkwdaaaaddk/kddaaadkkkkkwwdaaaaddk/.kddaaaaaaawwaaaaaddk./.kkddaaaaaaaaaaaaddkk./..kddddaaaaaaaaaddddk.",
				],
				[5, 15, ".kk/kwa/kda/kwa/kda/.kad/..kkd/...kkhaaaad/....kddwddw/.....kkkkkk", true],
			],
		},
		animate({ f, beat, put }) {
			const pts = [
				[7, 9],
				[8, 6],
				[11, 4],
				[15, 3],
				[19, 4],
				[22, 6],
				[23, 9],
				[20, 10],
				[15, 10],
				[13, 8],
				[15, 7],
				[17, 8],
			];
			const idx = Math.floor((f * 11) / 30) % pts.length;
			for (let k = 0; k < 3; k++) {
				const [px, py] = pts[(idx - k + pts.length) % pts.length];
				put(px, py, k === 0 ? "hm" : k === 1 ? "cy" : "u");
			}
			if (f >= 10 && f <= 28) {
				put(2 + beat, 4 + ((f >> 1) % 5), beat ? ".u./cch/.u." : ".o./yhy/.o.", true);
				put(15, 8, beat ? "hh" : "cc");
			}
		},
		description: "A luminous ripple traces the nautilus chambers inward until the whorl shines.",
	},
	{
		profile: {
			name: "Otter",
			trait: "Sea otter",
			accent: "#b87b56",
			shade: "#6e4234",
			eyes: "#ffe484",
			personality: "Playful",
			actions: "hop catch love",
			hello: "wave",
			tap: "dance",
			signature: "Clam tap",
			badge: ".ww./o..o",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../..c..c../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					6,
					"..kkk....../.khaak...../.kappkk..../..kadkkkkkk/..khhaaaaaa/.khaaaaaaaa/.kaaaaaaaaa/.kaaaaaaaaa/.kdaa....../khlwa....../kwwla....../kslwa....../.kwwa....../.klwa....../..kda....../...kd....../...kkhwwwww/....kllllll/.....kkkkkk",
					true,
				],
				[12, 6, "..kkkk../.khhwwk./khwlwwlk/kwwllwwk/.kllllk./..kkkk.."],
			],
		},
		animate({ f, beat, put, part }) {
			const tap1 = f >= 9 && f <= 14;
			const tap2 = f >= 22 && f <= 28;
			if (tap2 && f >= 24) {
				put(12, 5, ".kkkkkk./khhwwhhk/kwwppwwk/.kllllk./..kkkk..");
			} else part(0, tap1 ? -1 : 0);
			const py = tap1 || tap2 ? 4 : Math.max(1, 3 - beat);
			const step = f < 19 ? f : f - 19;
			const px = 20 - Math.min(3, Math.floor(step / 3));
			put(px, py, ".kk./khbk/kbsk/.kk.");
			if (tap1 || tap2) {
				put(11, 2 + (f % 2), ".o./yhy/.o.");
				put(22, 2 + beat, "y.o/.h.");
			}
		},
		description: "A smooth pebble taps the forehead clam twice until it pops open with a gleam.",
	},
	{
		profile: {
			name: "Shark",
			trait: "Reef fin",
			accent: "#6f96b8",
			shade: "#3b5575",
			eyes: "#80ffed",
			personality: "Bold",
			actions: "walk proud hop",
			hello: "wave",
			tap: "excited",
			signature: "Fin patrol",
			badge: "w.w./oooo",
		},
		head: {
			neutral: "c......c/.cc..cc./......../c......c/.cccccc.",
			shell: "round",
			moving: 0,
			gear: [
				[
					11,
					2,
					".....kkk../....khhak./...khhaadk/..khaaaadk/..kaaaadk./.khaaaadk./.kaaaaadk./khaaaaaadk/kddddddddk",
				],
				[
					3,
					13,
					".....khhhaaaa/.....ka....../....kka....../..kkhsk....../.khhaka....../khaadsk....../.kddaka....../..kkdsk....../....kkd....../......kdkwkwk/.......kwwwww/........kkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put, part }) {
			const dx = Math.round(4 * Math.sin((f * Math.PI) / 19.5));
			if (dx < 0) {
				put(
					10 + dx,
					2,
					"..kkk...../.kahhk..../kdaahhk.../kdaaaahk../.kdaaaak../.kdaaaahk./.kdaaaaak./kdaaaaaahk/kddddddddk",
				);
			} else part(dx, 0);
			for (let i = 0; i < 3; i++) put(7 + ((f + i * 6) % 16), 9 + ((i + beat) % 2), "uhc");
			put(dx >= 0 ? 25 : 4, 3 + beat, ".u./chc/.u.");
		},
		description: "The dorsal fin slices back and forth across a cresting wake of sea foam.",
	},
	{
		profile: {
			name: "Manta",
			trait: "Reef ray",
			accent: "#37a6b8",
			shade: "#1e5470",
			eyes: "#a3fff0",
			personality: "Fluid",
			actions: "stretch dance nap",
			hello: "send",
			tap: "shy",
			signature: "Wing glide",
			badge: "c..c/o..o",
			lift: glide,
		},
		head: {
			neutral: "......../cc....cc/c......c/......../..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[
					0,
					11,
					".kk....../khhkk..../khaahkk../kaaaacakk/.kaaaadak/..kaaddak/...kaddak/....kdddk/.....kddk/......kkk",
					true,
				],
				[
					7,
					5,
					"..kk...../.khhk..../.kaadk.../..kadk.../..kkadkkk/..khhaaaa/.khaaacaa/.kaaaaaaa/kaaaaaaad",
					true,
				],
				[9, 22, "khwwwww/.kbbbbb/..kkkkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			const flap = Math.round(2 * Math.sin((f * Math.PI) / 19.5));
			if (flap >= 1) {
				put(
					0,
					8,
					"kk......./khhk...../khaakk.../kaaacakk./.kaaaadak/..kaaaddk/...kaaddk/....kdddk/.....kddk/......kkk",
					true,
				);
			} else if (flap <= -1) {
				put(
					0,
					14,
					"......kkk/.....khhk/....khaak/...kaaaak/..kaaacdk/.kaaaaddk/khaaaaddk/kddaddkk./.kkkkk...",
					true,
				);
			} else part(0, 0);
			put(1 + beat, 4 + ((f >> 1) % 5), beat ? ".u/hc" : "u./ch", true);
			put(4, 21 - ((f >> 2) % 3), "m", true);
		},
		description: "Wide teal wingtips sweep smoothly up and down through a sparkling reef current.",
	},
	{
		profile: {
			name: "Puffer",
			trait: "Pufferfish",
			accent: "#ffd66b",
			shade: "#c78234",
			eyes: "#ff91a8",
			personality: "Jumpy",
			actions: "hop shy sneeze",
			hello: "hide",
			tap: "excited",
			signature: "Puff up",
			badge: "y.y./.pp.",
			lift: glide,
		},
		head: {
			neutral: "cc....cc/cc....cc/......../...cc.../...cc...",
			shell: "round",
			moving: 0,
			gear: [
				[
					4,
					7,
					"..........kk/......kk.khk/.....khhkkak/....kkakkkak/...khhakaaaa/..kkaaaaaaaa/..khaaaaaaaa/.khhkaaaaaaa/kkhak......./khhak......./.kkdk......./..kdk......./.khhk......./khhak......./.kkdk......./..kkkhwwwwww/...kkhllllll/....kkkkkkkk",
					true,
				],
				[7, 10, ".....kkkk/...kkhhaa/..khaaaaa/.khaaaada", true],
				[9, 22, "khwwwww/.klllll/..kkkkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			const puff = f >= 8 && f <= 29;
			if (!puff) {
				part(0, f < 8 ? 0 : beat ? -1 : 0);
				if (f > 29) put(24, 15 - (f - 29), ".u/hc");
				return;
			}
			put(
				5,
				8,
				".....kkkkkk/...kkhhhaaa/..khhaaaaaa/.khaaaaaaaa/.kaaaaaaaaa/khaaaaaaaaa/kaaa......./kaaa......./kaaa......./kdaa......./kdaa......./kdda......./.kda......./.kdw......./..kkhwwwwww/...klllllll/....kkkkkkk",
				true,
			);
			put(11, 5, "...k./..khk/.khak/kkaak", true);
			put(7, 6, "..kk./.khhk/kkaak", true);
			put(3, 10, ".kk./khhk/kaak", true);
			put(2, 14, "..kk/.khh/khhk/.kdk/..kk", true);
			put(3, 19, "..kk/.khk/khak/.kdk/..kk", true);
			put(2 + beat, 4 + (f % 2), ".o./php/.o.", true);
		},
		description: "The cheeks inflate round and thrust every golden spine outward with a start.",
	},
	{
		profile: {
			name: "Kelp",
			trait: "Seaweed forest",
			accent: "#4bc48a",
			shade: "#22705b",
			eyes: "#b8ff96",
			personality: "Swaying",
			actions: "dance stretch look",
			hello: "send",
			tap: "dance",
			signature: "Current sway",
			badge: "o.o./c.c.",
		},
		head: {
			neutral: ".c....c./c.c..c.c/......../.c....c./..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					2,
					2,
					"..kk.../.khgk../.kggk../..kggk./..kagk./.kggdk./khggk../kagk.../.kagk../..kggk./..kydk./.kggdk./khggk../kagk.../.kagk../..kggk./.khgdk./kggdk../kddk.../.kagk../..kggkk/..kdddk/...kkkk",
					true,
				],
				[
					7,
					5,
					".....kk....kk...../....khgk..khgk..../...kaggk..kaggk.../..kkggdkkkggdkk.../.khhaaaayaaaaddk../kkhaaaaaaaaaaaddkk/khggaaaggaaaggaddk/kddddddddddddddddk",
				],
				[7, 22, "kggaaayaaaayaaaggk/.kddddsddddsddddk./..kkkkkkkkkkkkkk.."],
			],
		},
		animate({ f, beat, put }) {
			for (let row = 0; row < 22; row++) {
				const amp = row > 17 ? (21 - row) * 0.35 : 1.6;
				const wave = Math.round(amp * Math.sin(f * 0.35 - row * 0.45));
				const lx = Math.max(1, Math.min(5, 3 + wave));
				const rx = Math.max(23, Math.min(27, 25 + wave));
				const pat =
					row === 0
						? ".kk."
						: row === 10
							? "kydk"
							: row % 3 === 0
								? "khgk"
								: row % 2
									? "kagk"
									: "kggk";
				put(lx, 2 + row, pat);
				put(rx, 2 + row, pat);
			}
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 7) % 14;
				const by = 7 - Math.floor(t * 0.45);
				const bx = [9, 15, 21][i] + ((t >> 2) % 2);
				put(bx, by, t < 8 ? ".u/hc" : "u.c");
			}
			const fx = 6 + Math.floor((f * 17) / 38);
			put(fx, 1 + beat, "o.oo/ooho/o.oo");
		},
		description: "Emerald kelp ribbons ripple in the current while a tiny orange fish darts past.",
	},
	{
		profile: {
			name: "Conch",
			trait: "Tide horn",
			accent: "#ff9fa8",
			shade: "#bd5472",
			eyes: "#fff099",
			personality: "Melodic",
			actions: "wave love look",
			hello: "send",
			tap: "love",
			signature: "Ocean echo",
			badge: ".pp./wyyw",
		},
		head: {
			neutral: ".c....c./cc....cc/......../..c..c../...cc...",
			shell: "round",
			gear: [
				[
					4,
					1,
					"...........kk.........../..........khhk........../.........khaadk........./........kdddddk........./.......khhhaaaak......../......khaaaaaddkk......./....kkhddddddaaadk....../..kkhhaaaaaaadddddkk..../.khhwaaaaaaaaaaaddhwk.../khwwaaaaaaaaaaaaaawddk../kddaaaaaaaaaaaaaaadddk../.kkhaaaaawwaaaaaaddkk.../..kdaaaawwwwaaaadddk..../...kk.............kk....",
				],
				[5, 15, ".kk/khw/kwa/kpa/kda/.kad/..kkd/...kkhwwppw/....kddppdd/.....kkkkkk", true],
			],
		},
		animate({ f, beat, put }) {
			const r = (f >> 1) % 4;
			put(Math.max(0, 3 - r), 5, r < 2 ? ".o./y../h../y../.o." : ".u./c../h../c../.u.", true);
			const n1 = f % 16;
			const n2 = (f + 8) % 16;
			put(5 + beat, Math.max(1, 7 - (n1 >> 1)), ".pp/.p./pp.");
			put(23 - beat, Math.max(1, 7 - (n2 >> 1)), ".uu/.u./uu.");
			put(14, 2 + ((f >> 2) % 4) * 2, beat ? "hy" : "yh");
		},
		description: "Resonant ocean sound waves and tiny sea notes echo outward from the conch spire.",
	},
];
