const glide = (f) => Math.round(Math.sin((f * Math.PI) / 39));

export const cyberA = [
	{
		profile: {
			name: "Floppy",
			trait: "Diskette",
			accent: "#4e83f0",
			shade: "#284599",
			eyes: "#7cf7ff",
			personality: "Archival",
			actions: "type nod inspect",
			hello: "wave",
			tap: "wink",
			signature: "Shutter click",
			badge: "bwwb/oooo",
		},
		head: {
			neutral: "ccc..ccc/c.c..c.c/......../...cc.../..cccc..",
			shell: "square",
			moving: 1,
			gear: [
				[
					6,
					3,
					".kkkkkkkkkkkkkkkk.../khhhaaaaaaaaaaaadkk./khaaaaaaaaaaaaaaaadk/kaaaaaaaaaaaaaaaaaak/kaaaaaaaaaaaaaaaaaak/kaaaaaaaaaaaaaaaaaak/kaaaaaaaaaaaaaaaaaak/kaaaaaaaaaaaaaaaaaak/kaaaaaaaaaaaaaaaaaak/khhkkkkkkkkkkkkkkddk/kaakwwwwwwwwwwwwkddk",
				],
				[
					10,
					3,
					"kkkkkkkkkkkk/khhwwwwwbbbk/khwwbbkkskbk/khwwbbkkskbk/khwwbbkkskbk/khwwbbkkskbk/kbbbsskkssbk/kbbbbbbbbbbk/kkkkkkkkkkkk",
				],
				[
					6,
					14,
					"kaak............kddk/kaak............kddk/kaak............kddk/kaak............kddk/kaak............kddk/kaak............kddk/kssk............kddk/kssk............kddk/kadkppppppppppppkddk/kddkwwwwwwwwwwwwkddk/.kkkkkkkkkkkkkkkkkk.",
				],
			],
		},
		animate({ f, beat, put, part }) {
			const slide = Math.min(3, Math.floor(f / 3), Math.floor((39 - f) / 3));
			put(17, 4, "kkkkk/ksssk/kstsk/kstsk/kstsk/ksssk/kkkkk");
			if (slide === 3) put(19, 5 + (f % 3), beat ? "cm" : "hc");
			part(-slide, 0);
			if ((f >= 9 && f <= 14) || (f >= 29 && f <= 34)) put(6, 1 + beat, ".o./yhy/.o.");
			if (f >= 10 && f <= 28) put(19, Math.max(0, 3 - ((f - 10) % 4)), beat ? "c.c" : ".u.");
		},
		description: "The chrome shutter slides open to read the spinning diskette and clicks shut.",
	},
	{
		profile: {
			name: "Modem",
			trait: "Dial-up box",
			accent: "#6b7596",
			shade: "#3a405c",
			eyes: "#72ff9f",
			personality: "Chatty",
			actions: "type debug dance",
			hello: "send",
			tap: "excited",
			signature: "Handshake sync",
			badge: "c.y./y.c.",
		},
		head: {
			neutral: ".cc..cc./cc....cc/......../..c..c../..cccc..",
			shell: "square",
			gear: [
				[
					5,
					1,
					"...kk....../..khbk...../...ksk...../...kbk...../...ksk...../...kbk...../...ksk...../..kkkkkkkkk/.khhbbbbbbb/.kaaaaaaaaa/kakksssssss/kaskkkkkkkk/kadkkkkkkkk",
					true,
				],
				[
					5,
					14,
					"kaak/kssk/kaak/kssk/kaak/kssk/kaak/kddk/kddaaaaaaaa/.kddddsddsd/..kkkkkkkkk",
					true,
				],
				[9, 12, "gg.s.y.s.gg"],
			],
		},
		animate({ f, beat, put }) {
			const leds = ["g", "y", "o", "c", "p"];
			for (let i = 0; i < 5; i++) {
				const ch = ((f >> 1) + i) % 3 === 0 ? "h" : (f + i * 2) % 2 ? leds[i] : "s";
				put(9 + i * 3, 12, ch);
			}
			const w = (f >> 1) % 4;
			put(Math.max(1, 5 - w), 1, w < 2 ? ".u/c./.u" : ".o/y./.o", true);
			if (f >= 8 && f <= 30) {
				put(11, 2 + beat, beat ? "c.u.h.u.c" : "y.o.h.o.y");
				put(8, 2, beat ? "hh" : "gg", true);
			}
		},
		description: "Row after row of status LEDs flicker as twin antennas lock a carrier signal.",
	},
	{
		profile: {
			name: "Pager",
			trait: "90s beeper",
			accent: "#3fd9bf",
			shade: "#1a7d7b",
			eyes: "#b8ff73",
			personality: "Prompt",
			actions: "hop wave nod",
			hello: "wave",
			tap: "excited",
			signature: "Alert buzz",
			badge: ".pp./oooo",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../..c..c../..cccc..",
			shell: "square",
			gear: [
				[
					5,
					7,
					"..kkkkkkkkkkkkkkkkk../.khhaaaaaaaaaaaaaddk./khhaammmmmaaammmaaddk/kaammmssmmammmssmaadk/kaaaaaaaaaaaaaaaaaadk/kaakkkkkkkkkkkkkkkddk/kaakssssssssssssskddk",
				],
				[7, 4, ".kkk./kpppk/kprrk/kkkkk"],
				[
					5,
					14,
					"khak..............ddk/kmak..............ddk/kmak..............ddk/ksak..............ddk/kmak..............ddk/kdak..............ddk/kddk..............ddk/kddkkkkkkkkkkkkkkkddk/kddkggk.kbbbk.kyykddk/.kdddddddddddddddddk./..kkkkkkkkkkkkkkkkk..",
				],
				[
					25,
					9,
					"kkkk./kbbkk/kssbk/..kbk/..ksk/..kbk/..ksk/..kbk/..ksk/..kbk/..ksk/.kbbk/.kssk/..kk.",
				],
			],
		},
		animate({ f, beat, put }) {
			const buzz = (f >= 4 && f <= 16) || (f >= 21 && f <= 33);
			put(8, 5, buzz ? (f % 2 ? "hhh" : "yyy") : "ppp");
			if (buzz) {
				const jy = 11 + (f % 3);
				put(1 + (f % 2), jy, ".o/p./.o/p./.o");
				put(29 - (f % 2), jy, "o./.p/o./.p/o.");
			}
			if (f >= 6 && f <= 32) {
				const rise = Math.min(2, f - 6, 32 - f);
				put(13, 2 - rise, ".kkkkk./kppphpk/kppphpk/kpppppk/kppphpk/.kkkkk.");
				put(4 + beat, 3, "o./.y");
			}
		},
		description: "The alert LED strobes and the translucent casing buzzes with an incoming page.",
	},
	{
		profile: {
			name: "Crt",
			trait: "Beige monitor",
			accent: "#e6dcc3",
			shade: "#998c74",
			eyes: "#73ff9b",
			personality: "Nostalgic",
			actions: "type coffee nap",
			hello: "send",
			tap: "shy",
			signature: "Degauss wave",
			badge: "wwcw/wwww",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../.c....c./..cccc..",
			shell: "square",
			gear: [
				[
					5,
					6,
					"..kkkkkkkkkkkkkkkkkk../.khhhaaaaaaaaaaaadddk./.khakskskskskskskaddk./khhhaaaaaaaaaaaaaaaddk/khhaaaaaaaaaaaaaaaaddk/kaaaaaaaaaaaaaaaaaaddk/kaakkkkkkkkkkkkkkkaddk/kaakssssssssssssskaddk",
				],
				[
					5,
					14,
					"kaak..............kddk/kaak..............kddk/kaak..............kddk/kaak..............kddk/kaak..............kddk/kaak..............kddk/kaak..............kddk/kddkkkkkkkkkkkkkkkdddk/kddass.ss.....ggkadddk/.kddddddddddddddddddk./..kkkkkkkkkkkkkkkkkk..",
				],
			],
		},
		animate({ f, beat, put }) {
			const r = (f >> 1) % 6;
			const col = ["p", "c", "y", "v", "m", "o"][r];
			const mx = Math.max(1, 3 - (r >> 1));
			put(mx, 9 + (f % 3), `.${col}/${col}./.${col}/${col}./.${col}/${col}./.${col}`, true);
			const bandY = 13 + ((f >> 1) % 9);
			put(9, bandY, f % 3 === 0 ? "pc" : f % 3 === 1 ? "my" : "vp");
			put(21, bandY, f % 3 === 0 ? "cp" : f % 3 === 1 ? "ym" : "pv");
			put(10, 13 + (f % 2), beat ? "ppccyyvvmmpp" : "ccyyvvmmppcc");
			put(8 + ((f * 2) % 14), 2 + beat, beat ? ".p./chc/.p." : ".v./yhy/.v.");
			put(19, 22, beat ? "hh" : "yy");
		},
		description:
			"Chromatic magnetic rings ripple outward as the CRT fires a nostalgic degauss pulse.",
	},
	{
		profile: {
			name: "Chip",
			trait: "Silicon IC",
			accent: "#5b617d",
			shade: "#32354a",
			eyes: "#ffe169",
			personality: "Logical",
			actions: "debug inspect type",
			hello: "hide",
			tap: "wink",
			signature: "Clock pulse",
			badge: "y..y/yssy",
		},
		head: {
			neutral: "ccc..ccc/.c....c./......../..c..c../..cccc..",
			shell: "square",
			gear: [
				[
					2,
					4,
					"........kk..kk/.......khykkhy/.....kkkkydkyd/....khhssssssk/....ksayyaaaak/....ksayaaayaa/.kkkkskyaaayaa/khyykskaaaaaaa/.kkkkskkkkkkkk/....ksk......./.kkkkak......./khyykak......./.kkkkak......./....kdk......./.kkkkdk......./khyykdk......./.kkkkdk......./....kdk......./....kkdaayayaa/.....kdddddddd/......kkkkkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put }) {
			const phase = (f >> 1) % 4;
			if (phase === 0) {
				put(10, 5, "hh", true);
				put(14, 5, "hh", true);
			} else {
				put(3, 7 + phase * 4, "chh", true);
			}
			put(9 + ((f >> 1) % 13), 8 + beat, "hc");
			for (let i = 0; i < 24; i++) {
				const t = (i + f) % 8;
				const wy = t < 4 ? 0 : 2;
				put(4 + i, wy, t === 0 || t === 4 ? "h" : wy === 0 ? "c" : "o");
				if (t === 0 || t === 4) put(4 + i, 1, "y");
			}
		},
		description: "A crisp square-wave clock signal marches overhead as each gold DIP pin pulses.",
	},
	{
		profile: {
			name: "Laser",
			trait: "Beam emitter",
			accent: "#e0e4f2",
			shade: "#7d85a6",
			eyes: "#ff5978",
			personality: "Focused",
			actions: "look inspect proud",
			hello: "hide",
			tap: "wink",
			signature: "Beam sweep",
			badge: "wccw/.bb.",
		},
		head: {
			neutral: "c......c/.cc..cc./.c....c./......../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					9,
					".....kkkkkk/...kkhhbbbb/..khhwaaaaa/.khwaappaaa/.kaaaaddddd/.kda......./khhk......./kppk......./krrk......./kddk......./.kdk......./.kdk......./..kk......./...kkssssss/....kdbdbdb/.....kkkkkk",
					true,
				],
				[
					11,
					2,
					"..kkkkkk../.khhwwddk./khhwkkppkk/kwwkphhprk/kbbkppprrk/.kddkkrrkk/..kbbbbk../..kssssk..",
				],
			],
		},
		animate({ f, beat, put, part }) {
			const right = f < 21;
			if (right) part(0, 0);
			else
				put(
					11,
					2,
					"..kkkkkk../.kddwwhhk./kkppkkwhhk/krphhpkwk./krrpppkbbk/kkrrkkddk./..kbbbbk../..kssssk..",
				);
			if (f < 7 || f > 33) {
				put(right ? 18 : 13, 5, beat ? "hh" : "pp");
			} else {
				const dy = Math.round(2 * Math.sin(((f - 7) * Math.PI) / 13));
				for (let i = 0; i < 11; i++) {
					const bx = right ? 20 + i : 11 - i;
					const by = Math.max(1, Math.min(9, 5 + Math.round((dy * i) / 10)));
					put(bx, by - 1, "p/h/r");
				}
				put(right ? 29 : 1, Math.max(1, Math.min(8, 4 + dy)), beat ? ".y/oh/.y" : "o./yh/o.");
			}
			put(6, 16, beat ? "hh" : "pp", true);
		},
		description:
			"The optical turret locks on and sweeps a razor-bright ruby beam across both sides.",
	},
	{
		profile: {
			name: "Drone",
			trait: "Quadcopter",
			accent: "#8fa8c7",
			shade: "#495b7a",
			eyes: "#68f6e2",
			personality: "Agile",
			actions: "walk look catch",
			hello: "wave",
			tap: "excited",
			signature: "Hover scan",
			badge: "c..c/b..b",
			lift: glide,
		},
		head: {
			neutral: "ccc..ccc/.c....c./......../...cc.../..c..c..",
			shell: "round",
			moving: 0,
			gear: [
				[0, 5, "...kkk..../kkkkkkkkkk/kbbhkkhbbk", true],
				[
					2,
					8,
					".kkkk........./khbbk....kkkkk/kssskkkkkhhaaa/.kkkaaaaaaaaaa/...kkkaaaaaaaa/.....khaaaaaad/.....ka......./....ksk......./....kpk......./....kdk......./.....kk......./............../............../............../.......kssbbss/........kssccs/.........kkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put }) {
			put(0, 5, "...kkk....", true);
			put(0, 6, f % 2 ? "hhbkkbhbhh" : "bhhkkhhbbh", true);
			put(1, 7, beat ? "c.b..b.c" : ".b.hh.b.", true);
			put(2 + (f % 2), 12 + (f % 5), "u.c", true);
			const sx = 11 + Math.round(4 * Math.sin((f * Math.PI) / 10) + 4);
			put(sx, 2 + beat, "ch/mc");
			put(7, 16, beat ? "p" : "r");
			put(24, 16, beat ? "g" : "m");
		},
		description:
			"Twin rotors spin into a smooth hover while the cyan gimbal sweeps a telemetry scan.",
	},
	{
		profile: {
			name: "Visor",
			trait: "VR headset",
			accent: "#a38cff",
			shade: "#553fa3",
			eyes: "#6efffa",
			personality: "Immersive",
			actions: "look dance inspect",
			hello: "send",
			tap: "dance",
			signature: "Grid boot",
			badge: "cccc/v..v",
		},
		head: {
			neutral: "......../ccc..ccc/ccc..ccc/......../..cccc..",
			shell: "square",
			gear: [
				[
					2,
					5,
					"........kkkkkk/......kkhhssbb/.....khssskkkk/....khsak...../....kask..kkkk/....kkakkkhhaa/...kkhhaaaaaaa/..khhaaccccccc/.kkhaaakkkkkkk/kcckaak......./kckkaak......./khkkaak......./kckkaak......./kcckddk......./.kkkddk......./...kddk......./...kddkkkkkkkk/....kddaaccccc/.....kddddkk../......kkkk....",
					true,
				],
			],
		},
		animate({ f, beat, put }) {
			const h = Math.min(8, Math.floor(f / 2), Math.floor((39 - f) / 2));
			if (h >= 2) put(6, 7, "v.c.v.c.v.c.v.c.v.c");
			if (h >= 4) put(5, 4, "c.v.c.v.c.v.c.v.c.v.c");
			if (h >= 6) put(7, 1, "p.c.p.c.p.c.p.c.p");
			for (let r = 0; r < h; r++) {
				put(6 + (r >> 2), 8 - r, r % 2 ? "v" : "c", true);
				put(11, 8 - r, r % 2 ? "c" : "v", true);
			}
			put(5, 8 - ((f >> 1) % Math.max(2, h)), "chhhhhhhhc", true);
			put(3, 15, beat ? "pp/hh/pp" : "cc/hh/cc", true);
		},
		description: "A neon wireframe grid boots overhead as both side tracking rings cycle in sync.",
	},
	{
		profile: {
			name: "Coil",
			trait: "Tesla spire",
			accent: "#d9874c",
			shade: "#85402d",
			eyes: "#82f4ff",
			personality: "Electric",
			actions: "proud dance hop",
			hello: "wave",
			tap: "excited",
			signature: "Arc crackle",
			badge: "c..c/oyyo",
		},
		head: {
			neutral: "cc....cc/.cc..cc./cc....cc/......../...cc...",
			shell: "round",
			gear: [
				[
					4,
					2,
					"......kkkkkk/.....khhwwwb/.....kwwbbbs/......kbbsss/.......kkkkk/.......khhaa/.......kdddd/......khhhaa/......kddddd/.....khhhaaa/....kddddddd/...khhhaaaaa/.kkkdd....../khyk......../kydk......../.kkk......../..kk......../............/............/............/.....khyaydy/......kddddd/.......kkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put }) {
			const j = f % 3;
			const k = (f + 1) % 3;
			put(5 - j, 1 + (f % 2), j === 0 ? "...hc/..ch./.u..." : "..ch/.hc./u...");
			put(1 + (f % 2), 5 + beat, j === 1 ? "..ch/.hc./u.c./.ch./..hc" : ".ch./u.hc/.ch./..hc/...u");
			put(3, 12 + (f % 2), "ch/uc");
			put(22 + k, 1 + ((f + 1) % 2), k === 0 ? "ch.../.hc../...u." : "hc../.ch./...u");
			put(
				26 - (f % 2),
				5 + (1 - beat),
				k === 2 ? "hc../.ch./.c.u/.hc./ch.." : ".hc./ch.u/.hc./ch../u...",
			);
			put(27, 12 + ((f + 1) % 2), "hc/cu");
			put(11 + (f % 3), f % 2, beat ? "u.chc.u" : "c.hvh.c");
			put(5, 15, beat ? "hh" : "cc", true);
		},
		description: "Jagged cyan arcs crackle from the chrome toroid down to both brass spark knobs.",
	},
	{
		profile: {
			name: "Servo",
			trait: "Robot arm",
			accent: "#ffc43d",
			shade: "#b86d24",
			eyes: "#7affd4",
			personality: "Precise",
			actions: "inspect catch nod",
			hello: "wave",
			tap: "wave",
			signature: "Grip calibrate",
			badge: "ykyk/kyky",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../...cc.../..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					10,
					1,
					".....kk..kk../....kbbkkbbk./....ksk..ksk./.....kkkkkk../....khhaadk../...khhakbbk../..khaadkssk../..kddddkkk...",
				],
				[
					4,
					8,
					".......kkkkk/......khbbss/....kkhhaaaa/...khhaaaaaa/...kaakkkkkk/...kaak...../.kkkkak...../khbbkak...../kbsykak...../kssskak...../.kkkkdk...../...kddk...../...kddk...../...kddkkkkkk/...kkyykkyyk/....kddddddd/.....kkkkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put, part }) {
			const dx = Math.round(4 * Math.sin((f * Math.PI) / 19.5));
			const grab = (f >= 7 && f <= 16) || (f >= 23 && f <= 32);
			if (grab) {
				put(
					10 + dx,
					1,
					".....khmhk.../....kbbmbbk../....kskksk.../.....kkkkkk../....khhaadk../...khhakbbk../..khaadkssk../..kddddkkk...",
				);
				put(dx >= 0 ? 23 : 6, 1 + beat, beat ? ".m./chc/.m." : ".o./yhy/.o.");
			} else part(dx, 0);
			put(6, 16, beat ? "cc" : "yy", true);
		},
		description: "The articulated arm sweeps left and right, clamping a glowing calibration cube.",
	},
];
