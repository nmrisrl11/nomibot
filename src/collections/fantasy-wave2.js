const hover = (f) => Math.round(2 * Math.sin((f * Math.PI) / 39));

export const fantasyWave2 = [
	{
		profile: {
			name: "Spore",
			trait: "Forest toadstool",
			accent: "#eb515a",
			shade: "#9c223b",
			eyes: "#ffe88c",
			personality: "Dreamy",
			actions: "nap hop sneeze",
			hello: "hide",
			tap: "shy",
			signature: "Spore puff",
			badge: "owwo/.ww.",
		},
		head: {
			neutral: "cc....cc/cc....cc/......../..c..c../...cc...",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					11,
					".....kkwwww/....khwwwww/...khwwwwww/...kwk/..kwk/..kwk/..kwk/..klk/.kklk/kgglk/kmgllk/.kggglwwlll/..kgggglggg/...kkkkkkkk",
					true,
				],
				[
					3,
					2,
					".........kkkkkkkk........./......kkkhhaawwaakkk....../....kkhhaaaahwwaaaadkk..../...khaawwaaahwwaaaaaadk.../..khhawwaaaaaaaaaawwaadk../.khaaaaaaaawwaaaawwaaaadk./.khaaaaaaaahwaaaaaaaaaddk./khwwaaaaaaaaaaaaaawwaaaddk/kwwaaaaaaaaaaaaaaaaaaaaddk/kadddddddddddddddddddddddk/.kkwlwwlwwlwwlwwlwwlwwlkk./..kkkkkkkkkkkkkkkkkkkkkk..",
				],
			],
		},
		animate({ f, beat, put, part }) {
			const pop = f < 7 ? 1 : f < 28 ? -Math.min(2, Math.floor((f - 6) / 3)) : f < 34 ? -1 : 0;
			part(0, pop);
			if (f >= 7 && f <= 35) {
				for (let i = 0; i < 3; i++) {
					const t = f - 7 - i * 4;
					if (t < 0 || t > 22) continue;
					const sx = Math.max(1, 5 - Math.floor(t / 5) + ((t + i) % 2));
					const sy = Math.max(1, 13 - Math.floor(t * 0.45) + i * 2);
					put(sx, sy, t < 8 ? ".m/mh" : t < 16 ? "y/h" : "m", true);
				}
			}
			if (f >= 9 && f <= 26) {
				put(4, 12 + beat, "m.y/y..", true);
			}
		},
		description: "The spotted cap pops upward and puffs a cloud of glowing spores from its gills.",
	},
	{
		profile: {
			name: "Lute",
			trait: "Pocket minstrel",
			accent: "#3ca67a",
			shade: "#216052",
			eyes: "#ffe175",
			personality: "Melodic",
			actions: "dance wave wink",
			hello: "wave",
			tap: "dance",
			signature: "Chord drift",
			badge: ".yy./y.yy",
		},
		head: {
			neutral: "cc...cc./cc..c..c/......../.c....c./..cccc..",
			shell: "square",
			moving: 1,
			gear: [
				[
					3,
					1,
					"..................kkk../.................khppk./................kppprk./.........kkkkkk.kprrk../......kkkhhaaaakkrrk.../.....khaaaaaaaaaaark.../....khaaaaaaaaaaaadk.../..kkhaaaaaaaaaaaaaadk../.khaaaaaaaaaaaaaaaaadk./khhddddyyyyyyyyyyydddk./.kkkkkkdddddddddddddk../.....kkkkkkkkkkkkkkkk..",
				],
				[
					22,
					9,
					".....kkk./....kytk./....ktlk./...ktk.../..ktk..../..ktk..../.kkllk.../kllkllk../klwkwllk./kllklltk./kltllttk./.kttttk../..kkkk...",
				],
				[7, 22, "kwwhywwka/.kkwwkkyk/..kkkkkkk", true],
			],
		},
		animate({ f, pulse, beat, put, part }) {
			const strum = f > 4 && f < 34 ? -beat : 0;
			part(f % 4 === 2 && f > 5 && f < 32 ? 1 : 0, strum);
			if (f > 5 && f < 31 && f % 6 < 3) {
				put(24, 18 + strum, "h.y/.h.");
			}
			for (let i = 0; i < 3; i++) {
				const t = f - 3 - i * 7;
				if (t < 0 || t > 24) continue;
				const nx = Math.max(1, Math.min(28, 17 - Math.floor(t * 0.7) + i * 4));
				const ny = Math.max(0, 6 - Math.floor(t * 0.25) + Math.round(Math.sin(t / 2.5)));
				put(nx, ny, i === 0 ? ".yy/.y./yy." : i === 1 ? ".mm/.m./mm." : ".pp/.p./pp.");
			}
			if (pulse > 2) put(23, 2 - beat, "h");
		},
		description:
			"The mini lute strums a bright chord and sends drifting music notes over the feathered cap.",
	},
	{
		profile: {
			name: "Slime",
			trait: "Dungeon jelly",
			accent: "#5ee08e",
			shade: "#278e6d",
			eyes: "#e8ff9c",
			personality: "Squishy",
			actions: "hop dance catch",
			hello: "send",
			tap: "excited",
			signature: "Jelly bounce",
			badge: ".cc./cooc",
			lift: (f) =>
				f >= 4 && f <= 35 ? Math.max(-1, Math.round(2 * Math.sin(((f - 4) * Math.PI) / 16))) : 0,
		},
		head: {
			neutral: "cc....cc/cc....cc/......../.c.cc.c./..c..c..",
			shell: "round",
			moving: 2,
			gear: [
				[
					4,
					4,
					".......kkkkkkkkkk......./.....kkhhmmmmmmmakk...../....khhwwmaaaaaaaadk..../...khwmaaaaaaaaaaaaadk../..khmaaaaaaaaaaaaaaaadk./..kmaaaaaaaaaaaaaaaaaadk/.kmaaaaaaaaaaaaaaaaaaaddk/.kmaaaaaaaaaaaaaaaaaaaddk/.kmaaaaaaaaaaaaaaaaaaaddk/kmaaaakkkkkkkkkkkkaaaaddk/kmaaak............kaaaadk/kmaaak............kaaaadk/kmaaak............kaaaadk/kmaaak............kaaaadk/kmaaak............kaaaadk/kmaaak............kaaaadk/.kmaak............kaaddk./kmaaaak..........kaaaddk./kmddaaakkkkkkkkkkaaddddk./.kddddddddddddddddddddk../..kkkkkkkkkkkkkkkkkkkk...",
				],
				[8, 9, ".h/hm"],
				[13, 7, ".....kkk./....kyhyk/hm..kyoyk/.....kkk."],
			],
		},
		animate({ f, beat, put, part }) {
			const wave = Math.sin(((f - 4) * Math.PI) / 16);
			const dy = f >= 4 && f <= 35 ? Math.max(-1, Math.min(2, -Math.round(1.5 * wave))) : 0;
			const dx = f >= 6 && f <= 32 ? Math.round(Math.sin(f / 4)) : 0;
			part(dx, dy);
			if (f >= 6 && f <= 32) {
				put(10 + beat, 6, "hhm");
				for (let i = 0; i < 2; i++) {
					const t = (f + i * 9) % 18;
					const ox = Math.max(0, 3 - Math.floor(t / 6));
					const oy = Math.min(24, Math.max(5, 14 - Math.floor(t * 0.45) + i * 6));
					put(ox, oy, t < 9 ? ".h/ma" : "m", true);
				}
			}
			if (f >= 10 && f <= 16) put(19, 6, "h");
		},
		description: "The jelly dome bounces and squishes while a trapped gold coin sloshes inside.",
	},
	{
		profile: {
			name: "Dice",
			trait: "Tabletop d20",
			accent: "#4e6ef2",
			shade: "#27388e",
			eyes: "#ffd966",
			personality: "Lucky",
			actions: "hop proud wink",
			hello: "wave",
			tap: "excited",
			signature: "Nat twenty",
			badge: ".oo./oyyo",
		},
		head: {
			neutral: "ccc..ccc/.cc..cc./......../..c..c../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[
					6,
					3,
					"........kkkk......../......kkhuuukk....../.....khuuukaadk...../....khuuukaaaddk..../...khuuukayyaaddk.../...khukaaaayaaadk.../..khukaadaaaadddk.../..kukaaddddddddddk../.kddddddddddddddddk./kkkkkkkkkkkkkkkkkkkk",
				],
				[
					4,
					11,
					"...kkk/..khuuk/.khuuak/.khuak/khuyak/khaadk/kaaddk/kadddk/.kdddk/.kddk/..kdk/..kddaaaa/...kdddddd/....kkkkkk",
					true,
				],
			],
		},
		animate({ f, beat, put, part }) {
			if (f < 10) {
				part(0, -1 - (f % 2));
				put(12 + (f % 4), 6 + (f % 3), beat ? "yy/.y" : ".y/yy");
				put(2, 9 + (f % 3), "u/h", true);
			} else if (f < 30) {
				part(0, 0);
				put(11, 2, "kkkkkkkkk/khhhkhhhk/kkkykykyk/kyyykykyk/kykkkykyk/kyyykyyyk/kkkkkkkkk");
				const spread = Math.min(4, Math.floor((f - 10) / 3));
				put(Math.max(1, 5 - spread), Math.max(1, 5 - beat), ".y./yhy/.y.", true);
				put(Math.max(0, 3 - Math.floor(spread / 2)), 14 + beat, "y/h", true);
			} else {
				part(0, 0);
				put(7 + beat, 3, "h", true);
			}
		},
		description: "The faceted crown tumbles through brass pips, then lands on a glowing golden 20.",
	},
	{
		profile: {
			name: "Anvil",
			trait: "Forge smith",
			accent: "#6e728c",
			shade: "#3b3d54",
			eyes: "#ff9d3b",
			personality: "Sturdy",
			actions: "proud nod type",
			hello: "wave",
			tap: "wave",
			signature: "Spark strike",
			badge: "oooo/.cc.",
		},
		head: {
			neutral: "cc....cc/ccc..ccc/......../..cccc../........",
			shell: "square",
			moving: 2,
			gear: [
				[
					2,
					5,
					"......kkkkkkkkkkkkkkkkkk../..kkkkhhhhhhhhhhhhhhbbbbk./khhhbbbaaaaaaaaaaaaaaabbbk/kaaaaaaaaaaaaaaaaaaaaaaddk/.kkkkddaaaaaaaaaaaaaadddk./....kddddaaaaaaaaaaadddk../.....kddddddddddddddddk.../.....kkkkkkkkkkkkkkkkkk...",
				],
				[5, 13, "kkk/kbk/kak/kak/ksk/ksk/ksk/ksk/kdk/kddkroyroy/..kddoroyr/...kkkkkkk", true],
				[21, 1, "..kkkkk../.khbbbsk./.ksssssk./..kkttk../....ktlk./.....ktlk/......ktk/.......kk"],
			],
		},
		animate({ f, beat, put, part }) {
			const strike1 = f >= 9 && f <= 16;
			const strike2 = f >= 24 && f <= 33;
			if (f < 9) {
				part(1, -1);
			} else if (strike1 || (f >= 24 && f <= 29)) {
				put(12, 1, ".kkkk..../khbbsk.../ksssskkkk/ksssskllk/.kkkktttt");
			} else if (f >= 18 && f < 24) {
				part(1, -1);
			} else {
				part(0, 0);
			}
			const age = strike1 ? f - 9 : strike2 ? f - 24 : -1;
			if (age >= 0) {
				if (age < 4) put(11, 3, ".h./hyh/.y.");
				for (let i = 0; i < 4; i++) {
					const sx = Math.max(0, 11 - age * 2 - i * 2);
					const sy = Math.max(0, 5 - Math.floor(age * 0.6) + (i % 2) * 3 - (i === 2 ? 2 : 0));
					put(sx, sy, age < 3 ? "hy" : i % 2 ? "y" : "o");
					const rx = Math.min(29, 17 + age * 2 + i * 2);
					put(rx, Math.max(0, sy + 1), age < 3 ? "yh" : "o");
				}
				put(10, 22, beat ? "yoyryo" : "oyyoyr", true);
			}
		},
		description:
			"The mini hammer strikes the anvil brow twice and scatters showers of glowing forge sparks.",
	},
	{
		profile: {
			name: "Golem",
			trait: "Mossy monolith",
			accent: "#8c92a4",
			shade: "#52566b",
			eyes: "#5bf0d8",
			personality: "Steadfast",
			actions: "nod inspect sit",
			hello: "hide",
			tap: "shy",
			signature: "Rune stomp",
			badge: ".cc./occo",
			lift: (f) =>
				f >= 4 && f <= 9
					? 1
					: f >= 10 && f <= 14
						? -1
						: f >= 20 && f <= 24
							? 1
							: f >= 25 && f <= 29
								? -1
								: 0,
		},
		head: {
			neutral: "cc....cc/ccc..ccc/......../......../..cccc..",
			shell: "square",
			moving: 2,
			gear: [
				[
					5,
					3,
					"..kkkkkkkkkkkkkkk...../.khhbbbbbaaaaaaddkkk../khbbbaaaasaaaaaaaaddk./kbaaasaaammsaaaaaadddk/kbaaaasammmsaaaasadddk/kbaaaaaasmmsaaasaaaddk/kaaaaaaaaasaaaaaaaaddk/kddaaaaakdddaaaaaadddk/kddddddddddddddddddddk/.kkkkkkkkkkkkkkkkkkkk.",
				],
				[
					5,
					13,
					"kkk./khak/kaak/kask/kddk/kaak/kddk/kddk/.kdk/..kddaaaaa/...kdddddd/....kkkkkk",
					true,
				],
				[
					5,
					3,
					"..kkkkkk............../.kkmmgggkk.......kk.../.kmmggggggk.....kggk../kmggk.kggk......kmgk../kggk..kk........kggk../kmgk.............kdk../kggk.............kk.../kdk.................../.kk...................",
				],
			],
		},
		animate({ f, beat, put, part }) {
			const stomp1 = f >= 10 && f <= 18;
			const stomp2 = f >= 25 && f <= 34;
			const impact = (f >= 10 && f <= 13) || (f >= 25 && f <= 28);
			part(0, impact ? 1 : 0);
			if ((f >= 5 && f < 10) || (f >= 21 && f < 25)) {
				put(14, 6, ".mm./mhhm/.mm.");
			}
			if (stomp1 || stomp2) {
				const age = stomp1 ? f - 10 : f - 25;
				put(13, 5, "..mm../.mhhm./mhhhhm/.mhhm./..mm..");
				put(9, 6 + (age % 2), "m..c/..m.", true);
				const wave = Math.min(4, Math.floor(age / 2));
				put(Math.max(0, 4 - wave), 19 + (age % 3), ".m/mh/.m", true);
				put(Math.max(0, 5 - wave), 24 - Math.min(3, age), beat ? "b." : ".s", true);
			}
		},
		description:
			"The brow rune blazes teal as a heavy stomp sends glowing cracks and shockwaves through the stone.",
	},
	{
		profile: {
			name: "Sands",
			trait: "Arcane hourglass",
			accent: "#d8a148",
			shade: "#8b562e",
			eyes: "#80f0ff",
			personality: "Timeless",
			actions: "inspect look nod",
			hello: "send",
			tap: "wink",
			signature: "Time flip",
			badge: "oyyo/.yy.",
		},
		head: {
			neutral: "ccc..ccc/.c....c./ccc..ccc/......../...cc...",
			shell: "square",
			moving: 0,
			gear: [
				[
					8,
					1,
					".kkkkkkkkkkkkkk./khhyyyyyyyaaaadk/kadddddddddddddk/.kakhuuyyyydkak./.kak.kuuyyd.kak./.kak..kuyk..kak./.kak..kuyk..kak./.kak.kuyyyk.kak./.kakkuuyyyyykak./.kddddddddddddk./khhyyyyyyyaaaadk/.kkkkkkkkkkkkkk.",
				],
				[
					5,
					12,
					"..kk/.khak/.kdk/kcyk/khak/.kdk/.kdk/.kdk/.kdk/..kddaaaaa/...kdddddd/....kkkykk/.......kk.",
					true,
				],
			],
		},
		animate({ f, beat, put, part }) {
			if (f < 7) {
				part(0, -1);
				put(5, 5 + beat, "c/h", true);
			} else if (f < 10) {
				put(
					9,
					2,
					"....kkkkkk..../...khyyyadk.../..kakhuuykk../.kakuuyyyak../.kdk.kuykdk../..kdkuyykdk../...khyyyadk../....kkkkkk...",
				);
				put(5, 4, ".c/ch", true);
			} else if (f < 14) {
				put(
					9,
					3,
					".kkkkkkkkkkkk./khykhuuuukydk./kaykuyyyykadk./kdykkuuyykddk./kaykuyyyykadk./khykhuuuukydk./.kkkkkkkkkkkk.",
				);
				put(5, 3 + beat, ".cc/ch.", true);
				put(13 + beat, 1, "c.h.y");
				put(13, 10, beat ? "cm..mc" : ".cmmc.");
			} else if (f < 17) {
				put(
					9,
					2,
					"....kkkkkk..../...khyyyadk.../..kdkuyykdk../.kdk.kuykdk../.kakuuyyyak../..kakhuuykk../...khyyyadk../....kkkkkk...",
				);
				put(5, 6, "ch/.c", true);
			} else if (f < 36) {
				const fill = Math.min(3, Math.floor((f - 17) / 5));
				const topRow = fill < 2 ? "yyyy" : fill < 3 ? ".yy." : "....";
				const midRow = fill < 3 ? "yy" : "..";
				const botRow = fill === 0 ? "...." : fill === 1 ? ".yy." : "yyyy";
				put(
					8,
					1,
					`.kkkkkkkkkkkkkk./khhyyyyyyyaaaadk/kadddddddddddddk/.kakhu${topRow}ukak./.kak.ku${midRow}u.kak./.kak..k${beat ? "yh" : "hy"}k..kak./.kak..k${beat ? "hy" : "yh"}k..kak./.kak.ku${fill > 1 ? "yy" : "uu"}u.kak./.kakku${botRow}ukak./.kddddddddddddk./khhyyyyyyyaaaadk/.kkkkkkkkkkkkkk.`,
				);
				put(5 + (f % 3), 4 + beat, "c", true);
			} else {
				part(0, 0);
			}
		},
		description:
			"The brass hourglass flips in an arcane cyan halo as golden sand pours anew between its bulbs.",
	},
	{
		profile: {
			name: "Moth",
			trait: "Fae moth",
			accent: "#9c59b8",
			shade: "#562a78",
			eyes: "#ffe47a",
			personality: "Luminous",
			actions: "dance love stretch",
			hello: "send",
			tap: "love",
			signature: "Wing shimmer",
			badge: "yooy/o..o",
			lift: hover,
		},
		head: {
			neutral: "c......c/cc....cc/cc....cc/......../..cccc..",
			shell: "round",
			moving: 1,
			gear: [
				[
					5,
					2,
					"..kk....../.khyk...../khyllk..../.kkyllk.../...kyllk../....kllk../.....klk../......kk../......kwwk/.....khwww/....kwwwww",
					true,
				],
				[
					1,
					11,
					".kkkkk.../khvvvak../kvvyyvak./kvvhhvak./kavaaaadk/.kdaaaadk/..kddddk./.kaaaaadk/.kdaayadk/..kdayadk/..kddddk./...kkkk..",
					true,
				],
				[9, 22, "khwwwww/.kwwlww/..kkkkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			if (beat === 0) {
				part(0, -1);
				put(3, 12, "hm/hy", true);
			} else {
				put(
					2,
					12,
					".kkkkk../khvvvak./kvyhhyk./kavaaadk/.kdaaadk/..kdddk./.kaaaadk/..kdyadk/..kdddk./...kkk..",
					true,
				);
				put(4, 14, "mh", true);
			}
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 7) % 21;
				const dx = Math.max(0, 4 - Math.floor(t / 6));
				const dy = Math.min(25, 8 + Math.floor(t * 0.75));
				put(dx, dy, i === 0 ? "y" : i === 1 ? "v" : "h", true);
			}
			put(6, 3 + beat, "h", true);
		},
		description:
			"The stained-glass wings beat in a soft hover and scatter luminous gold and violet dust.",
	},
];
