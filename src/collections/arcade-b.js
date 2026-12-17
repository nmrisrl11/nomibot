const bumpLift = (f) =>
	(f >= 7 && f <= 15) || (f >= 21 && f <= 29)
		? 2
		: f === 6 || f === 16 || f === 20 || f === 30
			? 1
			: 0;

export const arcadeB = [
	{
		profile: {
			name: "Yoyo",
			trait: "Spinning yoyo",
			accent: "#f04f78",
			shade: "#96244f",
			eyes: "#68f6e2",
			personality: "Showy",
			actions: "dance hop catch",
			hello: "wave",
			tap: "dance",
			signature: "Walk dog",
			badge: ".ww./p..p",
		},
		head: {
			neutral: ".cc..cc./c.c..c.c/......../.c....c./..cccc..",
			shell: "round",
			moving: 2,
			gear: [
				[
					3,
					8,
					".......kkkkkk/.....kkhhyyyy/....khhyyybbb/...khyybbhaaa/..khybbhaaaaa/.khybhaaaaaaa/.khybaa/khybbaa/khwbyaa/khwyyaa/khybbaa/kdybbaa/.kdybda/.kdybdd/..kdybbdddddd/...kdyybbbddd/....kddyyyyyd/.....kkkkkkkk",
					true,
				],
				[8, 10, "hh/h"],
				[12, 2, "..kkkk../.khwwbk./khwkkwbk/kwk..kwk/.kwwbkk./..kwwk../.kkwwkk."],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			if (f < 4 || f > 35) {
				part(0, 0);
				return;
			}
			const drop = Math.min(1, (f - 3) / 6, (36 - f) / 6);
			const roll = Math.round(2 * Math.sin((f - 9) * 0.5));
			const yx = Math.min(26, Math.max(24, Math.round(24 + 2 * drop + (drop >= 1 ? roll : 0))));
			const yy = Math.min(29, Math.round(8 + 21 * drop));
			for (let s = 0; s <= 12; s++) {
				const sx = Math.round(16 + ((yx + 2 - 16) * s) / 12);
				const sy = Math.round(7 + ((yy - 7) * s) / 12);
				if (sy < 13 || sx > 24) put(sx, sy, s % 2 ? "w" : "b");
			}
			put(yx, yy, beat ? ".kkk./khppk/kyhyk/kppdk/.kkk." : ".kkk./kpypk/khwhk/kypdk/.kkk.");
			if (drop >= 1) {
				put(Math.max(18, yx - 2), yy + 3, beat ? "y.h" : "o.y");
				put(Math.min(30, yx + 4), yy + 1, beat ? "h/y" : "y/o");
			}
			const spin = f % 4;
			put(5, 15 + spin, beat ? "h/y" : "m/h", true);
			if (pulse > 2) put(13, 6, "h....h");
		},
		description:
			"The coiled string whips out so a mini yoyo walks the dog with golden friction sparks.",
	},
	{
		profile: {
			name: "Boom",
			trait: "Pixel bomb",
			accent: "#59607a",
			shade: "#343850",
			eyes: "#ff9c3b",
			personality: "Spunky",
			actions: "hop shake proud",
			hello: "wave",
			tap: "excited",
			signature: "Fuse fizz",
			badge: "..yo/.ss.",
		},
		head: {
			neutral: "c......c/cc....cc/.cc..cc./......../..cccc..",
			shell: "round",
			moving: 2,
			gear: [
				[
					5,
					9,
					"....kkkkkkk/..kkssaaaaa/.kssaaaaaaa/.ksaaaaaaaa/ksaaaaaaaaa/ksaaa/ksaaa/ksaaa/ksada/ksada/ksdda/.ksdd/.ksdd/..kdddddddd/...kddddddd/....kkkkkkk",
					true,
				],
				[7, 11, "..hb/.hw./hbb./bb.."],
				[14, 1, "......kk../.....koyk./..kkkklok./.kltllkkk./.kttk...../..kk......"],
				[11, 6, "..kkkkkk../.khhbbddk./.kbbssddk./kkkkkkkkkk"],
			],
		},
		animate({ f, beat, put }) {
			if (f <= 20) {
				const burn = Math.floor(f / 5);
				if (burn === 0) {
					put(14, 1, "......kk../.....koyk./..kkkklok./.kltllkkk./.kttk...../..kk......");
					put(19, 0, beat ? ".h./yoy/.h." : ".y./oho/.y.");
				} else if (burn === 1) {
					put(14, 3, "..kkkk../.kltllk./.kttk.../..kk....");
					put(18, 1, beat ? "..h../.yoy./hyhyh/.yoy." : ".y.y./.oho./yhyhy/.o.o.");
				} else if (burn === 2) {
					put(14, 4, ".kttk/.kttk/..kk.");
					put(15, 1, beat ? "..o../.yhy./ohwho/.yhy./..o.." : ".y.h./o.h.o/.yhy./o.y.o");
					put(23, 2 + beat, "y/o");
					put(9 - beat, 3, "o/y");
				} else {
					put(15, 5, "kk");
					put(13, 1, beat ? "..h.h../.oyhyo./oyhhhyo/.oyhyo." : ".y.o.y./oyhhhyo/ohwwwho/.oyoyo.");
					put(6, 11, "o/r/o", true);
				}
			} else if (f <= 34) {
				const expand = Math.min(4, Math.floor((f - 20) / 3));
				put(
					12,
					1,
					beat ? "..h..h../.yoyyoy./ohwwwwho/.yoyyoy." : ".o.hh.o./yohwwhoy/.yohhoy./..o..o..",
				);
				put(
					Math.max(1, 9 - expand * 2),
					Math.max(0, 6 - expand),
					beat ? ".w./hwh/.w." : ".b./wbw/.b.",
				);
				put(
					Math.min(28, 20 + expand * 2),
					Math.max(0, 6 - expand),
					beat ? ".b./wbw/.b." : ".w./hwh/.w.",
				);
				put(Math.max(0, 5 - expand), 11 + beat, "o/y", true);
			} else {
				put(14, 2, "....kk../..kltlk./.kttk.../..kk....");
				put(19, 1, beat ? "h" : "y");
			}
		},
		description:
			"The sizzling fuse burns down in a shower of embers before popping into a starburst puff.",
	},
	{
		profile: {
			name: "Joy",
			trait: "Arcade stick",
			accent: "#425482",
			shade: "#283254",
			eyes: "#68f6e2",
			personality: "Competitive",
			actions: "type debug hop",
			hello: "wave",
			tap: "excited",
			signature: "Combo input",
			badge: ".rr./y..c",
		},
		head: {
			neutral: "ccc..ccc/c.c..c.c/......../..c..c../.cccccc.",
			shell: "square",
			moving: 1,
			gear: [
				[
					4,
					9,
					"...kkkkkkkkk/..khhbbbbbbb/.khbaaaaaaaa/khbaaaaaaaaa/khbaaaaaaaaa/kbbaaa/kbbaaa/ksbaaa/ksbaaa/ksbaad/ksbadd/ksbddd/.ksddd/.kdddddddddd/..kddddddddd/...kkkkkkkkk",
					true,
				],
				[12, 1, "..kkkk../.khhppk./khpppppk/kppprrrk/.kprrrk./..kkkk../..khbk../..kbsk../.kssssk."],
				[8, 22, ".kppk.kyyk.kggk./.krrk.kook.kddk./.kkkk.kkkk.kkkk."],
				[22, 11, "ku"],
			],
		},
		animate({ f, beat, put, part }) {
			const dx = f < 7 ? -3 : f < 10 ? -1 : f < 17 ? 3 : f < 22 ? -2 : f < 30 ? 3 : f < 35 ? 1 : 0;
			const dy = f >= 6 && f <= 9 ? 1 : f >= 13 && f <= 16 ? -1 : 0;
			part(dx, dy);
			const activeBtn = Math.floor(f / 4) % 3;
			if (activeBtn === 0) put(9, 22, "khhk/kppk");
			else if (activeBtn === 1) put(14, 22, "khhk/kyyk");
			else put(19, 22, "khhk/kggk");
			if (f >= 10 && f <= 18) {
				put(24, 2 + beat, "..m../.mhm./mhhmm/.mhm./..m..");
				put(2, 5, "y./hy/y.");
			} else if (f >= 22 && f <= 32) {
				put(23, 1 + beat, "...h../..yhy./.mhhmm/..yhy./...h..");
				put(1, 3 + beat, ".m./mhm/.m.");
			} else {
				put(4, 3 + beat, beat ? ".y/yy/.y" : "m./mm/m.");
			}
		},
		description:
			"The crimson ball-top snaps through a quarter-circle combo as the arcade buttons flash.",
	},
	{
		profile: {
			name: "Brick",
			trait: "Question block",
			accent: "#f5b83d",
			shade: "#b86a24",
			eyes: "#fffef2",
			personality: "Bouncy",
			actions: "hop proud catch",
			hello: "wave",
			tap: "excited",
			signature: "Block bump",
			badge: "yhyy/yooy",
			lift: bumpLift,
		},
		head: {
			neutral: "cc....cc/cc....cc/cc....cc/......../...cc...",
			shell: "square",
			gear: [
				[
					5,
					6,
					".kkkkkkkkkk/khhhhhhhhhh/khykyyyaaaa/khyaaaaaaaa/khyaaaaaaaa/khyaaaaaaaa/khyyyyyyyyy/khaaaaaaaaa/khaaa/khaaa/khaaa/khaaa/kdkdd/kaaad/kaadd/kdddd/kddkddddddd/kdddddddddd/.kkkkkkkkkk",
					true,
				],
				[13, 7, ".kkkk./khhwwk/kwkkwk/kk.kwk/..kwk./..kkk./..kwk."],
			],
		},
		animate({ f, beat, put }) {
			const hit1 = f >= 6 && f <= 17;
			const hit2 = f >= 20 && f <= 31;
			if (hit1 || hit2) {
				const phase = hit1 ? f - 6 : f - 20;
				const cy = Math.max(2, 6 - Math.min(4, phase, 11 - phase));
				const coin =
					phase % 3 === 0
						? ".kk./khyk/kyok/.kk."
						: phase % 3 === 1
							? ".kk./khhk/kyyk/.kk."
							: "..k./.khk/.kyk/..k.";
				put(14, cy, coin);
				put(13, 7, ".kkkk./khhhhk/khkkhk/kk.khk/..khk./..kkk./..khk.");
				put(1 + beat, 5 + (phase % 3), ".h./yhy/.h.", true);
			} else {
				put(2, 9 + beat, "y", true);
			}
			if (f >= 10 && f <= 14) put(10, 2, "h..........h");
			if (f >= 24 && f <= 28) put(10, 2, "y..........y");
		},
		description:
			"The bolted question block double-bumps upward as a spinning gold coin pops from the lid.",
	},
	{
		profile: {
			name: "Paddle",
			trait: "Brick breaker",
			accent: "#3b82f6",
			shade: "#1f4287",
			eyes: "#68f6e2",
			personality: "Focused",
			actions: "catch look hop",
			hello: "wave",
			tap: "wink",
			signature: "Ball rally",
			badge: ".h../roor",
		},
		head: {
			neutral: "......../ccc..ccc/.c....c./......../..cccc..",
			shell: "square",
			moving: 1,
			gear: [
				[
					5,
					9,
					".kkkkkkkkkk/khhbbbbbbbb/khbaaaaaaaa/kbaaaaaaaaa/kbaaaaaaaaa/kbaaa/kbaaa/kbsaa/kbsaa/kbsad/kbsdd/kbsdd/kbsdd/kdddddddddd/kdddddddddd/.kkkkkkkkkk",
					true,
				],
				[
					6,
					3,
					".........kk........./........khhk......../........kmmk......../.........kk........./.kkkkkkkkkkkkkkkkkk./khppkhhhhhhhhhhkpprk/kprrkbbbbbbbbbbkrrrk/.kkkkkkkkkkkkkkkkkk.",
				],
				[8, 22, "kppkkookkyykkggk/kkkkkkkkkkkkkkkk"],
			],
		},
		animate({ f, beat, put }) {
			const bricks = [
				[7, "kppk", 9],
				[11, "kook", 17],
				[16, "kyyk", 25],
				[20, "kggk", 33],
			];
			for (const [bx, pat, brokenAt] of bricks) {
				if (f < brokenAt) {
					put(bx, 0, pat + "/kkkk");
				} else if (f < brokenAt + 4) {
					put(bx, 0, beat ? "h..h/.y." : ".h./h..h");
				}
			}
			const t = (f % 10) / 10;
			const ballX = Math.round(8 + 13 * Math.abs(Math.sin((f * Math.PI) / 16)));
			const ballY = Math.round(2 + 2 * Math.abs(Math.cos(t * Math.PI)));
			const padX = Math.min(9, Math.max(3, Math.round(ballX - 9)));
			put(
				padX,
				7,
				".kkkkkkkkkkkkkkkkkk./khppkhhhhhhhhhhkpprk/kprrkbbbbbbbbbbkrrrk/.kkkkkkkkkkkkkkkkkk.",
			);
			put(Math.max(1, ballX - 2), Math.min(6, ballY + 1), "m");
			put(ballX, ballY, ".kk./khhk/kmmk/.kk.");
			put(8 + (Math.floor(f / 3) % 4) * 4, 22, "khhk");
		},
		description:
			"The chrome paddle glides side to side rallying a glowing energy ball through arcade bricks.",
	},
	{
		profile: {
			name: "Medal",
			trait: "High-score trophy",
			accent: "#f5c242",
			shade: "#b36e24",
			eyes: "#68f6e2",
			personality: "Proud",
			actions: "proud dance wave",
			hello: "wave",
			tap: "excited",
			signature: "High score",
			badge: "r..r/.yy.",
		},
		head: {
			neutral: ".c....c./ccc..ccc/.c....c./......../..cccc..",
			shell: "round",
			moving: 2,
			gear: [
				[
					4,
					9,
					"....kkkkkkkk/..kkhhhyyyyy/.khhylkyyyyy/.khyllaaaaaa/khyllaaaaaaa/khylaa/khyaaa/kykaaa/khyaaa/kyaaad/kykadd/.kyadd/.kddda/..kdddyddddd/...kdddddddd/....kkkkkkkk",
					true,
				],
				[
					5,
					2,
					".kkkkk...../khpppwk..../kpprpwwk.../.kprrpwwk../..kprrpwwk./...kprrpwkk/....krrkyhh/.....kkkyyy/.......kkkk",
					true,
				],
				[13, 2, "..kk../.khyk./khyhyk/.kydk./..kk.."],
			],
		},
		animate({ f, pulse, beat, put }) {
			const rise = Math.min(2, Math.floor(pulse / 2));
			put(
				12,
				2 - rise,
				beat
					? "...kk.../..khhk../.khyhyk./khyhhyyk/.khyhyk./..kydk../...kk..."
					: "...kk.../..khyk../khyhhyyk/.khyhyk./..kydk../...kk...",
			);
			const glint = f % 10;
			if (glint < 5) {
				put(7 + glint * 3, 11, "hh");
			} else {
				put(7 + (glint - 5) * 3, 22, "hh");
			}
			const pop = f % 8;
			put(1 + (pop % 3), Math.max(0, 8 - pop), beat ? ".p./yhy/.p." : ".m./hwh/.m.");
			put(28 - (pop % 3), Math.max(0, 10 - pop), beat ? ".m./hwh/.m." : ".y./pwp/.y.");
			if (pulse >= 2) put(2, 16 + beat, "h/y", true);
		},
		description:
			"The champion rank star rises in a golden gleam while victory confetti bursts past the ribbons.",
	},
	{
		profile: {
			name: "Domino",
			trait: "Ivory tile",
			accent: "#f3e9d2",
			shade: "#a89d8b",
			eyes: "#ff6279",
			personality: "Clever",
			actions: "nod inspect dance",
			hello: "send",
			tap: "wink",
			signature: "Tile cascade",
			badge: "wkwk/kwkw",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../..c..c../...cc...",
			shell: "square",
			gear: [
				[
					6,
					2,
					".kkkkkkkkk/khhhhhhhhh/khwkkwwwwk/khwkkwwwwk/khwwwwwwww/khwkkwwwwk/khwkkwwwwk/kaaaaaaaaa/kkkkkkkkkk/khyyyyyyyy/kttttttttt/kkkkkkkkkk/khwa/khwa/kwwa/kwwa/kwaa/kwaa/kdad/kddd/kddddaaaaa/kddddddddd/.kkkkkkkkk",
					true,
				],
				[15, 11, "hh/yy"],
			],
		},
		animate({ f, beat, put }) {
			const pips = [
				[9, 4],
				[9, 7],
				[15, 4],
				[15, 7],
				[21, 4],
				[21, 7],
			];
			const wave = Math.floor((f / 39) * 10);
			pips.forEach(([px, py], i) => {
				if (wave >= i + 1 && wave <= i + 4) {
					put(px, py, i % 2 === 0 ? "pp/rr" : "yy/oo");
				}
			});
			if (f >= 2 && f <= 16) {
				const lean = Math.min(2, Math.floor((f - 2) / 5));
				put(
					lean,
					12,
					lean === 0
						? ".kkk/khwk/kwkw/kwwk/kwkw/.kkk"
						: lean === 1
							? "..kkk/.khwk/.kwkw/kwwk./kdk../kk..."
							: "...kk/..khwk/.kwkw/kwwk./kddk./.kk..",
				);
				put(1 + lean, 9 + beat, "y.h");
			}
			if (f >= 16 && f <= 36) {
				const lean = Math.min(2, Math.floor((f - 16) / 6));
				put(
					26,
					12,
					lean === 0
						? "kkk../kwwk./kwkw./kwwk./kwkw./kkk.."
						: lean === 1
							? "kkk../.kwwk/.kwkw/.kwwk/..kdk/..kk."
							: ".kk../kwwk./.kwkw/..kwwk/..kdk/...kk",
				);
				put(27, 9 + beat, "h.p");
			}
			put(14, 11, beat ? "hhhh" : "hyyh");
		},
		description:
			"Mini ivory tiles tip in a chain reaction as the six crown pips light up in sequence.",
	},
	{
		profile: {
			name: "Gacha",
			trait: "Capsule ball",
			accent: "#ff6b8a",
			shade: "#b53359",
			eyes: "#ffe869",
			personality: "Curious",
			actions: "hop dance inspect",
			hello: "send",
			tap: "excited",
			signature: "Capsule pop",
			badge: "hhcc/pppp",
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../.c....c./..c..c..",
			shell: "round",
			moving: 0,
			gear: [
				[
					6,
					4,
					".....kkkkk/...kkhhhuu/..khhhuuuu/.khhuuulhy/.khuuuuhyy/khuuuuuuly/kwwwwwwwww/kbbbbbbbbb/kkkkkkkkkk",
					true,
				],
				[
					6,
					13,
					"khaaaaaaaa/khaa/khaa/kaaa/kaaa/kaad/kadd/.kdd/.kdd/..kddddddd/...kdddddd/....kkkkkk",
					true,
				],
				[7, 15, "h/h"],
			],
		},
		animate({ f, beat, put, part }) {
			if (f <= 5) {
				part(0, -(f % 2));
				put(14, 8, beat ? "hhyy/yyhh" : "yyyy/yyyy");
				return;
			}
			const lift = Math.min(4, f - 5, 38 - f);
			part(0, -lift);
			if (lift >= 2) {
				put(6, 12, "kwwwwwwwwwwwwwwwwwwk");
				if (lift === 2) {
					put(13, 10, ".yhyy./hyhhyh/.yyyy.");
				} else {
					put(
						13,
						12 - lift,
						beat ? "..hh../.yhyy./hyhhyh/.yhyy./..yy.." : "..yy../.hhyh./yhhhyy/.yhyy./..yy..",
					);
				}
				put(2 + beat, 8 - Math.min(3, lift), ".p./hwh/.p.");
				put(27 - beat, 8 - Math.min(3, lift), ".m./yhy/.m.");
				if (lift >= 3) {
					put(8, 11, "m..y....y..m");
					put(1, 14 + beat, "v", true);
				}
			}
		},
		description:
			"The translucent dome pops open to reveal a gleaming golden mystery star and pastel confetti.",
	},
	{
		profile: {
			name: "Dart",
			trait: "Bullseye board",
			accent: "#e84855",
			shade: "#962335",
			eyes: "#ffe46b",
			personality: "Sharp",
			actions: "inspect look proud",
			hello: "wave",
			tap: "wink",
			signature: "Bullseye hit",
			badge: "rwwr/wrrw",
		},
		head: {
			neutral: "c.c..c.c/.c....c./c.c..c.c/......../...cc...",
			shell: "round",
			moving: 2,
			gear: [
				[
					4,
					8,
					".....kkkkkkk/...kksssssss/..kskaaaaagg/.ksaawwwwwgg/.ksawgggggaa/ksaawgaaaaaa/ksawga/ksawga/ksgwag/ksgwag/ksawgd/ksawgd/.ksgwd/.ksgdd/..kskddwwwdd/...kkssddddd/.....kkkkkkk",
					true,
				],
				[15, 9, "hh"],
				[
					14,
					1,
					"......kkk./.....khmuk/....kmuuk./...kkuk.../..kyhk..../.ktyk...../.kbk....../.kk.......",
				],
			],
		},
		animate({ f, beat, put, part }) {
			if (f < 9) {
				const step = 9 - f;
				const dx = Math.min(7, step);
				const dy = -Math.min(1, Math.floor(step / 5));
				part(dx, dy);
				put(Math.min(29, 21 + dx), Math.max(0, 2 + dy), "h/m");
			} else if (f <= 20) {
				const wobble = f < 16 ? (f % 2 === 0 ? -1 : 1) : 0;
				part(wobble, 0);
				put(12, 6, beat ? "y..h..y" : "h.y.y.h");
				put(14, 10, beat ? "hhhh" : "yyyy");
				if (f <= 15) put(10, 4 + beat, ".h/y.", true);
			} else if (f <= 34) {
				part(0, 0);
				const step = Math.max(0, 27 - f);
				const lx = Math.max(1, 8 - step);
				put(
					lx,
					1,
					".kkk....../kpmhk...../.kppmk..../...kpk..../....kyhk../.....ktyk./......kbk./.......kk.",
				);
				if (f >= 27) {
					put(11, 5 + beat, beat ? "h...y...h" : "y..h.h..y");
					put(14, 10, "hhhh");
				}
			} else {
				part(0, 0);
			}
		},
		description:
			"Feathered arcade darts streak into the top bullseye rim with a crisp twang and golden sparks.",
	},
	{
		profile: {
			name: "Plush",
			trait: "Crane bear",
			accent: "#f2a7c3",
			shade: "#b5658e",
			eyes: "#fff2a6",
			personality: "Cuddly",
			actions: "love nap wave",
			hello: "send",
			tap: "love",
			signature: "Plush hug",
			badge: "p..p/.ww.",
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../..c..c../.c.cc.c.",
			shell: "round",
			moving: 2,
			gear: [
				[
					5,
					4,
					"..kkkk...../.khhhak..../khhawwak.../khawllak.../khakllakkkk/.khaaahaaaa/.khaaaaaaaa/.khaaaaaaaa/khaaaaaaaaa/khaaaaaaaaa/khaaa/khaaa/kaaaa/kaaaa/kaaad/kaadd/.kadd/.kddd/..kdddddddd/...kddddddd/....kkkkkkk",
					true,
				],
				[16, 9, ".kkk./kmhmk/kmkmk/.kkk."],
				[1, 8, ".kkk/khywk/kwwwk/.kkk"],
				[12, 22, "khhwwwwk/.kbbbbk."],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			const squeeze = Math.min(2, Math.floor(pulse / 2));
			put(2 + squeeze, 15 - beat, ".kkk./khppk/kpwwk/kppdk/.kkk.", true);
			const rise = Math.min(4, Math.floor(f / 4));
			const hy = Math.max(0, 4 - (rise % 4));
			put(13, hy, beat ? ".p.p./phhph/.ppp./..p.." : ".p.p./ppppp/.pdp./..p..");
			if (pulse >= 2) {
				put(1, 2 + beat, ".h./yhy/.h.");
				put(28, 2 + (1 - beat), ".h./yhy/.h.");
			}
			put(16, 9, beat ? ".kkk./khhmk/kmhmk/.kkk." : ".kkk./kmhmk/kmkmk/.kkk.");
		},
		description:
			"Soft stitched bear paws pull in for a cozy squeeze while pastel hearts float above the ears.",
	},
];
