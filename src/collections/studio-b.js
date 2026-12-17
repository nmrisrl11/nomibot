export const studioB = [
	{
		profile: {
			name: "Washi",
			trait: "Tape dispenser",
			accent: "#ff9eb8",
			shade: "#b55276",
			eyes: "#7ff7e8",
			personality: "Crafty",
			actions: "type inspect wave",
			hello: "send",
			tap: "wink",
			signature: "Ribbon pull",
			badge: "p.c./.p.c",
		},
		head: {
			neutral: ".cc..cc./.c....c./......../.c....c./..cccc..",
			shell: "square",
			moving: 1,
			gear: [
				[
					5,
					3,
					"....kkkkkkk............../..kkhpmymmpkk............/.khpmkkkkkympk.........../khymkwwwwkpmyk.........../kpmykwhhwkympk.........../kympkwwwwkpmyk.........../.kpmkkkkkympkkkkkkkkkkk../..khaaaaaaaaaaaahbbbbbk../..khaaaaaaaaaaaakbsbsbk../.khaaaaaaaaaaaaakkkkkkk../.kaakkkkkkkkkkkkkkdk...../.kaa............kadk...../.kaa............kadk...../.kaa............kadk...../.kaa............kadk...../.kda............kddk...../.kda............kddk...../.kddkkkkkkkkkkkkkddk...../..kdddddddddddddddk....../...kkkkkkkkkkkkkkk.......",
				],
				[18, 7, "kkkkkkk/kpmympk/kympmyk/kkkkkkk"],
			],
		},
		animate({ f, beat, put, part }) {
			if (f <= 24) {
				const len = Math.min(11, 3 + Math.floor(f / 2));
				const cols = "pmympmympmy";
				let r1 = "",
					r2 = "";
				for (let i = 0; i < len; i++) {
					r1 += cols[i % cols.length];
					r2 += cols[(i + 2) % cols.length];
				}
				const wave = f >= 8 && beat ? -1 : 0;
				put(18, 7 + wave, "k".repeat(len + 1));
				put(18, 8 + wave, r1 + "k");
				put(18, 9 + wave, r2 + "k");
				put(18, 10 + wave, "k".repeat(len + 1));
				put(11, 6, beat ? "h./.w" : ".h/w.");
				if (f >= 21) put(25, 10 - beat, ".o./yhy/.o.");
			} else if (f <= 34) {
				const rise = Math.min(6, Math.floor((f - 24) * 0.7));
				put(21, 7 - rise, "kkkkkkk/kpmympk/kympmyk/kkkkkkk");
				put(18, 7, "kkk/kpk/kyk/kkk");
			} else {
				part(0, 0);
			}
		},
		description:
			"A patterned pastel tape ribbon pulls smoothly across the serrated cutter and snips free.",
	},
	{
		profile: {
			name: "Easel",
			trait: "Canvas tripod",
			accent: "#d99b66",
			shade: "#874e32",
			eyes: "#85f4e6",
			personality: "Artistic",
			actions: "inspect proud nod",
			hello: "send",
			tap: "love",
			signature: "Master stroke",
			badge: "y.c./p.ww",
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../..cccc../........",
			shell: "square",
			moving: 1,
			gear: [
				[
					5,
					1,
					".........kk/........khl/........ktk/.kkkkkkkkkk/.kllttttttt/.ktkhhhhhhh/.ktkhuuuuuy/.ktkhuuuuuy/.ktkgguuuuu/.ktkggggggg/kkkkkkkkkkk/klltttttttt/.ktk/.ktk/.ktk/.ktk/.ktk/.ktk/.ktk/.ktk/.ktkkkkkkkk/.ktkppkuyyk/.kdddddtddd/..kkkkkkkkk",
					true,
				],
				[25, 6, "..kk/.kpk/kpk/ktk/ktk/ktk/.k."],
			],
		},
		animate({ f, beat, put, part }) {
			if (f <= 33) {
				const sweep = Math.min(13, Math.floor((f + 1) / 2));
				for (let i = 0; i < sweep; i++) {
					put(9 + i, 6, i > 8 ? "y" : i > 4 ? "p" : "u");
					put(9 + i, 7, i > 7 ? "o" : i > 3 ? "y" : "p");
					put(9 + i, 8, i > 6 ? "p" : "m");
					put(9 + i, 9, i % 3 === 0 ? "g" : "d");
				}
				const bx = Math.min(22, 9 + sweep);
				const by = 4 + (beat ? 1 : 0);
				put(bx, by, "...kk/..ktk/.ktk/kpk/kp");
				if (f >= 6 && f <= 30) {
					put(2, 5 + beat, ".p/py/.p");
					put(27, 4 - beat, ".m/my/.m");
				}
			} else {
				part(0, 0);
			}
		},
		description:
			"A brush sweeps across the miniature framed canvas and fills it with a bright sunset.",
	},
	{
		profile: {
			name: "Swatch",
			trait: "Color fan",
			accent: "#f4ede4",
			shade: "#8b849e",
			eyes: "#ff6e8a",
			personality: "Vibrant",
			actions: "dance inspect wink",
			hello: "wave",
			tap: "excited",
			signature: "Palette fan",
			badge: "p.y./c.v.",
		},
		head: {
			neutral: ".c....c./ccc..ccc/......../..c..c../...cc...",
			shell: "square",
			moving: 1,
			gear: [
				[
					6,
					11,
					"kkkkkkkkkk/khhhhhhhhh/khaaaaaaaa/kaakkkkkkk/kaa/kaa/kaa/kaa/kda/kda/kddkkkkkkk/kdkppkyykg/kdkwwkwwkw/.kkkkkkkkk",
					true,
				],
				[
					6,
					4,
					"kkkkkkkkkkkkkkkkkkkk/kppkooyyykggkuukvvvk/kppkooyyykggkuukvvvk/kppkooyyykggkuukvvvk/kwwkwwwwwkwwkwwkwwwk/kwwkwwwwwkwwkwwkwwwk/kkkkkkkkkkkkkkkkkkkk",
				],
				[7, 21, "kyk/khk/kkk"],
			],
		},
		animate({ f, beat, put, part }) {
			const spread = f <= 32 ? Math.min(4, Math.floor((f + 1) / 3), Math.floor((34 - f) / 2)) : 0;
			if (spread > 0) {
				const chips = [
					[14 - spread * 3, 5, "p"],
					[14 - spread * 2, 3, "o"],
					[14 - spread, 2, "y"],
					[14, 1, "g"],
					[14 + spread, 2, "m"],
					[14 + spread * 2, 3, "u"],
					[14 + spread * 3, 5, "v"],
				];
				const activeIdx = Math.floor(f / 5) % chips.length;
				for (let i = 0; i < chips.length; i++) {
					const [cx, cy, c] = chips[i];
					const top = i === activeIdx ? "h" : c;
					put(cx, cy, `kkkk/k${top}${c}k/k${c}${c}k/kwwk/kkkk`);
				}
				put(1, 3 + beat, "p", true);
				put(2, 10 - beat, "y", true);
			} else {
				part(0, 0);
			}
		},
		description:
			"Seven rainbow swatch chips fan wide across the crown as a highlight picks the winning shade.",
	},
	{
		profile: {
			name: "Nib",
			trait: "Fountain pen",
			accent: "#2fa87c",
			shade: "#1b5e54",
			eyes: "#ffdf78",
			personality: "Refined",
			actions: "type nod proud",
			hello: "send",
			tap: "wave",
			signature: "Gold flourish",
			badge: ".yy./y..y",
		},
		head: {
			neutral: "ccc..ccc/.c....c./......../..cccc../........",
			shell: "square",
			moving: 1,
			gear: [
				[
					6,
					2,
					".........k/........kh/.......khy/......khyk/.....khyyk/....khyyko/...khyyykk/...khyyyyk/..khyyyyyd/..kkkkkkkk/khyyyyyyyy/khaaaaaaaa/kaakkkkkkk/kaa/kaa/kaa/kaa/kda/kda/kddkkkkkkk/kdyyyyyyyy/kddddddddd/.kkkkkkkkk",
					true,
				],
				[15, 1, "yy"],
				[25, 12, "kk/kyk/khk/kyk/kyk/kyk/kdk/kdk/kk"],
			],
		},
		animate({ f, beat, put, part }) {
			if (f <= 35) {
				part(0, 0);
				const path = [
					[15, 1],
					[12, 1],
					[9, 2],
					[6, 4],
					[4, 7],
					[2, 9],
					[3, 5],
					[6, 2],
					[10, 0],
					[15, 0],
					[20, 0],
					[24, 2],
					[27, 5],
					[28, 9],
					[26, 7],
					[23, 4],
				];
				const end = Math.min(path.length - 1, Math.floor(f / 2));
				const start = Math.max(0, end - 11);
				for (let i = start; i <= end; i++) {
					const [px, py] = path[i];
					put(px, py, i === end ? "yh/oy" : i % 2 === 0 ? "yo" : "od");
				}
				put(15, 7, beat ? "hh" : "mm");
				if (f >= 10 && f <= 28) {
					put(1, 2 + beat, ".o/yh/.o", true);
				}
			} else {
				part(0, 0);
			}
		},
		description: "The golden nib gleams and traces a looping calligraphic flourish overhead.",
	},
	{
		profile: {
			name: "Kiln",
			trait: "Ceramic kiln",
			accent: "#d46a4c",
			shade: "#7d3138",
			eyes: "#ffdf6e",
			personality: "Toasty",
			actions: "nap proud nod",
			hello: "send",
			tap: "love",
			signature: "Glaze fire",
			badge: "o.o./yyyy",
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../..c..c../...cc...",
			shell: "square",
			moving: 1,
			gear: [
				[
					5,
					2,
					"........kkk/........kaa/....kkkkkdk/..kkhaaaada/.khaadkdaaa/.kdddkhaaad/khaaaaddddk/kdaaaakaaad/kssbsssssss/kssbkkkkkkk/kaa/kaa/ksb/kaa/kaa/kda/ksb/kda/kdd/kddkkkkkkkk/kdddkkkooyy/kdddkkkoyhy/.kkkkkkkkkk",
					true,
				],
				[14, 2, "oo/yy"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const heat = Math.min(3, Math.floor((pulse + 1) / 2));
			put(13, 22, heat >= 2 ? "kooyyook/kyhhhhhy" : "kooyyook/koyhhyok");
			put(13, 1, beat ? ".koyk./koyhyk/kyhhok" : ".kyok./kyhhyk/kooyok");
			if (f >= 3 && f <= 35) {
				for (let i = 0; i < 3; i++) {
					const t = (f + i * 4) % 10;
					const sx = 12 + i * 3 + Math.round(Math.sin((f + i) * 0.7));
					const sy = Math.max(0, 3 - Math.floor(t / 3));
					put(sx, sy, i === 1 ? "oy" : i === 0 ? "om" : "pv");
				}
				put(2, 7 + beat, "o/y/o", true);
				if (heat >= 2) {
					put(9, 8, beat ? "o.y.o.y.o.y.o" : "y.o.y.o.y.o.y");
				}
			}
		},
		description:
			"The brick hearth blazes white-gold as glaze sparks and heat plumes rise from the chimney.",
	},
	{
		profile: {
			name: "Loom",
			trait: "Weaving frame",
			accent: "#c98b59",
			shade: "#7a4432",
			eyes: "#80f5e2",
			personality: "Patient",
			actions: "type nod stretch",
			hello: "send",
			tap: "shy",
			signature: "Shuttle weave",
			badge: "p.y./c.p.",
		},
		head: {
			neutral: "cc....cc/c.c..c.c/......../..cccc../........",
			shell: "square",
			moving: 1,
			gear: [
				[
					4,
					3,
					"kkkkkkkkkkkk/khhlllaaaaaa/kktttkkkkkkk/.ktk.w.w.w.w/.ktk.w.w.w.w/.ktk.w.w.w.w/.ktk.w.w.w.w/.ktk.w.w.w.w/.ktk.w.w.w.w/.ktk.w.w.w.w/.ktkkkkkkkkk/.ktk/.ktk/.ktk/.ktk/.ktk/.ktk/.ktk/.ktkkkkkkkkk/.ktkppyymmpp/.ktkddppmmdd/..kkkkkkkkkk",
					true,
				],
				[7, 7, "..kkkk../.klpppk./kllppplk/.kkkkkk."],
			],
		},
		animate({ f, beat, put, part }) {
			if (f <= 35) {
				const rows = Math.min(5, 1 + Math.floor(f / 5));
				const stripeColors = ["p", "y", "m", "v", "p"];
				for (let r = 0; r < rows; r++) {
					const c = stripeColors[r];
					let pat = "";
					for (let x = 0; x < 16; x++) {
						pat += (x + r) % 2 === 0 ? c : "w";
					}
					put(8, 12 - r, pat);
				}
				const sx = Math.round(6 + 6 * Math.sin(f * 0.45));
				part(sx, Math.max(-1, 2 - Math.floor(rows / 2)));
				put(1, 7 + beat, ".y/yp/.y", true);
			} else {
				part(0, 0);
			}
		},
		description:
			"The wooden shuttle zips back and forth across the warp threads to build bright tapestry stripes.",
	},
	{
		profile: {
			name: "Press",
			trait: "Print roller",
			accent: "#6e7a99",
			shade: "#3a405c",
			eyes: "#ffcf57",
			personality: "Methodical",
			actions: "nod type proud",
			hello: "wave",
			tap: "wave",
			signature: "Proof print",
			badge: "wwww/wkkw",
		},
		head: {
			neutral: "ccc..ccc/cc....cc/......../..cccc../........",
			shell: "square",
			moving: 1,
			gear: [
				[
					5,
					1,
					"........kkk/.......kyhy/........kyk/...kkkkkkkk/..khhbbbbba/.khaaaaadda/khaadkkkkkk/kaadk/kaadk/kaadk/ksssk/kaadk/kaadk/kaadkkkkkkkk/kaad/kaad/ksbd/kaad/kddd/kddd/kdddkkkkkkkk/kdddhhhhhhhh/kssdbbbbbbbb/.kkkkkkkkkkk",
					true,
				],
				[8, 8, "kkkkkkkkkkkkkkkk/khhppppppppppprk/kbrrrrrrrrrrrrrk/kkkkkkkkkkkkkkkk"],
			],
		},
		animate({ f, beat, put, part }) {
			const press =
				f <= 16 ? Math.min(3, Math.floor((f + 1) / 3)) : Math.max(0, 3 - Math.floor((f - 16) / 3));
			part(0, press);
			put(14, 2, beat ? "hyyh" : "yhhy");
			if (f >= 6 && f <= 35) {
				const slide = Math.min(8, f - 5, 36 - f);
				const rows = [
					"k".repeat(8),
					"k" + "h".repeat(6) + "k",
					"kw" + "p".repeat(4) + "wk",
					"k" + "w".repeat(6) + "k",
					"kwsswswk",
					"kwswsswk",
					"k" + "w".repeat(6) + "k",
					"k".repeat(8),
				];
				for (let ry = 0; ry < rows.length; ry++) {
					put(8 - slide, 12 + ry, rows[ry].slice(0, slide));
				}
				if (f >= 9 && f <= 28) {
					put(1, 8 + beat, ".o/oy/.o");
				}
			}
		},
		description:
			"The inked brayer presses down as a fresh red-and-white letterpress proof slides out the side.",
	},
	{
		profile: {
			name: "Spray",
			trait: "Paint can",
			accent: "#60d4f7",
			shade: "#2c68a8",
			eyes: "#ff6699",
			personality: "Rebellious",
			actions: "shake dance hop",
			hello: "wave",
			tap: "excited",
			signature: "Tag mist",
			badge: "pp.c/.cpp",
		},
		head: {
			neutral: "c......c/.cc..cc./......../..cccc../........",
			shell: "round",
			moving: 1,
			gear: [
				[
					6,
					6,
					".....kkkkk/...kkhbbbb/..khhbbbbb/.khhbbbbbb/kkkkkkkkkk/kppggppaap/kppgpppaap/kpaapkkkkk/kpaak/kpaak/kdaak/kdaak/kdaak/kddak/kdddkkkkkk/kssbbbbbbb/kssbbbbbbb/.kkkkkkkkk",
					true,
				],
				[13, 2, ".kkkk./khhhhk/kwwkpk/kbbbbk/kkkkkk"],
			],
		},
		animate({ f, beat, put, part }) {
			if (f <= 5) {
				const dx = f % 2 === 0 ? -1 : 1;
				part(dx, 0);
				put(3, 12 + beat, "p/o/p", true);
			} else if (f <= 34) {
				part(0, 1);
				const reach = Math.min(11, (f - 5) * 2, (35 - f) * 2);
				const dots = ["p", "m", "y", "v"];
				for (let i = 0; i < reach; i++) {
					const mx = 19 + i;
					const spread = Math.min(4, 1 + Math.floor(i / 2));
					for (let dy = -spread; dy <= spread; dy += 2) {
						const my = 4 + dy + ((i + f) % 2);
						if (mx <= 31 && my >= 0 && my <= 12) {
							put(mx, my, dots[(i + Math.abs(dy) + beat) % dots.length]);
						}
					}
				}
				if (reach >= 5) {
					put(26, 2 + beat, ".p./mhm/.y.");
				}
			} else {
				part(0, 0);
			}
		},
		description:
			"The can rattles once, presses its nozzle and mists a neon cloud of spray paint into the air.",
	},
	{
		profile: {
			name: "Sketch",
			trait: "Spiral pad",
			accent: "#e8dfd1",
			shade: "#8c7f73",
			eyes: "#5285ff",
			personality: "Dreamy",
			actions: "type inspect look",
			hello: "hide",
			tap: "shy",
			signature: "Page flip",
			badge: "k.k./wwww",
		},
		head: {
			neutral: ".cc..cc./.c....c./......../..c..c../...cc...",
			shell: "square",
			moving: 1,
			gear: [
				[
					5,
					5,
					"..k..k..k../.khk.khk.kh/.kbk.kbk.kb/kkkkkkkkkkk/khhhhhhhhhh/khaaaaaauaa/khaaaaaauaa/kaakkkkkkkk/kaa/kaa/kaa/kaa/kaa/kaa/kda/kda/kddkkkkkkkk/kddaaaaaaaa/kddtttttttt/.kkkkkkkkkk",
					true,
				],
				[26, 7, ".kk./kppk/kbbk/kyyk/kyok/kyyk/kyok/kyyk/kyok/kyyk/kyok/kllk/.kl./..k."],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const lift = Math.min(3, Math.floor((pulse + 1) / 2));
			part(0, -lift);
			if (f >= 2 && f <= 35) {
				const phase = (f - 2) % 17;
				const pageH = Math.min(6, phase < 9 ? phase + 1 : 17 - phase);
				const top = Math.max(0, 7 - pageH);
				put(7, top, "kkkkkkkkkkkkkkkkkk");
				for (let y = top + 1; y < 8; y++) {
					const r = y - top;
					put(
						7,
						y,
						r === 1
							? "khhhhhhhhhhhhhhhhk"
							: r === 2
								? f < 19
									? "kwwwwwuwwwwppwwwwk"
									: "kwwwwppwwwggggwwwk"
								: r === 3
									? f < 19
										? "kwwwwuuuwwppppwwwk"
										: "kwwwppppwwwggwwwwk"
									: "kwwwwwwwwwwwwwwwwk",
					);
				}
				put(2, 3 + beat, "b/h/b");
			}
		},
		description:
			"Crisp sketch pages flip up over the wire spiral coils as the yellow pencil lifts to draw.",
	},
	{
		profile: {
			name: "Carve",
			trait: "Woodcut chisel",
			accent: "#c98552",
			shade: "#7a3f2d",
			eyes: "#72f5e6",
			personality: "Steady",
			actions: "inspect proud nod",
			hello: "wave",
			tap: "wave",
			signature: "Chip curl",
			badge: "bbbb/r.rr",
		},
		head: {
			neutral: "ccc..ccc/.c....c./......../.c....c./..cccc..",
			shell: "square",
			moving: 1,
			gear: [
				[
					6,
					3,
					"...kkkkkkk/..khhhhbbb/.khhbbbbss/.khbbbssss/.khbbsssss/.khbssssss/.kkkkkkkkk/khyyyyyyyy/khaaaaaaaa/kaakkkkkkk/kaa/kaa/kaa/kaa/kaa/kaa/kda/kda/kddkkkkkkk/kddladldla/kddddddddd/.kkkkkkkkk",
					true,
				],
				[23, 6, "..kk/.kllk/kltkk/.kk.."],
			],
		},
		animate({ f, beat, put, part }) {
			if (f <= 35) {
				const glint = 8 + (f % 14);
				put(glint, 4, "hh/hb");
				const curl = Math.min(4, Math.floor((f + 1) / 3), Math.floor((36 - f) / 3));
				if (curl >= 1) {
					const dy = beat ? 1 : 0;
					put(
						22 + Math.min(2, curl),
						6 - curl + dy,
						curl >= 3 ? "..kkk../.klllk./kltklk./klk.klk/.kk.kk." : "..kk/.kllk/kltkk/.kk..",
					);
					put(
						7 - Math.min(5, curl * 2),
						6 - curl + dy,
						curl >= 3 ? "..kkk../.klllk./.klktlk/klk.klk/.kk.kk." : ".kk./kllk/kktlk/..kk.",
					);
				}
				if (f >= 8 && f <= 28) {
					put(1, 2 + beat, "l/y", true);
				}
			} else {
				part(0, 0);
			}
		},
		description:
			"The steel gouge flashes across its bevel and peels twin curling ribbons of warm wood.",
	},
];
