export const cafeA = [
	{
		profile: {
			name: "Boba",
			trait: "Milk tea cup",
			accent: "#e6b988",
			shade: "#9a6443",
			eyes: "#ffea99",
			personality: "Bubbly",
			actions: "coffee dance hop",
			hello: "wave",
			tap: "excited",
			signature: "Pearl sip",
			badge: "w.w./koko",
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../..c..c../...cc...",
			shell: "square",
			moving: 1,
			gear: [
				[
					6,
					5,
					".....kkkkk/...kkhhuuu/..khuuuuuu/.khuuuuuuu/.kbuuuuuuu/kkkkkkkkkk/khhhhhhhhh/khaaaaaaaa/kaaaaaaaaa/kaakkkkkkk/kaa/kaa/kaa/kaa/kda/kda/kddkkkkkkk/kdksokksok/kdkkdkkkdk/.kkkkkkkkk",
					true,
				],
				[17, 1, "...kkk/..kmmk/..khmk/.kmmk/.khmk/.kmmk/kmmk/khmk/kmmk/kmmk/kk"],
				[8, 6, ".h/h/h"],
				[7, 15, "d/dd/d"],
				[23, 16, "d/d"],
			],
		},
		animate({ f, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i < 3; i++) {
				const step = (f + i * 5) % 12;
				const py = 10 - step;
				const px = 17 + Math.floor(step / 3);
				if (py >= 1 && py <= 10) {
					put(px, py, "kh/kk");
				}
			}
			if (f >= 7 && f <= 32) {
				put(19 + beat, 0, "m.o");
				put(23, 2 + beat, "m");
				put(8, 22, beat ? "ksokksokksokksok" : "kkskkkskkkskkksk");
			}
		},
		description: "Dark tapioca pearls zip up the wide angled straw with a splash of creamy foam.",
	},
	{
		profile: {
			name: "Mochi",
			trait: "Kagami mochi",
			accent: "#fff0dc",
			shade: "#c9ae98",
			eyes: "#ff7d6b",
			personality: "Squishy",
			actions: "nap love shy",
			hello: "send",
			tap: "shy",
			signature: "Mochi squish",
			badge: ".yp./wwww",
		},
		head: {
			neutral: "......../cc....cc/......../..c..c../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					12,
					"..kkhhhhhhh/.khaaaaaaaa/.kaakkkkkkk/kaaa/kaaa/kaaa/kaaa/kdaa/kdaa/.kddkkkkkkk/krrrttttttt/ktttttttttt/.kkkkkkkkkk",
					true,
				],
				[
					8,
					2,
					"......kk..k...../.....khykgkk..../....khookykk..../....koooook...../..kkhkkkkkhkk.../.khhhhhhhhhhhk../khwwwwwwwwwwwdk./kwwwwwwwwwwwwwdk/.kddddddddddddk./..kkkkkkkkkkkk..",
				],
			],
		},
		animate({ f, beat, put, part }) {
			const squish = f >= 6 && f <= 18;
			const hop = f >= 20 && f <= 31;
			if (squish) {
				part(0, 2);
				put(4, 13, ".k/kh/ka/ka/ka/kd/kd/.k", true);
				put(2, 16 + beat, "p/o", true);
			} else if (hop) {
				part(0, -1 - beat);
				put(10, 10, "khwwwwwwwwwwdk/kddddddddddddk");
				put(4, 5 + beat, ".o/yo/.o", true);
			} else {
				part(0, 0);
			}
		},
		description:
			"The stacked rice cake squishes wide with a happy bounce as the tiny mandarin hops on top.",
	},
	{
		profile: {
			name: "Ramen",
			trait: "Noodle bowl",
			accent: "#e35147",
			shade: "#8e2234",
			eyes: "#ffdf78",
			personality: "Hearty",
			actions: "coffee love proud",
			hello: "send",
			tap: "love",
			signature: "Noodle lift",
			badge: "yyyy/krrk",
		},
		head: {
			neutral: ".c....c./ccc..ccc/......../..cccc../........",
			shell: "round",
			moving: 2,
			gear: [
				[
					5,
					9,
					"..kkkkkkkkk/.klyylyylyy/kkkkkkkkkkk/khhayayayay/khaaaaaaaaa/.kaakkkkkkk/.kaa/.kaa/.kaa/.kaa/.kda/..kda/..kdkkkkkkk/...kddddddd/....kkkkkkk",
					true,
				],
				[7, 6, "kkkk..kkkkk..../kggk.khhwwwk.../kggk.khwpwwk.../kggk.kwwpwwk.../kkkk..kkkkk...."],
				[20, 4, "........kkk/.....kkkllk/..kkktttkkk/kktttkkkllk/kkkkktttkk/..kkkttt"],
			],
		},
		animate({ f, beat, put, part }) {
			const lift = Math.min(4, Math.floor((f + 1) / 3), Math.floor((39 - f) / 3));
			if (lift > 0) {
				const top = 7 - lift;
				for (let y = top; y <= 10; y++) {
					const wave = (y + beat) % 2 === 0;
					put(18, y, wave ? "kyhylyk" : "klyyhyk");
				}
			}
			part(0, -lift);
			if (f >= 4 && f <= 35) {
				const rise = (f >> 1) % 4;
				put(8 + beat, 4 - rise, ".s/bw");
				put(13 - beat, 3 - ((rise + 2) % 4), "s./wb");
			}
		},
		description: "Chopsticks lift a steaming curtain of golden noodles above the naruto fishcake.",
	},
	{
		profile: {
			name: "Matcha",
			trait: "Ceremonial whisk",
			accent: "#6ec472",
			shade: "#326e4c",
			eyes: "#fff0b5",
			personality: "Zen",
			actions: "coffee nap nod",
			hello: "send",
			tap: "shy",
			signature: "Foam whisk",
			badge: "w.w./oooo",
		},
		head: {
			neutral: "......../ccc..ccc/......../..c..c../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					9,
					"..kkhhhhhhh/.khhgaamgaa/kkkkkkkkkkk/ksbaaaaaaaa/.ksaaaaaaaa/.kskkkkkkkk/.ksa/.ksa/.ksa/.ksa/.kda/..kda/..kskkkkkkk/...kstttttt/....kkkkkkk",
					true,
				],
				[12, 2, "..kkkk../..kllk../..kttk../.klyylk./klklklkk/klklklkk/klylylyk/.kkkkkk."],
			],
		},
		animate({ f, beat, put, part }) {
			if (f <= 34) {
				const dx = Math.round(3 * Math.sin(f * 1.35));
				part(dx, 0);
				put(
					8,
					8,
					beat
						? "..hh..mm..hh../.hggmmhhggmgh./khhgaamgaahhhk"
						: ".mm..hh..mm.../hhggmmhhggmmh./kgaahhmgaaghhk",
				);
				put(4, 5 + beat, ".g/gy/.g", true);
			} else {
				part(0, 0);
			}
		},
		description:
			"The bamboo whisk zips back and forth to whip up a lush crown of frothy green foam.",
	},
	{
		profile: {
			name: "Bao",
			trait: "Steamed bun",
			accent: "#f7ecd8",
			shade: "#b89f86",
			eyes: "#ff786b",
			personality: "Warm",
			actions: "nap love yawn",
			hello: "send",
			tap: "love",
			signature: "Steamer puff",
			badge: ".ww./yyyy",
		},
		head: {
			neutral: ".cc..cc./.c....c./......../.c....c./..cccc..",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					10,
					"..khaaaaaaa/.khaaaaaaaa/.kaakkkkkkk/kaaa/kaaa/kaaa/kaaa/kdaa/kdaa/kdddkkkkkkk/klytylytyly/ktylytylyty/ktttttttttt/.kkkkkkkkkk",
					true,
				],
				[7, 3, "......kkk/....kkhww/...khwwdw/..khwwdww/.khwwdwww/.khhwwdww/khaaaadww", true],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const puff = Math.min(2, Math.floor((pulse + 1) / 2));
			if (puff > 0) {
				put(7, 9, "khwwwwwwwwwwwwwwdk/kaaaaaaaaaaaaaaadk");
			}
			part(0, -puff);
			if (f >= 4 && f <= 35) {
				const rise = (f >> 1) % 6;
				put(1 + beat, 14 - rise, ".bb/.hhb/bhhb/.bb", true);
				put(3 - beat, 8 - (rise >> 1), ".b/bh/.b", true);
			}
		},
		description:
			"The pleated bun puffs up plump as cozy clouds of steam billow from the bamboo steamer.",
	},
	{
		profile: {
			name: "Donut",
			trait: "Glazed ring",
			accent: "#ff79a8",
			shade: "#c94378",
			eyes: "#72f5e6",
			personality: "Cheerful",
			actions: "dance hop wave",
			hello: "wave",
			tap: "dance",
			signature: "Sprinkle toss",
			badge: "y.c./.p.v",
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../..c..c../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					4,
					".....kkkkkk/...kkhhaaaa/..khaaaaaaa/.khaaaaaddk/.khaaaadksk/khaaaaaddkk/khaaaaaadkk/kaaaaadaaaa/kaddkaaaaaa/klyakkkkkkk/klyk/klyk/klyk/kltk/kltk/ktdk/.kdkkkkkkkk/.klllyyyyyy/..ktttttttt/...kkkkkkkk",
					true,
				],
				[8, 5, "...yy..mm...../.uu..oo...gg../hh..vv..yy..uu/..mm......oo../.gg........vv."],
			],
		},
		animate({ f, beat, put, part }) {
			const toss = Math.min(4, Math.floor((f + 1) / 3), Math.floor((39 - f) / 3));
			if (toss > 0) {
				const specks = [
					[6, 5, "yy", -2],
					[10, 4, "uu", -1],
					[14, 3, "gg", 0],
					[18, 4, "oo", 1],
					[22, 5, "vv", 2],
					[3, 10, "mm", -1],
					[27, 10, "yy", 1],
					[5, 14, "oo", -1],
					[25, 14, "uu", 1],
				];
				for (let i = 0; i < specks.length; i++) {
					const [bx, by, col, dx] = specks[i];
					const sx = Math.max(1, Math.min(29, bx + Math.round((dx * toss) / 2)));
					const sy = Math.max(1, by - toss + (i % 2 === beat ? 1 : 0));
					put(sx, sy, col);
				}
				put(9 + (f % 10), 6, "hh");
			} else {
				part(0, 0);
			}
		},
		description: "Rainbow sprinkles leap off the glossy pink glaze in a festive confetti arc.",
	},
	{
		profile: {
			name: "Honey",
			trait: "Honey jar",
			accent: "#f7b538",
			shade: "#bd6724",
			eyes: "#fff4b8",
			personality: "Mellow",
			actions: "love nap stretch",
			hello: "send",
			tap: "love",
			signature: "Honey drip",
			badge: ".yy./y.yy",
		},
		head: {
			neutral: "cc....cc/.c....c./......../.c....c./..cccc..",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					8,
					"...kkkkkkkk/..khhlltttt/.kkhhhyyyyy/khhyaayyyya/kyaaaadaaaa/kaaaadddddd/kaakkkkkkkk/kaa/kda/kaa/kda/kaa/kdd/.kdkkkkkkkk/.kddaaaaaaa/..kdddddddd/...kkkkkkkk",
					true,
				],
				[
					13,
					2,
					"........kkk/......kkllk/..kkkkttkk/.klyyyylk./klytytylk/.klytyylk/..klyylk./...kkkk..",
				],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const lift = Math.min(2, Math.floor((pulse + 1) / 2));
			part(0, -lift);
			if (f >= 4 && f <= 35) {
				for (let y = 8 - lift; y <= 11; y++) {
					put(16, y, y % 2 === beat ? "yh" : "yo");
				}
				const d1 = (f - 4) % 10;
				const d2 = (f + 1) % 10;
				put(4, 12 + Math.min(9, d1), ".k./kyk/kok/.k.");
				put(25, 12 + Math.min(9, d2), ".k./khk/kyk/.k.");
			}
		},
		description:
			"The wooden dipper lifts a glistening strand as golden honey droplets trickle down the rim.",
	},
	{
		profile: {
			name: "Berry",
			trait: "Strawberry tart",
			accent: "#ff4f6d",
			shade: "#a81d44",
			eyes: "#fff09e",
			personality: "Zesty",
			actions: "hop wink dance",
			hello: "wave",
			tap: "excited",
			signature: "Berry pop",
			badge: "oyoy/roro",
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../..cccc../........",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					8,
					"..kkhhaaaaa/.khaayaaaya/khaaaaaayaa/kaaaayaaaaa/kaayaaaaaaa/.kaakkkkkkk/.kaa/.kya/.kaa/.kya/.kda/..kdkkkkkkk/.kllwwwwwww/klytylytyly/ktttttttttt/.kkkkkkkkkk",
					true,
				],
				[
					7,
					2,
					"........k/.......kg/..kkk.kmg/.kgggkggk/kmgkgggmg/.kkgggggg/....kkggg/......kkg",
					true,
				],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const pop = Math.min(2, Math.floor((pulse + 1) / 2));
			part(0, -pop);
			if (f >= 4 && f <= 35) {
				const spread = Math.min(3, Math.floor(pulse / 2) + 1);
				put(4 - Math.min(2, spread), 5 + beat, ".p/ph/.p", true);
				put(2, 11 - beat, ".y/yo/.y", true);
				put(5, 2 + beat, "g", true);
				put(7, 15, beat ? "h" : "y", true);
			}
		},
		description: "The leafy green crown springs up with a burst of juicy ruby and gold sparkles.",
	},
	{
		profile: {
			name: "Waffle",
			trait: "Belgian waffle",
			accent: "#e8a848",
			shade: "#9e5c26",
			eyes: "#fff4b0",
			personality: "Toasty",
			actions: "stretch nod proud",
			hello: "send",
			tap: "love",
			signature: "Syrup pour",
			badge: "oror/roro",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../..cccc../........",
			shell: "square",
			moving: 1,
			gear: [
				[
					5,
					7,
					".kkkkkkkkkk/khhhhhhhhhh/khaaataaata/khatttaattt/khaaataaata/khatttaattt/kaaaakkkkkk/kattk/kaaak/kattk/kaaak/kattk/kdddk/kdddkkkkkkk/kddtatttatt/kddaaaaaaaa/.kkkkkkkkkk",
					true,
				],
				[12, 3, "..kkkkk./.khhhhwk/khyyyyyk/khyyyywk/.kddddk./..kkkk.."],
			],
		},
		animate({ f, beat, put, part }) {
			const melt = f >= 8 && f <= 30 ? 1 : 0;
			part(0, melt);
			if (f >= 4 && f <= 32) {
				const streamLen = Math.min(6, f - 3);
				for (let y = 0; y < streamLen; y++) {
					put(18, y, y % 2 === beat ? "to" : "ty");
				}
				const drip = Math.min(8, Math.max(0, f - 8));
				put(10, 8, "ottttoootttt");
				if (drip > 0) {
					for (let y = 0; y < drip; y++) {
						put(6, 11 + y, y === drip - 1 ? "hy" : "to");
						put(24, 11 + Math.max(0, y - 1), y === drip - 1 ? "yh" : "ot");
					}
				}
			}
		},
		description:
			"Warm maple syrup pours over the melting butter pat and drips down the toasted waffle pockets.",
	},
	{
		profile: {
			name: "Scoop",
			trait: "Ice cream cone",
			accent: "#ff9ec4",
			shade: "#c95b8d",
			eyes: "#7ff7e8",
			personality: "Breezy",
			actions: "dance wink hop",
			hello: "wave",
			tap: "wink",
			signature: "Swirl chill",
			badge: ".pp./yryr",
		},
		head: {
			neutral: ".cc..cc./.c....c./......../.c....c./..cccc..",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					9,
					"..kkhhhhhhh/.khhmaaaaaa/khaaammmmaa/kaaaaaaaaaa/kaakkkkkkkk/kaaa/kaaa/kaaa/kdaa/kdaa/kdddkkkkkkk/.klytlytlyt/.ktyltyltyl/..klytlytly/...kkkkkkkk",
					true,
				],
				[
					9,
					1,
					"......kk....../.....kggk...../....kphrk...../....kprrk...../...kkhkkkk..../..khhmmaaak.../.khaaaammaak../khaaaaammmadk./kddddddddddddk",
				],
			],
		},
		animate({ f, beat, put, part }) {
			const sway = f >= 4 && f <= 34 ? Math.round(Math.sin(f * 0.45)) : 0;
			part(sway, 0);
			if (f >= 4 && f <= 35) {
				put(2, 4 + beat, ".u/um/.u", true);
				put(3, 12 - beat, ".m/mh/.m", true);
				const drip = Math.min(4, Math.floor((f - 3) / 3), Math.floor((36 - f) / 3));
				for (let y = 0; y < drip; y++) {
					put(25, 14 + y, y === drip - 1 ? "ph" : "pk");
				}
			}
		},
		description:
			"Frosty mint sparkles whirl around the pastel swirl peak as a tiny cream drip chills on the rim.",
	},
];
