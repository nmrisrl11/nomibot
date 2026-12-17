const hover = (f) => Math.round(2 * Math.sin((f * Math.PI) / 39));
const lowHover = (f) => Math.round(Math.sin((f * Math.PI) / 39));

export const arcadeA = [
	{
		profile: {
			name: "Cab",
			trait: "Arcade cabinet",
			accent: "#4a64e8",
			shade: "#263385",
			eyes: "#6cfaff",
			personality: "Competitive",
			actions: "type hop debug",
			hello: "wave",
			tap: "excited",
			signature: "Insert coin",
			badge: "c..c/.yy.",
		},
		head: {
			neutral: "cc....cc/.cc..cc./cc....cc/......../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[
					5,
					4,
					".kkkkkkkkkkkkkkkkkkkk/khhaaaaaaaaaaaaaaaadk/kakkhhhhhhhhhhhhhhkkdk/kakhyyppccmmppyyhhkdk/kakkkkkkkkkkkkkkkkdak/kdaaaaaaaaaaaaaaaaadk/kkkkkkkkkkkkkkkkkkkkkk",
				],
				[4, 10, "kkk/khak/kaok/koyk/kyak/kadk/kadk/kaok/koyk/kddk/kddk/kddk/kkk", true],
				[
					6,
					21,
					"kppk.............kkk/ksskkkkkkkkkkkkkkssk/ksbsssssssyssmmssbsk/kssssssssssssssssssk/.kkkkkkkkkkkkkkkkkk",
				],
			],
		},
		animate({ f, pulse, beat, put }) {
			if (f < 14) {
				put(
					5,
					4,
					".kkkkkkkkkkkkkkkkkkkk/khhaaaaaaaaaaaaaaaadk/kakkhhhhhhhhhhhhhhkkdk/kakhyyppccmmppyyhhkdk/kakkkkkkkkkkkkkkkkdak/kdaaaaaaaaaaaaaaaaadk/kkkkkkkkkkkkkkkkkkkkkk",
				);
				const cy = Math.min(4, Math.floor(f / 2));
				if (f < 11) put(14, cy, ".kk/khyk/kyyk/.kk");
			} else {
				put(
					5,
					4,
					beat
						? ".kkkkkkkkkkkkkkkkkkkk/khhaaaaaaaaaaaaaaaadk/kakkhhhhhhhhhhhhhhkkdk/kakhhmmyyhhppyymmhhkdk/kakkkkkkkkkkkkkkkkdak/kdaaaaaaaaaaaaaaaaadk/kkkkkkkkkkkkkkkkkkkkkk"
						: ".kkkkkkkkkkkkkkkkkkkk/khhaaaaaaaaaaaaaaaadk/kakkhhhhhhhhhhhhhhkkdk/kakhyyhhmmyyhhppyykdk/kakkkkkkkkkkkkkkkkdak/kdaaaaaaaaaaaaaaaaadk/kkkkkkkkkkkkkkkkkkkkkk",
				);
				const r = Math.min(4, Math.floor((f - 14) / 3));
				if (f < 33) {
					put(
						Math.max(1, 7 - r),
						Math.max(0, 3 - Math.floor(r / 2)),
						beat ? ".y/yhy/.y" : "h",
						true,
					);
				}
			}
			put(7 + beat, 21, "pp");
			put(19, 23, beat ? "h.h" : "y.m");
			if (pulse > 2) put(14, 1, ".h./yhy");
		},
		description:
			"A gold quarter drops into the slot and sets the lit marquee flashing for player one.",
	},
	{
		profile: {
			name: "Claw",
			trait: "Prize crane",
			accent: "#ff667a",
			shade: "#ab294b",
			eyes: "#fff078",
			personality: "Focused",
			actions: "catch inspect look",
			hello: "hide",
			tap: "wink",
			signature: "Claw drop",
			badge: "p.p./.bb.",
		},
		head: {
			neutral: "ccc..ccc/.c....c./......../..c..c../...cc...",
			shell: "square",
			moving: 2,
			gear: [
				[
					4,
					1,
					".kkkkkkkkkkkkkkkkkkkkkk/khaaawwaaawwaaawwaaaadk/kaaawwaaawwaaawwaaaadk/kaaawwaaawwaaawwaaaadk/kddddbbddddbbddddbbdddk/kkkkkkkkkkkkkkkkkkkkkkkk",
				],
				[
					4,
					7,
					"kkk/khbk/kbsk/kbsk/kbsk/kbsk/kbsk/kbsk/kbsk/kbsk/kbsk/kbsk/kbsk/kbsk/kbsk/kbsk/kkk",
					true,
				],
				[11, 7, "...kkkk/...kbsk/.kkhbbhkk/khbk..kbhk/ksk....ksk"],
				[7, 22, "kbbssssssssssssssbbk/.kddbbssssssssbbddk/..kkkkkkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			if (f < 10) {
				const dx = Math.round((f / 9) * 8);
				put(11 + dx, 7, "...kkkk/...kbsk/.kkhbbhkk/khbk..kbhk/ksk....ksk");
			} else if (f < 26) {
				const drop = f < 18 ? f - 10 : 25 - f;
				const cy = 7 + Math.min(10, drop);
				for (let y = 7; y < cy; y++) put(22, y, "kbk");
				const closed = f >= 17;
				put(
					19,
					cy,
					closed
						? "...kkkk/.kkhbbhkk/..kbkkbk/..kpypk/...kyk"
						: "...kkkk/.kkhbbhkk/khbk..kbhk/ksk....ksk",
				);
			} else {
				const dx = Math.round(((38 - f) / 12) * 8);
				put(11 + dx, 7, "...kkkk/.kkhbbhkk/..kbkkbk/..kpypk/...kyk");
			}
			put(14, 0, beat ? "y..y" : "h..h");
			if (pulse > 2) put(2, 11 + beat, ".h/yhy/.h");
		},
		description:
			"The chrome claw glides along the striped gantry, drops down and hoists up a glowing prize.",
	},
	{
		profile: {
			name: "Kart",
			trait: "Racing helmet",
			accent: "#ff5740",
			shade: "#a82433",
			eyes: "#72f7ff",
			personality: "Speedy",
			actions: "walk hop proud",
			hello: "wave",
			tap: "excited",
			signature: "Checkered boost",
			badge: "wkwk/kwkw",
			lift: lowHover,
		},
		head: {
			neutral: "c......c/ccc..ccc/......../......../..cccc..",
			shell: "round",
			gear: [
				[
					6,
					5,
					"......kkkkkkkk/....kkhaakwkadkk/...khaaaawkwkaaadk/..khaaaaakwkaaaaadk/.khaaaaaawkwkaaaaadk/kaaaaaaaakwkaaaaaaadk/ksssssssakwkasddddssk",
				],
				[
					2,
					12,
					"...kkk/..kssak/.ksahak/kssaaak/ksaaaak/ksaadak/.ksddak/..ksddk/...kddk/....kkk",
					true,
				],
				[7, 21, "k........k/kssaaaaaadk/.kddskskddk/..kkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const boost = f > 4 && f < 34;
			if (boost) {
				put(0, 15 + beat, beat ? "hmu/u.." : "mu./hyu", true);
				put(0, 18, beat ? "oy./y.." : "hy/o..", true);
			}
			const wave = beat ? 0 : 1;
			if (f > 6 && f < 32) {
				put(12, 1 + wave, "kwkwkw/wkwkwk/kwkwkw");
				put(11, 2, "kb/kb/kb/kb");
			}
			const sx = (f * 3) % 6;
			put(sx, 8, "hm");
			put(28 - sx, 9, "hy");
			if (pulse > 2) put(13, 6, "h.h.h");
		},
		description:
			"Side thrusters ignite with blue-orange nitro as a checkered racing flag waves overhead.",
	},
	{
		profile: {
			name: "Pawn",
			trait: "Chess piece",
			accent: "#efe6d2",
			shade: "#9c8d7a",
			eyes: "#5be8c8",
			personality: "Strategic",
			actions: "nod inspect proud",
			hello: "wave",
			tap: "shy",
			signature: "Crown promote",
			badge: "kwkw/wkwk",
			lift: lowHover,
		},
		head: {
			neutral: ".cc..cc./.cc..cc./......../..c..c../........",
			shell: "round",
			moving: 0,
			gear: [
				[
					10,
					2,
					"....kkkk/...khhwwk/..khwwwwdk/..kwwwwwdk/...kwwddk/..kkddddkk/.khhwwwwddk/kddddddddddk",
				],
				[5, 13, "..kk/.khwk/khwdk/kwwdk/kwwdk/kwwdk/.kwdk/..kdk/...kk", true],
				[7, 22, "kwwbbwwbbwwbbwwk/.kbbwwbbwwbbwwk/..kkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const promoted = f >= 11 && f <= 29;
			if (promoted) {
				put(
					9,
					2,
					"k.....kk.....k/kyk..khyk..kyk/khykkyppykkyyk/khyyyyyyyyyydk/.khyyyccyyydk/.kddddddddddk/..kkkkkkkkkk",
				);
				if (beat || pulse > 2) {
					put(6, 3, ".h/yhy/.h", true);
				}
			} else {
				part(0, 0);
				const t = f < 11 ? f : 39 - f;
				put(10 - Math.floor(t / 3), Math.max(2, 9 - Math.floor(t / 2)), beat ? "y" : "h", true);
			}
			if (pulse > 2) put(14, 2, "hh");
		},
		description:
			"Golden sparks surround the ivory finial and promote the pawn into a jeweled crown.",
	},
	{
		profile: {
			name: "Pin",
			trait: "Pinball bumper",
			accent: "#ff4db8",
			shade: "#9c1e6e",
			eyes: "#ffef6b",
			personality: "Bouncy",
			actions: "hop dance catch",
			hello: "wave",
			tap: "excited",
			signature: "Bumper flash",
			badge: "p.y./.yp.",
			lift: lowHover,
		},
		head: {
			neutral: ".cc..cc./c.c..c.c/......../c......c/.cccccc.",
			shell: "round",
			moving: 0,
			gear: [
				[
					5,
					6,
					"......kkkkkkkkkk/....kkhhwwwwwwbbkk/...khwwppyyyyppwwbk/..khwppyyhhhhyyppwbk/.khwpyykkkkkkkkkypwbk/khhwpyk..........kypwk/kbbddk............kddk",
				],
				[1, 17, ".kk/khwk/kwwpk/.kwwpk/..kwwpk/...kbbpk/....kddk/.....kk", true],
				[9, 22, "kbbppyyyyppbbk/.kddddddddddk/..kkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const hit = f >= 10 && f <= 26;
			if (hit) {
				put(
					5,
					6,
					beat
						? "......kkkkkkkkkk/....kkhhwwwwwwbbkk/...khwwyyhhhhhhyywwbk/..khwyyhhmmmmhhyywbk/.khwyhhkkkkkkkkkhhywbk/khhwyhk..........khywk/kbbddk............kddk"
						: "......kkkkkkkkkk/....kkhhwwwwwwbbkk/...khwwmmhhhhhhmmwwbk/..khwmmhhyyyyhhmmwbk/.khwmhhkkkkkkkkkhhmwbk/khhwmhk..........khmwk/kbbddk............kddk",
				);
				put(2, 6 - beat, ".h/yhy/.h", true);
			} else {
				part(0, 0);
			}
			const bx =
				f < 11
					? Math.min(8, f)
					: f < 22
						? 8 + Math.round(((f - 11) / 10) * 16)
						: Math.min(28, 24 + Math.floor((f - 22) / 3));
			const by =
				f < 11
					? 12 - Math.floor(f / 2)
					: Math.max(2, 7 - Math.round(4 * Math.sin(((f - 11) * Math.PI) / 27)));
			if (bx < 9 || bx > 22 || by < 10) put(bx, by, ".kk/khwk/kbbk/.kk");
			if (pulse > 2) put(14, 2, "y.h.y");
		},
		description:
			"A silver steel ball ricochets off the neon bumper cap and sets the ring flashing.",
	},
	{
		profile: {
			name: "Token",
			trait: "Arcade coin",
			accent: "#ffc947",
			shade: "#b56924",
			eyes: "#fff7b8",
			personality: "Lucky",
			actions: "hop dance proud",
			hello: "send",
			tap: "excited",
			signature: "Coin spin",
			badge: ".yy./yhyy",
			lift: hover,
		},
		head: {
			neutral: "..c..c../.cc..cc./..c..c../......../..cccc..",
			shell: "round",
			gear: [
				[
					3,
					3,
					".........kkkk/.......kkhhyy/.....kkhykyhy/....khykkyyyh/...khykkyyyyy/..khykyyyktyy/.khykyyyk/.khykyyk/khykyyk/kkykyyk/khykyyk/kkykyyk/khykyyk/kkykyyk/.ktykyyk/.ktykyyk/..ktykyk/...ktykk/....ktykkyy/.....kktykt/.......kktt/.........kk",
					true,
				],
				[13, 4, "..kk/..hh/.yhhy/hhwwhh/.yhhy/..tt"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const sweep = (f % 16) - 2;
			if (sweep >= 0 && sweep < 11) {
				const sx = 6 + sweep * 2;
				const sy = 5 + Math.floor(sweep / 2);
				if (sy < 13 && sx < 26) put(sx, sy, "hh/w.");
			}
			if (beat || pulse > 2) {
				put(13, 3, "..h../.hwh./hwwwh/.hwh./..h..");
			}
			const a = f * 0.4;
			const ox = Math.max(0, Math.min(30, Math.round(15 + 14 * Math.cos(a))));
			const oy = Math.max(2, Math.min(24, Math.round(14 + 11 * Math.sin(a))));
			if (ox < 8 || ox > 23 || oy < 12) put(ox, oy, beat ? "hy" : "yh");
			if (pulse > 1) put(1, 7 + beat, ".h/yhy/.h", true);
		},
		description:
			"A bright metallic sheen sweeps across the milled gold rim as the star crest gleams.",
	},
	{
		profile: {
			name: "Juke",
			trait: "Neon jukebox",
			accent: "#d95b43",
			shade: "#7a2a30",
			eyes: "#72f7e8",
			personality: "Groovy",
			actions: "dance love wink",
			hello: "send",
			tap: "dance",
			signature: "Track select",
			badge: "p.c./y.v.",
		},
		head: {
			neutral: "cc....cc/c.c..c.c/......../.c....c./..cccc..",
			shell: "round",
			moving: 0,
			gear: [
				[
					3,
					3,
					".........kkkk/......kkhppyy/....kkppyyykk/...kppyykkkhh/..kppyykkhaaa/.kooyykkhaaaa/.kooykkhaaaaa/kmooyk/kmmoyk/kmmuyk/kmuuyk/kmuuvk/kuuvvk/.kuvvk/.kvvdk/..kvdk/..kddk/...kkk",
					true,
				],
				[
					7,
					21,
					"k................k/kbbhhhhhhhhhhhhbbk/ksbssssssssssssbsk/.kbbhhhhhhhhhhbbk/..kkkkkkkkkkkkkk",
				],
			],
		},
		animate({ f, pulse, beat, put }) {
			const c = Math.floor(f / 4) % 3;
			put(
				3,
				3,
				c === 0
					? ".........kkkk/......kkhmmmm/....kkmmuuukk/...kmmuukkkhh/..kmmuukkhaaa/.kppuukkhaaaa/.kppukkhaaaaa/kyppuk/kyypuk/kyyovk/kyovvk/koovvk/kovvpk/.kovpk/.kvppk/..kppk/..kddk/...kkk"
					: c === 1
						? ".........kkkk/......kkhyyyy/....kkyypppk/...kyypppkkkhh/..kyyppkkhaaa/.kmmppkkhaaaa/.kmmpkkhaaaaa/kumppk/kuumpk/kuuvyk/kuvvvk/kvvvok/kvvook/.kvook/.koook/..kook/..kddk/...kkk"
						: ".........kkkk/......kkhvvvv/....kkvvmmmkk/...kvvmmkkkhh/..kvvmmkkhaaa/.kyymmkkhaaaa/.kyymkkhaaaaa/kpymmk/kppmmk/kppuok/kpuuok/kuuook/kuooyk/.kuoyk/.koyyk/..kyyk/..kddk/...kkk",
				true,
			);
			const n1 = f % 14;
			const n2 = (f + 7) % 14;
			put(0 + beat, Math.max(0, 14 - n1), ".pp/.p/pp");
			put(28 - beat, Math.max(0, 14 - n2), ".cc/.c/cc");
			put(11, 23, beat ? "y.m.p.y.m" : "m.p.y.m.p");
			if (pulse > 2) put(13, 1, "h..m..h");
		},
		description:
			"The rainbow neon arch cycles its glow while bass pulses and musical notes bounce free.",
	},
	{
		profile: {
			name: "Mecha",
			trait: "Super robot",
			accent: "#4b8cf5",
			shade: "#264494",
			eyes: "#5effb0",
			personality: "Heroic",
			actions: "proud nod inspect",
			hello: "wave",
			tap: "excited",
			signature: "Beam visor",
			badge: "y..y/.cc.",
			lift: lowHover,
		},
		head: {
			neutral: "cc....cc/ccc..ccc/......../......../..c..c..",
			shell: "square",
			gear: [
				[
					2,
					2,
					".kk/khyk/.khyyk/..khyyk/...khyyyk/....khyyyk/.....khyyyk/......khyyyk/.......khyyykk/........kttkkk",
					true,
				],
				[13, 6, ".kkkk/khhppk/kprrpk/kppppk/.kkkk"],
				[4, 12, ".kkk/khwk/kwsk/kwak/kwsk/kwak/kwdk/kssk/kddk/.kkk", true],
				[7, 22, "kwwwwwkppkwwwwwk/.kbbbbkrrkbbbbk/..kkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			if (f < 10) {
				put(14, 7, beat ? "hh/pp" : "ph/hp");
			} else if (f < 30) {
				const len = Math.min(5, Math.floor((f - 10) / 2), Math.floor((30 - f) / 2) + 1);
				for (let i = 0; i < len; i++) {
					put(Math.max(0, 4 - i), 15 - Math.floor(i / 2), beat ? "hm/ch" : "ch/hm", true);
				}
				put(10, 12, beat ? "mhhmmmmhhm" : "chhcccchhc");
				put(14, 7, "hh/hh");
			}
			if (pulse > 1) put(2, 2, ".h/yhy/.h", true);
			if (f > 12 && f < 26) put(13, 3, "h....h");
		},
		description:
			"The forehead sensor charges up and fires emerald beam flares past the golden V-fin.",
	},
	{
		profile: {
			name: "Cube",
			trait: "Puzzle cube",
			accent: "#f4f0e6",
			shade: "#8e91ab",
			eyes: "#5ee8ff",
			personality: "Clever",
			actions: "debug inspect type",
			hello: "wave",
			tap: "wink",
			signature: "Face twist",
			badge: "oy.p/cv.w",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../...cc.../........",
			shell: "square",
			moving: 0,
			gear: [
				[
					6,
					4,
					".kkkkkkkkkkkkkkkkkk/kpppkhyyykhuuukgggk/kprrkyyyykbuuukgggk/kkkkkkkkkkkkkkkkkkkk/kooookwwwwkpppkhyyk/koooakwbbwkprrkyyyk/kkkkkkkkkkkkkkkkkkkk",
				],
				[5, 11, "kkk/kok/kok/kkk/kgk/kgk/kkk/kuk/kuk/kkk/kyk/kyk/kkk"],
				[24, 11, "kkk/kpk/kpk/kkk/kyk/kyk/kkk/kwk/kwk/kkk/kok/kok/kkk"],
				[7, 22, "kuuukggggkpppkhyyk/.kkkkkkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const phase = f < 8 ? 0 : f < 16 ? 1 : f < 24 ? 2 : 3;
			const rows = [
				".kkkkkkkkkkkkkkkkkk/khyyykhuuukgggkpprk/kyyyykbuuukgggkpprk/kkkkkkkkkkkkkkkkkkkk/kwwwwkpppkhyykooook/kwbbwkprrkyyykoooak/kkkkkkkkkkkkkkkkkkkk",
				".kkkkkkkkkkkkkkkkkk/khuuukgggkpppkhyyyk/kbuuukgggkprrkyyyyk/kkkkkkkkkkkkkkkkkkkk/kpppkhyykooookwwwwk/kprrkyyykoooakwbbwk/kkkkkkkkkkkkkkkkkkkk",
				".kkkkkkkkkkkkkkkkkk/kgggkpppkhyyykhuuuk/kgggkprrkyyyykbuuuk/kkkkkkkkkkkkkkkkkkkk/khyykooookwwwwkpppk/kyyykoooakwbbwkprrk/kkkkkkkkkkkkkkkkkkkk",
				".kkkkkkkkkkkkkkkkkk/khyyykhyyykhyyykhyk/kyyyykhyyykhyyykhyk/kkkkkkkkkkkkkkkkkkkk/kwwwwkwwwwkwwwwkwwk/kwbbwkwbbwkwbbwkbbk/kkkkkkkkkkkkkkkkkkkk",
			];
			put(6, 4, rows[phase]);
			if (phase < 3) {
				put(6 + beat * 2, 1, "hch/.c.");
				put(22 - beat * 2, 1, ".c./hch");
			} else {
				put(14, 1, ".h./yhy/.h.");
				put(4, 2, "h", true);
			}
			if (pulse > 2) put(10, 22, beat ? "h...h...h" : "y...y...y");
		},
		description:
			"The colored top row twists through scrambled permutations until every face aligns.",
	},
	{
		profile: {
			name: "Card",
			trait: "Playing card",
			accent: "#fbf6eb",
			shade: "#b5afc4",
			eyes: "#ff5572",
			personality: "Charming",
			actions: "wink dance look",
			hello: "send",
			tap: "wink",
			signature: "Deck shuffle",
			badge: "wppw/w..w",
			lift: lowHover,
		},
		head: {
			neutral: "..c..c../.cc..cc./..c..c../......../.c....c.",
			shell: "square",
			gear: [
				[
					6,
					2,
					".kkkkkkkkkkkkkkkkkk/khhwwwwwwwwwwwwwwbk/khwp.pwwwwwwwkwwwbk/khwpppwwwwwwkkkwwbk/khw.pwwwwwwwkskwwbk/khwwwwwwwwwwwkwwwbk/khwwwwwwwwwwwwwwwbk/kbbbbwwwwwwwwwwbbbk/kkkkkkkkkkkkkkkkkkkk",
				],
				[4, 9, "kkk/khk/kwk/kbk/kwk/kbk/kwk/kbk/kwk/kbk/kwk/kbk/kwk/kbk/kkk", true],
				[7, 22, "kwwkwwwwwwwwwwppwk/.kbbbbbbbbbbbbbbk/..kkkkkkkkkkkkkk"],
			],
		},
		animate({ f, pulse, beat, put }) {
			const spread = Math.min(4, Math.floor(f / 3), Math.floor((39 - f) / 3));
			const ly = Math.max(2, 10 - spread * 2);
			const lx = Math.max(0, 4 - spread);
			put(lx, ly, ".kkkk/khhwk/kwpwk/kwpwk/kwwbk/.kkkk");
			put(Math.min(27, 23 + spread), ly, ".kkkk/khhwk/kwkwk/kwkwk/kwwbk/.kkkk");
			if (f > 10 && f < 28) {
				put(13, 2, beat ? ".p.k." : ".k.p.");
				put(1 + beat, 3, "h", true);
			}
			if (pulse > 2) put(14, 4, "p..k");
		},
		description:
			"Twin playing cards fan out from behind the deck and cascade back in a crisp shuffle.",
	},
];
