export const version = "0.1.0";

export const bots = [
	{
		profile: {
			name: "Drizzle",
			trait: "Umbrella keeper",
			personality: "Considerate",
			accent: "#659bff",
			shade: "#384f95",
			eyes: "#95f4ff",
			actions: "look shy wave",
			hello: "wave",
			tap: "wink",
			signature: "Puddle rings",
			badge: ".cc./c..c",
		},
		head: {
			neutral: ".cc..cc/cc....cc//..c..c/...cc",
			shell: "round",
			gear: [
				[
					5,
					3,
					"..........kk/.......kkkyy/....kkkyyyhh/...kyyyyhhyy/..kyyyrppppp/.kyyyrpppppp/kyyyrppppppp/kkkkkkkkkkkk/.kk....kk",
					true,
				],
				[6, 21, "kyyyyk/.kdddk/..kkkk", true],
			],
		},
		animate({ f, pulse, put }) {
			for (let i = 0; i < 3; i++) {
				const t = (f + i * 5) % 15;
				const x = 2 + i * 3;
				if (t < 11) put(x, 5 + t * 2, "c/h", true);
				else put(x - 2, 27, t < 13 ? ".ccc" : "c...c", true);
			}
			put(12, 2 - Math.min(2, pulse), ".c/hh", true);
		},
	},
	{
		profile: {
			name: "Squall",
			trait: "Wind vane",
			personality: "Restless",
			accent: "#60d3b1",
			shade: "#33747d",
			eyes: "#fff2a2",
			actions: "shake hop walk",
			hello: "send",
			tap: "excited",
			signature: "Gale reversal",
			badge: "y..y/.yy.",
		},
		head: {
			neutral: "c......c/.cc..cc//...cc/..c..c",
			moving: 0,
			gear: [
				[
					4,
					3,
					"..................k/kkk...............kyk/.kykkkkkkkkkkkkkkkyyyk/..kyyyyyyyyyyyyyyyyyyyk/.kykkkkkkkkkkkkkkkyyyk/kkk...............kyk/..................k",
				],
				[14, 6, "khdk/khdk/kadk/kadk/kddk/kkkk"],
				[3, 15, "kkk/khaak/.kddk/..kkk", true],
			],
		},
		animate({ f, beat, put, part }) {
			const turn = f >= 10 && f < 30;
			const x = f % 10;
			put(turn ? 25 - 2 * x : 2 * x, 12 + beat, "wwww..w");
			put(turn ? 2 * x : 17 - x, 26, ".mmm/m...m/..mm");
			if (turn)
				put(
					4,
					3,
					"....k................../..kyk...............kkk/.kyyykkkkkkkkkkkkkkkyk./kyyyyyyyyyyyyyyyyyyyk../.kyyykkkkkkkkkkkkkkkyk./..kyk...............kkk/....k..................",
				);
			else part(0, 0);
		},
	},
];
export const collections = { weather: bots };

export const fixture = { slug: "weather", version, collections };
