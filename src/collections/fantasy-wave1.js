export const fantasyWave1 = [
	{
		profile: {
			name: "Crown",
			trait: "Clockwork monarch",
			accent: "#ffc65c",
			shade: "#be6644",
			eyes: "#ff93be",
			personality: "Dignified",
			actions: "proud wave nod",
			hello: "wave",
			tap: "wink",
			signature: "Jewel salute",
			badge: "yppy/kyyk",
		},
		head: {
			neutral: "ccc..ccc/.c....c./.c....c./......../..cccc..",
			shell: "square",
			moving: 0,
			gear: [
				[
					6,
					3,
					".........kk/k.......kppk.......k/kyk.....kyyk.....kyk/khykk..kyyyyk..kkyyk/khyyykkyaaaaykkyyydk/.khyyyyyyyyyyyyyydk/.kyyyypyyppyypyyydk/.kdddddddddddddddk/.kkkkkkkkkkkkkkkkkk",
				],
				[5, 14, ".kkk/kyyk/kppk/kyyk/.kk/.k/.k/kpk/.k", true],
				[9, 22, "kyyykyyykyyyyk/.kddkppkdddk/..kkkkkkkkk"],
			],
		},
		animate({ f, pulse, put, part }) {
			const rise = Math.floor(pulse / 2);
			part(0, -rise);
			put(8 + 6 * Math.floor(f / 13), 5 - rise, ".y./yhy/.y.");
		},
		description: "The three jewels flash in order as the crown rises one notch.",
	},
	{
		profile: {
			name: "Folio",
			trait: "Spellbook keeper",
			accent: "#d48062",
			shade: "#8c3d58",
			eyes: "#ffd984",
			personality: "Patient",
			actions: "type inspect nod",
			hello: "hide",
			tap: "wink",
			signature: "Page turn",
			badge: "ywky/yyky",
		},
		head: {
			neutral: "ccc..ccc/c......c/cc....cc/......../...cc...",
			shell: "square",
			moving: 1,
			gear: [
				[
					3,
					5,
					".kkkk/khwwkkk/kwbbwwkkk/khwwbbwwkkk/kwbbwwbbwwkkk/kwwwwwwwwwwbk/kkkkkkkkkkkkk",
					true,
				],
				[
					3,
					11,
					"kkkky/khadk/kyyyk/kaddk/kaddk/kaddk/kaddk/kaddk/kaddk/kyyyk/kaadk/kdddk/kkkkk",
					true,
				],
				[21, 20, "kpppk/kprrk/kprrk/kprrk/kpkrk/kk.kk"],
			],
		},
		animate({ pulse, beat, put, part }) {
			part(-Math.min(3, pulse), 0);
			put(20 - pulse * 3, 21, "..y./.yyy/yyyy/.yyy/..y.");
			put(14 - pulse, 6, beat ? "hw/hw/hw/hw" : "wh/wh/wh/wh");
		},
		description: "The covers open and a glowing bookmark points toward the credit.",
	},
	{
		profile: {
			name: "Hex",
			trait: "Spell terminal",
			accent: "#b797ff",
			shade: "#7350ac",
			eyes: "#70ffe3",
			personality: "Theatrical",
			actions: "dance type wave",
			hello: "send",
			tap: "dance",
			signature: "Arc split",
			badge: ".cc./c..c",
		},
		head: {
			neutral: ".c....c./ccc..ccc/.c....c./......../...cc...",
			shell: "square",
			gear: [
				[
					5,
					3,
					"............kkkkkk/..........kkhaaaadk/.........khaaddkkk/........khaaadk/.......khaaaaadk/......khaaaaaaadk/.....khaaaaayaaadk/....kdddddyyydddddk/...kyyyyyyyyyyyyyyyk/.kkhaaaaaaaaaaaaaaddkk/khaaaaaaaaaaaaaaaaaaddk/kkkkkkkkkkkkkkkkkkkkkkk",
				],
				[
					25,
					12,
					"..k../.kck./kchck/.kck./kkykk/.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kkk.",
				],
				[22, 26, ".kkkk/kwwbbk/.kkkk"],
			],
		},
		animate({ f, beat, put }) {
			if (f < 11) put(26, 25 - f, ".c./chc/.c.");
			else
				for (let i = 0; i < 3; i++)
					put(
						26 - i * Math.min(6, 3 + Math.floor((f - 11) / 3)),
						Math.max(1, 10 - Math.floor((f - 11) / 2)) + i,
						beat ? ".c./c.c/.c." : ".y./yhy/.y.",
					);
		},
		description: "A spark climbs the staff, then splits into three blinking diamonds.",
	},
	{
		profile: {
			name: "Prism",
			trait: "Crystal oracle",
			accent: "#ed92ec",
			shade: "#854ab4",
			eyes: "#95f5ff",
			personality: "Enigmatic",
			actions: "look inspect stretch",
			hello: "send",
			tap: "love",
			signature: "Light split",
			badge: "kcck/krrk",
		},
		head: {
			neutral: "..c..c../.c....c./c......c/......../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[12, 1, "...kk/..khck/.khccdk/khcccddk/.kacddk/..kadk/...kk"],
				[2, 8, ".k/kck/khak/khaak/khaadk/.kaaddk/.khaadk/..kaadk/..kaddk/..kddk/...kk", true],
				[5, 17, "kkkk/khak/kadk/kddk/.kdk/..kk", true],
				[12, 10, "kkkyykkk/.kyccyk/..kyyk/...kk"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			if (beat) put(14, 1, ".kk./.ck./khck/khck/kcdk/.dk./.kk.");
			else part(0, 0);
			for (let i = 1; i <= pulse * 2; i++) {
				put(15 - i, 6 + Math.floor(i / 2), "c", true);
				put(15, 6 + i, "yy");
			}
			put(14 + (f % 3), 3, "h");
		},
		description: "A floating crystal turns and splits the visor light into three rays.",
	},
	{
		profile: {
			name: "Rune",
			trait: "Visor knight",
			accent: "#98b6eb",
			shade: "#5266aa",
			eyes: "#ffe074",
			personality: "Protective",
			actions: "proud nod inspect",
			hello: "wave",
			tap: "wave",
			signature: "Rune seal",
			badge: ".yy./y..y",
		},
		head: {
			neutral: "c......c/ccc..ccc/.c....c./......../...cc...",
			shell: "square",
			gear: [
				[14, 3, "..kkkkkk/.kppppprk/kprrkkkrk/krrk...kk/kyyk/kkkk"],
				[7, 8, "......kkkkkk....../...kkkhhaaaakkk.../.kkhhaaaaaaaaaddkk/khhaaaaayyaaaaaaddk"],
				[6, 12, "kkkkkkkkkkkkkkkkkkkk/khhaaaaadyydaaaaaadk/kkkkkkkkkkkkkkkkkkkk"],
				[5, 15, ".kkk/kyak/kddk/.kak/.kak/.kkk"],
				[23, 15, "kkk./kayk/kddk/kak./kak./kkk."],
				[10, 22, "kaakakakakkd/.kddddddddk./..kkkkkkkk.."],
			],
		},
		animate({ pulse, beat, put }) {
			const depth = Math.min(6, pulse * 2);
			for (let i = 0; i < depth; i++) put(10, 16 + i, i % 2 ? "dddddddddddd" : "aaaaaaaaaaaa");
			if (depth === 6)
				put(
					13,
					16,
					beat ? "..hh../.h..h./h.hh.h/.h..h./..hh.." : "..yy../.y..y./y.yy.y/.y..y./..yy..",
				);
		},
		description: "The faceplate clicks shut and a golden rune lights up along the seam.",
	},
	{
		profile: {
			name: "Veil",
			trait: "Haunted terminal",
			accent: "#85e4dc",
			shade: "#38748a",
			eyes: "#c7ff9c",
			personality: "Bashful",
			actions: "look shy nap",
			hello: "hide",
			tap: "shy",
			signature: "Ghost signal",
			badge: "c..c/kcck",
		},
		head: {
			neutral: "cc....cc/c......c/......../...cc.../..c..c..",
			shell: "square",
			gear: [
				[
					6,
					5,
					".......kkkkkk/.....kkhaaaadkk/...kkhaaaaaaaadkk/..khaaaaaaadaaaadk/.khaaaaadddddaaadk/khhaaddkkkkkkddaadk/kaaddkk......kkdddk/kadkk..........kkdk",
				],
				[
					4,
					11,
					".kkkk/khaad/kadkk/kadk/kadk/kadk/kadk/kadk/kadk/kaadk/kaaadk/kadaadk/kdkkadk/kk..kdk/....kk",
					true,
				],
				[10, 22, "kaadkkddkkad/.kddkaadkdk/..kkkddkkk/.....kk"],
			],
		},
		animate({ f, beat, put }) {
			put(10, 16 + (f % 5), beat ? "s.s..bs..s.s" : "..bss..bss..");
			if (f > 7 && f < 33) put(12 + beat, 12, "cc...cc/cc...cc");
		},
		description: "A second pair of eyes peeks through the static under the hood.",
	},
	{
		profile: {
			name: "Ember",
			trait: "Baby dragon",
			accent: "#ff7958",
			shade: "#a93749",
			eyes: "#ffda65",
			personality: "Feisty",
			actions: "hop sneeze proud",
			hello: "wave",
			tap: "excited",
			signature: "Dragon breath",
			badge: ".yy./y..y",
		},
		head: {
			neutral: "c......c/.cc..cc./.c....c./......../..c..c..",
			shell: "square",
			moving: 2,
			gear: [
				[5, 3, ".kk/.kwk/.kwyk/..klyk/..kylkk/..kyaadk/.khaaadk/.kaaaddk/..kdddk", true],
				[13, 6, "..kk/.kppk/kpaark/kadddk/.kddk"],
				[1, 14, ".kk/...kkk/.kdaadk/kahaaadk/kaardddk/kardrddk/kdkdkddk/kk.k.kdk/.....kk", true],
				[10, 21, ".kkwkk/kadwdd/kaaaaa/.kdddd", true],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			part(0, -pulse + beat);
			if (f < 8) put(13, 20, ".ppp.");
			else if (f < 29) {
				const reach = Math.min(12, f - 6, 30 - f);
				for (let i = 0; i < reach; i++)
					put(
						15 - i,
						20 - Math.floor(i / 5) + ((i + f) % 3 === 0 ? 1 : 0),
						i < reach - 2 ? "o/y/h/o" : "p/o",
					);
				put(15 - reach, 16 + beat, ".y/yo");
			} else put(4 + beat, 16 - (f - 29), ".b/b./.s");
		},
		description: "Wings flare as a little jet of fire dwindles to smoke.",
	},
	{
		profile: {
			name: "Brew",
			trait: "Potion bottle",
			accent: "#79ead2",
			shade: "#397c91",
			eyes: "#be99ff",
			personality: "Experimental",
			actions: "inspect debug hop",
			hello: "send",
			tap: "wink",
			signature: "Potion overflow",
			badge: ".cc./.cc.",
		},
		head: {
			neutral: ".c...cc./c.c..cc./.c....../......../...cc...",
			shell: "round",
			moving: 0,
			gear: [
				[12, 2, ".kkkkkk/kllltltk/kttllttk/.kttttk./kkkkkkkk/khaaaadk/kkkkkkkk/.kh..dk./.kh..dk."],
				[9, 11, ".khhaaa/khaaadd/kaadddd", true],
				[7, 15, "khk/kak/kak/kdk/kdk/kdk/.kak/..kvvvv/...kdvv/....kkk", true],
				[10, 21, "..v..h...v/.vvv.vvvvvv/..vvvvvvvd"],
				[23, 5, ".cc/c..c/.cc/..../...v"],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			if (f < 9 || f > 31) part(beat, 0);
			else {
				put(12, 6, "kkkkkkkk/khaaaadk/kkkkkkkk/.kh..dk./.kh..dk.");
				put(
					12 + Math.round(7 * Math.sin(((f - 9) * Math.PI) / 22)),
					2 - Math.round(pulse / 2),
					".kkkkkk/kllltltk/kttllttk/.kttttk",
				);
				for (let i = 0; i < 3; i++) {
					const t = (f + 5 * i) % 14;
					put(14 - t, 6 + Math.round((t * (t - 7)) / 8), t < 7 ? ".c/chc/.c" : ".v/v.v/.v", true);
				}
			}
			put(9 + beat, 20 - ((f >> 1) % 8), ".c/cc");
		},
		description: "The cork pops free and a fountain of violet bubbles spills over the rim.",
	},
	{
		profile: {
			name: "Wick",
			trait: "Enchanted candle",
			accent: "#ffe6af",
			shade: "#d38a50",
			eyes: "#ffb942",
			personality: "Gentle",
			actions: "nap love yawn",
			hello: "send",
			tap: "shy",
			signature: "Flame dance",
			badge: "..y./.yy.",
		},
		head: {
			neutral: "......../ccc..ccc/.c....c./......../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[12, 1, "....kk/...kpk/..kook/.kooyok/.koyyyk/koyhhyok/koyhhyyk/.koyyok/..kkkk/...kk"],
				[
					7,
					10,
					"..kkkkkkkkkkkkkk/.khhhhhhhhhhhhhhk/khwwwwwwwwwwwwwwdk/khwwwwddwwdwwdwwdk/.kdwwdk.kdkwwdkdk/..kwwk....kwwk/...kk.....kwwk/...........kk",
				],
				[4, 22, "kk/kydkk/kyyyddkkk/.kddyyyyy/..kkkkkkk", true],
			],
		},
		animate({ f, beat, put }) {
			const lean = Math.round(3 * Math.sin(f / 4));
			put(15, 9, "kk/kk");
			if (f > 21 && f < 29) put(15, 7 - beat, ".y/oh/oo");
			else {
				for (let i = 0; i < 8; i++)
					put(
						13 + Math.round((lean * i) / 7),
						8 - i,
						i < 2 ? ".koook" : i < 5 ? "koyhyok" : i < 7 ? ".koyok" : "..kok",
					);
				put(8 + lean, 7 - (f % 6), "y", true);
			}
		},
		description: "The flame bows from side to side, shrinks to a spark and rekindles.",
	},
	{
		profile: {
			name: "Mimic",
			trait: "Treasure chest",
			accent: "#cb674e",
			shade: "#7d3645",
			eyes: "#ffe568",
			personality: "Sneaky",
			actions: "look wink catch",
			hello: "hide",
			tap: "wink",
			signature: "Treasure chomp",
			badge: "yyyy/.yy.",
		},
		head: {
			neutral: "cc....cc/.cc..cc./......../..c..c../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[
					6,
					5,
					"...kkkkkkk/..kyyhhyyy/.kyyyaaaat/khykaaaaat/kyykrttttr/kyykaaaaat/kyykaaaaat/kkkkkkkkkk/kyyyyyyyyy/kddkkkkkkk",
					true,
				],
				[
					6,
					14,
					"kyyk/kydk/kyyk/kydk/kyyk/kydk/kyyk/kkkkkkkkkk/kyyyyyyyyy/kddddddddd/.kkkkkkkkk",
					true,
				],
				[10, 14, "kwwk/.wk", true],
				[10, 19, ".wk/kwwk", true],
				[13, 20, ".kkkk/kyhyyk/kykkyk/kykkyk/.kkkk"],
			],
		},
		animate({ f, put, part }) {
			const gap = Math.round(4 * Math.abs(Math.sin((f * Math.PI) / 19.5)));
			put(8, 10, "kkkkkkkk/kkkkkkkk/kkkkkkkk/kkkkkkkk", true);
			part(0, -gap);
			put(10, 14 - gap, "kwwk/.wk", true);
			if (gap > 0) put(14, 18 - gap, ".yy/yhy/.yy");
			if (gap < 2 && f > 12 && f < 27) put(9, 15, "wwkwwkw/.w..w.w/kkkkkkk/wwkwwkw", true);
		},
		description: "The lid springs open, snaps shut on a coin and opens for a second bite.",
	},
	{
		profile: {
			name: "Briar",
			trait: "Woodland guardian",
			accent: "#89ce77",
			shade: "#387059",
			eyes: "#c9f890",
			personality: "Nurturing",
			actions: "love inspect stretch",
			hello: "send",
			tap: "love",
			signature: "Wild bloom",
			badge: "oo.y/.oo.",
		},
		head: {
			neutral: ".c....c./ccc..ccc/.c....c./......../..cccc..",
			shell: "square",
			moving: 3,
			gear: [
				[
					3,
					2,
					"..kk/..klk..kk/k.klk..klk/ktkltkkltk/klttttllk/.kkktttk/....ktlk/....ktltk/.....kttk/......kk",
					true,
				],
				[2, 12, "kkkkk/khgggkk/.kagggk/..kkkdk/.....kk", true],
				[11, 8, "...kk/..kag/.khgg/kgggg/.kkdd", true],
				[6, 8, ".pp./phyp/pyp./.p.", true],
				[14, 11, ".yy/kyyk/.kk"],
			],
		},
		animate({ f, pulse, put, part }) {
			part(0, 0);
			for (let i = 0; i < 3; i++) {
				const t = f - i * 5;
				if (t > 0 && t < 28)
					put(2 + i * 4, 3 - i, t < 5 || t > 24 ? ".p/pg" : ".pp./phyp/pypp/.pg.", true);
				if (t > 15) put(2 + i + Math.round(2 * Math.sin(t / 3)), t - 10, ".p/p", true);
			}
			put(10, 13 - pulse, "gg/g.", true);
		},
		description: "Buds open along both antlers and scatter petals around the leaves.",
	},
	{
		profile: {
			name: "Quill",
			trait: "Feathered wizard",
			accent: "#8980ed",
			shade: "#534698",
			eyes: "#8cecff",
			personality: "Wise",
			actions: "type nod inspect",
			hello: "wave",
			tap: "wave",
			signature: "Spell scribble",
			badge: ".y../y.yy",
		},
		head: {
			neutral: "ccc..ccc/c......c/......../...cc.../..cccc..",
			shell: "square",
			moving: 1,
			gear: [
				[
					4,
					3,
					"....kkkkkkkkkk/...khaaaaaaaadkk/..kaddddaaayaaadk/..kdkkkdaayhyaadk/..kk..kdaaayaaaadk/......kdaaaaaaaadk/.....kdddddddddddk/....kyyyyyyyyyyyyyk/..kkdddddddddddddddkk/.khaaaaaaaaaaaaaaaaadk/kdddddddddddddddddddddk/.kkkkkkkkkkkkkkkkkkkkk",
				],
				[19, 1, "......kk/....kkhwk/...khwwbk/..khwwbk/..kwwkk/.kwwbk/.kwbk/kbk/kk"],
				[9, 20, "kwwk/kwwbk/.kwwbk/.kbwww/..kkbb/....kk", true],
			],
		},
		animate({ f, put, part }) {
			const path = [
				[0, 0],
				[2, 0],
				[3, 2],
				[3, 4],
				[1, 5],
				[-2, 5],
				[-4, 3],
				[-4, 0],
				[-3, -2],
				[0, -3],
				[3, -3],
				[6, -1],
			];
			const end = Math.min(path.length - 1, Math.floor(f / 2));
			if (f < 30) {
				for (let i = Math.max(0, end - 7); i <= end; i++) {
					const [x, y] = path[i];
					put(10 + x, 5 + y, "cc/.h");
				}
				const [x, y] = path[end];
				put(10 + x, 1 + y, "...kwk/..kwwk/.kwwk/kbk/k");
			} else part(0, 0);
			if (f > 22 && f < 35) put(14, 3, ".y./yhy/.y.");
		},
		description: "A floating feather traces a glowing spiral above the brim.",
	},
];
