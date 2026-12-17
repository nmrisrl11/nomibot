const craneGlide = (f) =>
	f >= 6 && f <= 33 ? Math.round(2 * Math.sin(((f - 6) * Math.PI) / 27)) : 0;

export const studioA = [
	{
		profile: {
			name: "Brush",
			trait: "Paint brush",
			accent: "#4e95e8",
			shade: "#285296",
			eyes: "#ffe16b",
			personality: "Expressive",
			actions: "dance wave proud",
			hello: "wave",
			tap: "excited",
			signature: "Color stroke",
			badge: "pycy/oooo",
		},
		head: {
			neutral: ".c....c./cc....cc/......../.c....c./..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					7,
					2,
					"......kkkkk......./....kkhhppak....../...khhppaaadk...../..kppaaaylladk..../..kpaaayyllllk..../..klllyllllllk..../..klllllllltttk.../.kkkkkkkkkkkkkkkk./.khhbbbbbbbbbbbbk./.kbbssssssssssssk./.kkkkkkkkkkkkkkkk.",
				],
				[5, 13, "kkk/ktk/klk/kpk/ktk/kyk/ktk/kmk/ktk/.kttllllll/..kttttttt/...kkkkkkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			const sweep = f > 2 && f < 36 ? Math.round(3 * Math.sin(((f - 2) * Math.PI) / 14)) : 0;
			part(sweep, 0);
			if (f >= 4 && f <= 34) {
				const span = Math.min(18, Math.floor((f - 2) * 1.1));
				const colors = ["p", "y", "m", "u", "h"];
				for (let i = 0; i < span; i++) {
					const rx = 7 + i;
					const ry = Math.max(0, 2 - Math.round(Math.sin((i * Math.PI) / 17) * 2));
					put(rx, ry, colors[(i + beat) % colors.length]);
				}
				const t = (f - 4) % 14;
				put(Math.max(1, 4 - Math.floor(t / 4)), 6 + Math.floor(t * 0.5), t < 7 ? "p/y" : "m", true);
			}
		},
		description:
			"The paint-dipped bristle tuft sweeps overhead and leaves a bright multicolor brushstroke.",
	},
	{
		profile: {
			name: "Ink",
			trait: "Glass inkwell",
			accent: "#5968c9",
			shade: "#2f3478",
			eyes: "#7df2ff",
			personality: "Poetic",
			actions: "type inspect nod",
			hello: "send",
			tap: "wink",
			signature: "Ink swirl",
			badge: ".yy./o..o",
		},
		head: {
			neutral: "..c..c../.cc..cc./......../..c..c../...cc...",
			shell: "round",
			moving: 2,
			gear: [
				[
					5,
					8,
					".....kkkkkk/.....khbbww/.....kbuuuu/....khuuuuu/...khuuuaaa/..khuuaaaaa/.khuuk/.kuuk/khuuk/kuuak/kaadk/kaddk/kaddk/.kddk/.khbbkkkkkk/..kbbbbbbbb/...kkkkkkkk",
					true,
				],
				[11, 9, "haaaaaad/aaddddda"],
				[
					15,
					1,
					"..........kk/........kkltk/.......kltlk./......kltlk../.....kltlk.../....khyyk..../...kyhyk...../..kyyk....../..kkk.......",
				],
			],
		},
		animate({ f, beat, put, part }) {
			if (f < 10) {
				const dip = Math.min(2, Math.floor(f / 3));
				part(0, dip);
				if (dip > 0) put(12, 9 - beat, "m.h", true);
			} else if (f <= 31) {
				part(-1, -1);
				const trail = [
					[12, 7],
					[10, 6],
					[8, 5],
					[6, 5],
					[4, 6],
					[3, 8],
					[4, 10],
					[6, 11],
					[8, 10],
					[9, 8],
					[7, 7],
				];
				const end = Math.min(trail.length - 1, Math.floor((f - 10) / 2));
				for (let i = Math.max(0, end - 7); i <= end; i++) {
					const [tx, ty] = trail[i];
					put(tx, ty, i === end ? "mh" : i % 2 === beat ? "au" : "ma");
				}
				put(13, 8 - beat, "y.m");
			} else {
				part(0, 0);
			}
		},
		description:
			"The golden nib dips into the faceted inkpot and draws a shimmering calligraphy swirl.",
	},
	{
		profile: {
			name: "Clay",
			trait: "Pottery wheel",
			accent: "#d9734e",
			shade: "#8f3e32",
			eyes: "#ffe89c",
			personality: "Grounded",
			actions: "sit inspect nod",
			hello: "send",
			tap: "shy",
			signature: "Wheel spin",
			badge: ".oo./bbbb",
		},
		head: {
			neutral: "......../cc....cc/c......c/......../..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[9, 2, "..kkkkk/.khaaaa/..kaddd/...kadd/..khaaa/.khaaaa/.kaaaad/..kdddd", true],
				[
					4,
					10,
					".kkkkkkkkkkk/khbbbbbbbbbb/ksssssssssss/.kkkkkkkkkkk/....kk/...khk/...kak/...kak/...kak/...kdk/....kk/....kk/....kddaaaaa/.....kdddddd/......kkkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put, part }) {
			if (f < 8) {
				put(9, 5, "...kkkk/..khaad/.khaaaa/khaaaaa/.kddddd", true);
			} else if (f <= 28) {
				const tall = f >= 11 && f <= 25;
				if (tall) {
					put(
						9,
						1,
						"..kkkkk/.khaaaa/..kaddd/...kadd/..khaaa/.khaaaa/khaaaaa/kaaaaad/.kddddd",
						true,
					);
				} else {
					part(0, 0);
				}
				const t = (f - 8) % 10;
				put(
					Math.max(1, 4 - Math.floor(t / 3)),
					7 + Math.floor(t * 0.6),
					t < 5 ? ".l/uw" : "l",
					true,
				);
				put(12 + (f % 5), 6 - (tall ? 1 : 0), "h");
			} else {
				part(0, 0);
				put(14, 1 + beat, ".y./yhy/.y.");
			}
			put(5 + ((f * 2) % 10), 11, "hw", true);
		},
		description:
			"The wheel head spins as wet terracotta rises into a tall vase and flings slip droplets.",
	},
	{
		profile: {
			name: "Crane",
			trait: "Paper origami",
			accent: "#f2746b",
			shade: "#b03a48",
			eyes: "#fff2b2",
			personality: "Graceful",
			actions: "stretch dance wave",
			hello: "send",
			tap: "love",
			signature: "Paper fold",
			badge: "w..w/.oo.",
			lift: craneGlide,
		},
		head: {
			neutral: "cc....cc/.c....c./......../..c..c../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[
					4,
					2,
					".........kk.........../........khhk........../..kk...khwwhk......kk./.khwk..khwapwk....kwwk/kwwk..khwwapwwk..kwwbk/.kkwk.khwwapwwwkkwwbk./...kwkkhwwaapwwwkwwk../....kwwhwwaaapwwwwk.../.....kwwwwaaawwwwk..../......kkkkkkkkkkk.....",
				],
				[5, 13, ".kk/khk/kwk/kak/kak/kdk/kdk/kdk/.kk/.kddaaaaaa/..kddddddd/...kkkkkkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			if (beat === 0) {
				part(0, 0);
			} else {
				put(
					4,
					4,
					"..kk...............kk./.khwk...kkkkkk....kwwk/kwwk..kkhwwaaakk.kwwbk/.kkwkkhwwaaapwwwkwwbk./...kwwwwwaaapwwwwwwk../....kwwwwwaaawwwwwk.../.....kwwwwaaawwwwk..../......kkkkkkkkkkk.....",
				);
			}
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 7) % 18;
				const sx = Math.max(0, 4 - Math.floor(t / 6));
				const sy = Math.min(23, Math.max(2, 5 + i * 5 + Math.floor(t / 4)));
				put(sx, sy, i === 0 ? "w" : i === 1 ? "p" : "y", true);
			}
			put(13 + beat, 4, "h");
		},
		description:
			"The folded origami crane beats its crisp paper wings in a gentle glide with drifting paper stars.",
	},
	{
		profile: {
			name: "Ruler",
			trait: "Drafting square",
			accent: "#e8b84b",
			shade: "#9c6b27",
			eyes: "#6ef0ff",
			personality: "Precise",
			actions: "inspect type nod",
			hello: "wave",
			tap: "wave",
			signature: "Line measure",
			badge: "ykyk/oooo",
		},
		head: {
			neutral: "ccc..ccc/c.c..c.c/......../..cccc../........",
			shell: "square",
			moving: 1,
			gear: [
				[
					2,
					7,
					".kkkk......................./khllkkkkkkkkkkkkkkkkkkkkkkk./ktllkykykykykykykykykykyyyk./ktllkaaaaaaaaaaaaaaaaaaaaadk/ktllkdddddddddddddddddddddk./ktllkkkkkkkkkkkkkkkkkkkkkkk./.kkkk.......................",
				],
				[
					10,
					1,
					"kk............./khk............/khuk.........../khk.k........../khuk.k........./khuuk.k......../khukkkuk......./khuuuuuuk....../kkkkkkkkkk.....",
				],
				[6, 14, "kk/kyk/kak/kak/kak/kdk/kdk/kdk/.kddkykyky/..kddddddd/...kkkkkkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			const slide = f > 2 && f < 36 ? Math.round(4 * Math.sin(((f - 2) * Math.PI) / 16)) : 0;
			part(slide, 0);
			if (f >= 4 && f <= 34) {
				const start = Math.min(10, 10 + slide);
				const end = Math.max(10 + slide, 18);
				for (let x = start; x <= end; x++) {
					put(x, 7, x % 3 === beat ? "h" : "c");
				}
				put(Math.max(4, start - 1), 6, "c/h/c");
				put(Math.min(28, end + 1), 6, "c/h/c");
			}
		},
		description:
			"The set triangle glides along the brass T-square and drafts a glowing blueprint dimension line.",
	},
	{
		profile: {
			name: "Film",
			trait: "Clapperboard",
			accent: "#575c78",
			shade: "#2e3148",
			eyes: "#ffe169",
			personality: "Dramatic",
			actions: "proud wink wave",
			hello: "wave",
			tap: "excited",
			signature: "Action clap",
			badge: "wkww/kwkk",
		},
		head: {
			neutral: "cc....cc/ccc..ccc/......../.c....c./..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					6,
					6,
					"kkkkkkkkkkkkkkkkkkkk/kwwksswwksswwksswwkk/ksskwwksswwksswwkssk/kkkkkkkkkkkkkkkkkkkk",
				],
				[
					6,
					10,
					"kkkkkkkkkkkkkkkkkkkk/kywksswwksswwksswwkk/ksskwwksswwksswwkssk/kkkkkkkkkkkkkkkkkkkk",
				],
				[6, 14, "kk/ksk/ksk/ksk/ksk/ksk/ksk/ksk/.ksswwkwwk/..ksssssss/...kkkkkkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			const open1 = f >= 1 && f <= 9;
			const clap1 = f >= 10 && f <= 16;
			const open2 = f >= 17 && f <= 24;
			const clap2 = f >= 25 && f <= 33;
			if (open1 || open2) {
				put(
					6,
					2,
					"...............kkkkk/...........kkkkwwksk/.......kkkkwwksskwwk/...kkkkwwksskwwksskk/kkkwwksskwwksskkkk../ksskwwksskkkk......./kykkkkkk............",
				);
			} else {
				part(0, 0);
			}
			if (clap1 || clap2) {
				const age = clap1 ? f - 10 : f - 25;
				put(13, Math.max(1, 3 - Math.floor(age / 3)), "..h../.yhy./hhyhh/.yhy./..h..");
				put(Math.max(2, 6 - age), 4 + beat, "y/h", true);
			}
		},
		description:
			"The striped slate arm swings open and snaps shut twice in a burst of golden action sparks.",
	},
	{
		profile: {
			name: "Lens",
			trait: "Brass microscope",
			accent: "#d69e47",
			shade: "#855628",
			eyes: "#6cf5cf",
			personality: "Studious",
			actions: "inspect debug look",
			hello: "hide",
			tap: "wink",
			signature: "Slide focus",
			badge: ".cc./oyyo",
		},
		head: {
			neutral: "ccc..cc./c.c..cc./ccc...../......../..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					11,
					1,
					"......kkkkk./.....ksbbbsk/.....kkkkkk./....khyyyadk/...khyyyadk./..khyyyadk../..khyyadk.../..kbbbk...../..kkkkk.....",
				],
				[
					23,
					9,
					"kkk.../khadk./kkadk./..kadk/.kbbdk/khbsdk/.kbbdk/..kddk/..kddk/.kddk./kddk../kkk...",
				],
				[5, 14, "kkk/kbk/khk/kbk/ksk/ksk/ksk/kkk"],
				[8, 22, "kbbmmmmmmmmmmbbk/.kddddddddddddk./..kkkkkkkkkkkk.."],
			],
		},
		animate({ f, beat, put, part }) {
			const rack =
				f < 9 ? Math.min(2, Math.floor(f / 4)) : f < 27 ? 2 - Math.floor((f - 9) / 10) : 0;
			part(0, rack);
			if (f >= 4 && f <= 34) {
				put(25, 14, beat ? "hb/bh" : "bh/hb");
				put(13, 11 + rack, beat ? "mh" : "cm");
				put(11, 22, beat ? "mhcmhmhmcm" : "cmhhmchmhc");
			}
			if (f >= 8 && f <= 30) {
				put(2, 2, "..kkkk../.kmmmmk./kmhccmk./kmchcmk./.kmmmmk./..kkkk..");
				if (beat) put(5, 4, "h");
			}
		},
		description:
			"The brass barrel racks into focus and lights up a magnified specimen bubble above the slide.",
	},
	{
		profile: {
			name: "Yarn",
			trait: "Knitting ball",
			accent: "#f07c98",
			shade: "#a63e64",
			eyes: "#fff0b5",
			personality: "Cozy",
			actions: "nap love sit",
			hello: "send",
			tap: "love",
			signature: "Knit loop",
			badge: "ppop/oppp",
		},
		head: {
			neutral: "......../cc....cc/.c....c./......../..cccc..",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					4,
					"......kkkkk/....kkhhpaa/...khppaaad/..kppaaadda/.kpaaddaaap/.kaddaaappa/khaaappakkk/kpaaaak/kaddak/kaaapk/kppak/kadak/.kddk/.kddk/.kadk/.kddk/..kdk/..kdk/..kddaaaaaa/...kddddddd/....kkkkkkk",
					true,
				],
				[2, 1, ".kkk..../khyyk.../khyyk.../.kkltk../...kltk./....kltk/.....klk/......kk", true],
			],
		},
		animate({ f, beat, put, part }) {
			part(beat ? 1 : -1, beat ? 1 : 0);
			if (f >= 4 && f <= 34) {
				put(14 + beat, 1, "y.h");
				const wave = Math.round(Math.sin(f / 3));
				for (let i = 0; i < 6; i++) {
					const yx = Math.max(0, 2 + ((i + wave) % 2));
					put(yx, 12 + i * 2, i % 2 === beat ? "p/a" : "w/p", true);
				}
			}
		},
		description:
			"Twin wooden needles click rhythmically together as a cozy loop of rose wool curls outward.",
	},
	{
		profile: {
			name: "Chalk",
			trait: "Mini blackboard",
			accent: "#3f6e5c",
			shade: "#264742",
			eyes: "#fff5d6",
			personality: "Clever",
			actions: "type inspect nod",
			hello: "wave",
			tap: "wink",
			signature: "Chalk sketch",
			badge: "w.w./o..o",
		},
		head: {
			neutral: "cc....cc/c.c..c.c/......../..cccc../........",
			shell: "square",
			moving: 1,
			gear: [
				[
					5,
					3,
					".kkkkkkkkkkkkkkkkkkkk./khtttttttttttttttttttk/ktkaaaaaaaaaaaaaaaadtk/ktkaaaawaaaaaaaawaadtk/ktkaaawhwwaaaaawaaadtk/ktkaaaawaaaaaaawaaadtk/ktkaaaaaaaaaaawaadadtk/ktkdddddddddddddddddtk/kttttttttttttttttttttk/.kkkkkkkkkkkkkkkkkkkk.",
				],
				[21, 21, "kkkk/khwk"],
				[
					4,
					13,
					".kk/.ktk/.klk/.ktk/.klk/.ktk/.ktk/.ktk/.ktk/kttwwpyutttt/kttttttttttt/.kkkkkkkkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put, part }) {
			if (f < 30) {
				const step = Math.min(11, Math.floor(f / 2.5));
				const cx = 8 + step;
				const cy = 6 + (step % 3) - 1;
				for (let i = 0; i <= step; i++) {
					put(8 + i, 7 + ((i % 3) - 1), i % 4 === 0 ? "y" : i % 3 === 0 ? "p" : "w");
				}
				put(Math.min(22, cx + 1), Math.max(5, cy - 1), "hw/kk");
				if (beat) put(Math.max(8, cx - 1), 5, "h");
			} else {
				part(0, 0);
				put(14, 6, ".w./whw/.w.");
			}
		},
		description:
			"A stick of white chalk hops onto the green slate and sketches a dusty doodle across the brow.",
	},
	{
		profile: {
			name: "Stamp",
			trait: "Wax seal",
			accent: "#d64555",
			shade: "#8a2039",
			eyes: "#ffe178",
			personality: "Formal",
			actions: "proud nod wave",
			hello: "wave",
			tap: "wave",
			signature: "Seal press",
			badge: ".rr./oyyo",
		},
		head: {
			neutral: "ccc..ccc/.cc..cc./......../...cc.../........",
			shell: "round",
			moving: 0,
			gear: [
				[10, 1, "...kkk/..khlt/.khllt/.ktllt/..ktlt/...klt/...klt/..khyy/.khyyd/kkkkkk", true],
				[
					4,
					10,
					"....kkkkkkk/..kkhhpaaaa/.khppaaaaaa/khaaakkkkkk/kpaak/kpaak/kaaak/kaddk/.kddk/kaddk/kdddk/.kddk/.kdddaaaayy/..kdddddyyy/...kkkkkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put, part }) {
			if (f < 9) {
				part(0, -1);
				put(12, 11, beat ? "p.h" : "h.p", true);
			} else if (f <= 24) {
				part(0, 1);
				const spread = Math.min(3, Math.floor((f - 9) / 3));
				put(Math.max(1, 3 - spread), 13 + beat, ".y/hy", true);
				put(Math.max(1, 4 - spread), 19 - beat, "p", true);
				put(14, 22, "yyyy/.hh.");
			} else if (f <= 34) {
				part(0, -1);
				put(14, 10, ".y./yhy/.y.");
				put(14, 22, beat ? "hhhy" : "yyyy");
			} else {
				part(0, 0);
			}
		},
		description:
			"The turned wooden handle presses down to emboss a shimmering gold crest into the crimson wax.",
	},
];
