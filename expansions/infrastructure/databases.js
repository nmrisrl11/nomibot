import { character } from "../shared/character.js";
export const databases = [
	character({
		name: "Tusk",
		trait: "PostgreSQL",
		personality: "Reliable",
		signature: "Snapshot read",
		colors: "6287db 334375 73f7ed",
		face: 0,
		actions: "inspect type walk",
		tap: "wave",
		badge: "v..v/ovvo",
		design: "Blue elephant ears and stacked pages",
		motion: "Lifts one snapshot with its trunk as a new page arrives",
		gear: [
			[4, 3, "..kkkkk/.kuuuuuk/kuaaaauuk/kuaaaauuk/kuaaaauuk/.kuaaauk/..kuudk/...kkk", true],
			[12, 6, ".kkkk/kaaaak/kauuak/kauuak/kauuak/.kkkk"],
			[4, 10, "..kk/.kuuk/kuuwk/.kkwk/.kwk/..k", true],
		],
		animate({ f, pulse, put }) {
			put(14, 9 - pulse, "uu/uu/uu/uu/uu");
			put(12, 7 - pulse, "www/ubb/wwww");
			put(21, 1 + Math.floor(f / 5), "yyyy/tttt");
		},
	}),
	character({
		name: "Porpo",
		trait: "MySQL",
		personality: "Sociable",
		signature: "Table join",
		colors: "38a9e1 1d588e fff78a",
		face: 9,
		actions: "wave catch love",
		tap: "love",
		badge: ".vv./vvvo",
		design: "Blue dorsal fin and two table grids",
		motion: "Pairs rows sharing a gold key",
		gear: [
			[10, 0, ".....kkkkk/....kuuuuuk/...kuuaakk/..kuuaak/.kuuaak/kuuuuuk/.kkkkk"],
			[2, 5, ".kkkkk/kububbk/kwwbwwk/kuubuuk/kwwbwwk/kuubuuk/.kkkkk", true],
			[4, 9, ".kkk/kuuuk/.kuuwk/..kuk/...k", true],
		],
		animate({ f, pulse, put }) {
			put(5 + pulse * 2, 7, "yyyy/yhyy", true);
			if (f > 18) put(12, 10, "mmmmmmmm");
		},
	}),
	character({
		name: "Feath",
		trait: "SQLite",
		personality: "Lightfooted",
		signature: "Single file",
		colors: "65d8cf 2d7186 fffbdc",
		face: 7,
		actions: "type inspect sit",
		tap: "shy",
		badge: "vovo/ovov",
		design: "Slender quill over a folded document",
		motion: "Writes tiny rows into one file",
		gear: [
			[
				11,
				2,
				".kkkkkkkkkkkkk/kwwwwwwwwwwwbbk/kwhhhhhhhhhwwwk/kwhhhhhhhhhhhwk/kwhhhhhhhhhhhwk/kwhhhhhhhhhhhwk/kwhhhhhhhhhhhwk/kwhhhhhhhhhhhwk/kwwwwwwwwwwwwwk/.kkkkkkkkkkkkk",
			],
			[5, 0, ".....k/....kmk/...kmmk/..kmmmk/.kmmmk/kmmkk/kmk/.k"],
			[4, 8, "...k/..kmk/.kmmk/kmmk/kmk/.k"],
		],
		animate({ f, put }) {
			for (let i = 0; i < 3; i++)
				put(14, 5 + i * 2, "u".repeat(1 + Math.floor(((f + 6 * i) % 18) / 2)));
			put(12 + (f % 10), 2 + Math.floor(f / 14) * 2, "..a/.a/t");
		},
	}),
	character({
		name: "Pipita",
		trait: "MongoDB",
		personality: "Adaptable",
		signature: "Document nesting",
		colors: "57bf87 206854 fff597",
		face: 11,
		actions: "stretch peek type",
		tap: "wink",
		badge: "vvv./..vv",
		design: "Green leaf with curled braces",
		motion: "Opens braces to reveal a smaller document",
		gear: [
			[13, 1, "...g/..ggg/.ggggg/gggyggg/gggyggg/.ggygg/..gyg/...t"],
			[5, 3, "..kk/.kmmk/kmkk/kmk/kmk/.k", true],
			[5, 9, "..kk/.kggk/kgmgk/.kggk/..kk", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			put(8 - pulse, 4, ".gg/g/g/.g/g/g/.gg", true);
			put(13, 6 + beat, "yyyyyy/y....y/yyyyyy");
		},
	}),
	character({
		name: "Reddo",
		trait: "Redis",
		personality: "Energetic",
		signature: "Key expiry",
		colors: "ef5e73 923358 ffe78d",
		face: 2,
		actions: "hop type catch",
		tap: "excited",
		lift: (f) => (f > 24 && f < 33 ? 1 : 0),
		badge: "v..v/.vv.",
		design: "Three scarconst memory slabs",
		motion: "Counts down a key and pops it out of the stack",
		gear: [
			[
				6,
				2,
				".....kkkkkkkkkk/...kkppppppppppkk/.kkrrrrrrrrrrrrrrkk/krrrrrrrryyyyrrrrrrk/.krrrrrrrrrrrrrrrrk/kbbbbbbbbbbbbbbbbbbk/krrrrrrrrrrrrrrrrrrk/kbbbbbbbbbbbbbbbbbbk/krrrrrrrrrrrrrrrrrrk/.kkkkkkkkkkkkkkkkkk",
			],
			[5, 10, ".kkkkkk/krrrrrrk/.krrrkk/..kkk", true],
		],
		animate({ f, put }) {
			const x = Math.min(14, Math.floor(f / 2));
			put(8, 8, "h".repeat(16 - x));
			put(14, f < 24 ? 4 : 4 - Math.floor((f - 24) / 4), f < 32 ? "yy.y/yhhh/yy" : "p..p/.yy");
		},
	}),
	character({
		name: "Cassy",
		trait: "Apache Cassandra",
		personality: "Vigilant",
		signature: "Replica ring",
		colors: "65d8cf 2d7186 fffbdc",
		face: 4,
		actions: "look inspect wave",
		tap: "wink",
		badge: "vvvv/v..v",
		design: "Turquoise eye encircled by small nodes",
		motion: "Passes a write around the ring to replicas",
		gear: [
			[
				5,
				3,
				"......kkkkkkkk/....kkmmmmmmmmkk/..kkmmaaaaaaaammk/.kmmmmmbkkbmmmmmkk/kmmmaamkyykmaammmmk/.kmmmmmbkkbmmmmmkk/..kkmmaaaaaaaammk/....kkmmmmmmmmkk/......kkkkkkkk",
			],
			[4, 9, ".kkkk/kuuuuk/.kumk/..kmk/...k", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < 4; i++) {
				const a = i * 1.57 + f * 0.16;
				put(15 + Math.round(12 * Math.cos(a)), 6 + Math.round(5 * Math.sin(a)), "yy/yh");
			}
		},
	}),
	character({
		name: "Graphy",
		trait: "Neo4j",
		personality: "Connected",
		signature: "Path finder",
		colors: "38a9e1 1d588e fff78a",
		face: 13,
		actions: "walk catch inspect",
		tap: "wave",
		badge: ".vv./v..v",
		design: "Blue and green linked circles",
		motion: "Illuminates a path through four neighbors",
		gear: [
			[3, 6, "..kk/.kuuk/kuuuuk/.kuuk/..kk"],
			[9, 1, "..kk/.kggk/kggggk/.kggk/..kk"],
			[17, 6, "..kk/.kuuk/kuuuuk/.kuuk/..kk"],
			[23, 1, "..kk/.kggk/kggggk/.kggk/..kk"],
			[
				6,
				4,
				".kk...........kk/kbbkk......kkkbbkk/.kkbbkkkkkkbbkkkbbk/...kkbbbbbbkk...kk/.....kkkkkk",
			],
			[4, 8, "..kk/.kuuk/kummuk/.kuuk/..kk"],
			[21, 9, "..kk/.kggk/kgmmgk/.kggk/..kk"],
		],
		animate({ f, put }) {
			for (let i = 0; i < Math.min(21, f); i++)
				put(5 + i, 8 - Math.round(5 * Math.abs(Math.sin(i * 0.23))), "y/h");
		},
	}),
	character({
		name: "Quacky",
		trait: "DuckDB",
		personality: "Playful",
		signature: "Column feast",
		colors: "f6bc43 b45a34 fff8c6",
		face: 8,
		actions: "dance hop coffee",
		tap: "dance",
		lift: (f) => (f % 8 === 4 ? 1 : 0),
		badge: "vv../..vv",
		design: "Gold bill beside striped columns",
		motion: "Picks one column out of a data block",
		gear: [
			[6, 3, "..kkkk/.kyyyyk/kyykyyyk/kyyyyyykk/.kkooooook/...kkkkkk"],
			[
				16,
				2,
				".k.k.k.k/kmkukgkvk/kmkukgkvk/kmkukgkvk/kmkukgkvk/kmkukgkvk/kmkukgkvk/kmkukgkvk/.k.k.k.k",
			],
			[4, 9, ".kkkk/kooook/.koooyk/..kkkk"],
		],
		animate({ f, pulse, beat, put }) {
			const i = Math.floor(f / 5) % 4;
			put(17 + i * 2, 3, "s/s/s/s/s/s/s");
			put(15 + 2 * i - pulse, 1 + beat, "yy/yh/yy/yh/yy");
		},
	}),
	character({
		name: "House",
		trait: "ClickHouse",
		personality: "Swift",
		signature: "Column stripes",
		colors: "f6bc43 b45a34 fff8c6",
		face: 6,
		actions: "type hop shake",
		tap: "excited",
		badge: "v.v./.v.v",
		design: "Gold bars with a red leading edge",
		motion: "Scans matching stripes across a column",
		gear: [
			[
				5,
				2,
				".kk..kk..kk..kk..kk..k/krrkkyykkyykkyykkyykkyk/krrkkyykkyykkyykkyykkyk/krrkkyykkyykkyykkyykkyk/krrkkyykkyykkyykkyykkyk/krrkkyykkyykkyykkyykkyk/krrkkyykkyykkyykkyyk.k/krrkkyykkyykkyykkyyk/.kk..kk..kk..kk..kk",
			],
			[4, 9, ".kkkk/kyyrrk/.kyyrk/..kyrk/...kk"],
			[21, 9, ".kkkk/kyyyyk/.kyyk/..kk"],
		],
		animate({ f, beat, put }) {
			const i = Math.floor(f / 4) % 5;
			put(6 + i * 4, 2, "ww/hh/ww/hh/ww/hh/ww/hh");
			put(5, 9 - beat, "rrr", true);
		},
	}),
	character({
		name: "Mara",
		trait: "MariaDB",
		personality: "Gracious",
		signature: "Row lock",
		colors: "6297af 365669 f6ceff",
		face: 15,
		actions: "nod love peek",
		tap: "love",
		badge: "vvv./.vvv",
		design: "Navy seal whiskers and an amber lock",
		motion: "Secures a single row while another moves",
		gear: [
			[1, 11, ".kkkk/kbbbbkk/.kkkbbbk/kbbbbkk/.kkkk", true],
			[
				8,
				3,
				".kkkkkkkkkkkkkk/kuuuuuuuuuuuuuuk/kaaaaaaaaaaaaaak/kuuuuuuuuuuuuuuk/kaaaaaaaaaaaaaak/kuuuuuuuuuuuuuuk/kaaaaaaaaaaaaaak/.kkkkkkkkkkkkkk",
			],
			[4, 9, ".kk/kuuk/.kuuk/.kuuuk/..kkk", true],
		],
		animate({ f, pulse, put }) {
			put(8 + (f % 6), 5, "mmmmmmmm");
			put(
				14,
				4 + Math.floor(pulse / 2),
				pulse > 2 ? ".yyy/.y.y/yyyyy/yykyy" : "...yy/...y/yyyyy/yykyy",
			);
		},
	}),
	character({
		name: "Titan",
		trait: "TiDB",
		personality: "Collaborative",
		signature: "Region split",
		colors: "fb817c a84259 fff2b8",
		face: 0,
		actions: "catch wave dance",
		tap: "wave",
		badge: ".v../vvv.",
		design: "Coral partition blocks with a central divider",
		motion: "Splits a growing region between two sides",
		gear: [
			[
				6,
				3,
				".kkkkkkkkkkkkkkkkkk/krrrrwwwwrrrrwwwwrrk/krrrrwwwwrrrrwwwwrrk/krprrwwwwrprrwwwwrrk/krrrrwwwwrrrrwwwwrrk/krrrrwwwwrrrrwwwwrrk/krrrrwwwwrrrrwwwwrrk/.kkkkkkkkkkkkkkkkkk",
			],
			[3, 8, ".kkkk/kppprk/krrppk/.kkrpk/..kppk/...kk", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(-pulse, 0);
			put(16 - pulse, 4, "k/k/k/k/k/k");
			put(17 + pulse, 3 + beat, "prprprpr/rprprprp/prprprpr");
		},
	}),
	character({
		name: "Roach",
		trait: "CockroachDB",
		personality: "Resilient",
		signature: "Range repair",
		colors: "83ba48 436634 fdffae",
		face: 12,
		actions: "shake walk proud",
		tap: "excited",
		badge: ".v.v/v.v.",
		design: "Twin antennae and three green segments",
		motion: "Copies a healthy segment into a missing slot",
		gear: [
			[
				6,
				0,
				".k...............k/kgk.............kgk/.kgk...........kgk/..kgk.........kgk/...kgkkkkkkkkkgk/....kgggggggggk/.....kkkkkkkkk",
			],
			[
				6,
				5,
				".kkkk..kkkk..kkkk/kggggkkggggkkggggk/kgyggkkgyggkkgyggk/kggggkkggggkkggggk/.kkkk..kkkk..kkkk",
			],
			[3, 10, "...k/..kgk/.kggk/kgkgk/.kkgk/...k", true],
		],
		animate({ f, pulse, put }) {
			if (f < 24) put(13, 6, "rrrr/r..r/rrrr");
			put(7 + Math.min(6, Math.floor(f / 4)), 6 - pulse, "mmmm/mhmm/mmmm");
		},
	}),
	character({
		name: "Cushy",
		trait: "Apache CouchDB",
		personality: "Relaxed",
		signature: "Offline sync",
		colors: "ef5e73 923358 ffe78d",
		face: 11,
		actions: "nap sit love",
		tap: "love",
		badge: ".vv./.vv.",
		design: "Red sofa arms and paired documents",
		motion: "Reconciles two edits above the cushions",
		gear: [
			[
				4,
				2,
				"....kkkkkkkkkkkkkk/...krrrrrrrrrrrrrrk/..krpppppppppppppprk/.kkrrrrrrrrrrrrrrrrkk/krrrkkkkkkkkkkkkkkrrrk/krrrkkkkkkkkkkkkkkrrrk/krrrrrrrrrrrrrrrrrrrrk/krrrrrrrrrrrrrrrrrrrrk/.kkttkkkkkkkkkkkkttkk/...kk............kk",
			],
			[3, 9, ".kkkk/krrrrk/kryyrk/.krrrk/..kkk", true],
		],
		animate({ f, pulse, beat, put }) {
			put(6 + pulse, 2 + beat, "www/wuu/www", true);
			if (f > 13) put(12, 6, "mmmmmmmm/.m....m");
		},
	}),
	character({
		name: "Pebby",
		trait: "RocksDB",
		personality: "Industrious",
		signature: "Level merge",
		colors: "d9b173 825b4c 8bf6e9",
		face: 6,
		actions: "type nod proud",
		tap: "wave",
		badge: "v.v./vvvv",
		design: "Stone shelves with sorted tiles",
		motion: "Merges two small sorted runs into a lower row",
		gear: [
			[
				5,
				2,
				".kkkkkkkk....kkkkkkkk/kbbbbyyyyk..kggggppppk/kbbbbyyyykkkkggggppppk/kssssssssssssssssssssk/.kkkkkkkkkkkkkkkkkkkk/kbbbbbbbbbbbbbbbbbbbbk/kssssssssssssssssssssk/.kkkkkkkkkkkkkkkkkkkk",
			],
			[4, 9, ".kkkk/kbbssk/.kssbbk/..kssk/...kk", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < 4; i++)
				put(
					6 + i * 5,
					3 + Math.min(6, Math.max(0, Math.floor(f / 3) - 2 * i)),
					["yyy/yyy", "mmm/mmm", "ggg/ggg", "ppp/ppp"][i],
				);
		},
	}),
	character({
		name: "Influx",
		trait: "InfluxDB",
		personality: "Punctual",
		signature: "Time window",
		colors: "65d8cf 2d7186 fffbdc",
		face: 1,
		actions: "look type nod",
		tap: "wink",
		badge: "v..v/vvvv",
		design: "Aqua time dial and a dotted series",
		motion: "Slides a sampling window across a timeline",
		gear: [
			[4, 1, "..kkkk/.kmmmmk/.kmwwmk/kmwhhwmk/.kmwwmk/.kmmmmk/..kkkk"],
			[10, 8, ".k.k.k.k.k.k.k.k/kukukukukukukukuk/ksssssssssssssssk/.kkkkkkkkkkkkkkk"],
			[4, 8, ".kk/kuuk/.kmuk/.kuuk/..kk", true],
		],
		animate({ f, beat, put }) {
			const x = 10 + (f % 12);
			put(x, 4, "mmmmmm/m....m/m....m/m....m/m....m/mmmmmm");
			put(7, 3, beat ? "y/yy" : "yy/y");
		},
	}),
	character({
		name: "Milo",
		trait: "Milvus",
		personality: "Analytical",
		signature: "Nearest match",
		colors: "57bf87 206854 fff597",
		face: 5,
		actions: "inspect look peek",
		tap: "shy",
		badge: "vv.v/v.vv",
		design: "Mint diamond over a field of points",
		motion: "Finds the closest point to a query",
		gear: [
			[
				10,
				0,
				".....k/....kmk/...kmmmk/..kmmkmmk/.kmmk.kmmk/kmmk...kmmk/.kmmk.kmmk/..kmmkmmk/...kmmmk/....kmk/.....k",
			],
			[4, 3, ".k...k/kuk.kuk/.kuk.k/.kkukk/kukkkuk/.k...k", true],
			[4, 10, "...k/..kmk/.kmumk/..kmk/...k", true],
		],
		animate({ f, beat, put }) {
			const x = 3 + Math.floor(f * 0.6);
			put(x, 5 + beat, ".yy/y..y/.yy");
			put(6, 3, "m".repeat(1 + Math.floor(f / 3)));
		},
	}),
	character({
		name: "Dyna",
		trait: "Amazon DynamoDB",
		personality: "Scalable",
		signature: "Partition route",
		colors: "6287db 334375 73f7ed",
		face: 0,
		actions: "walk type hop",
		tap: "excited",
		badge: "vv../vvv.",
		design: "Blue segmented drum and three bins",
		motion: "Routes keys into separate partitions",
		gear: [
			[
				6,
				2,
				"....kkkkkkkkkkkk/..kkuuuuuuuuuuuukk/.kuuuaaaaaaaaaauuuk/kuuaaaaaaaaaaaaaauuk/kuukkuukkuukkuukkuuk/kuukkuukkuukkuukkuuk/.kuuuaaaaaaaaaauuuk/..kkuuuuuuuuuuuukk/....kkkkkkkkkkkk",
			],
			[4, 9, ".kkkkk..kkkkk..kkkkk/kmmmmmkkmmmmmkkmmmmmk/.kkkkk..kkkkk..kkkkk"],
			[5, 8, ".kkk/kuuuk/kubuk/kubbk/.kkuk/...k", true],
		],
		animate({ f, put }) {
			const i = Math.floor(f / 12) % 3;
			put(6 + 7 * i, 1 + (f % 10), "yyy/yky/yyy");
			put(5 + i * 7, 10, "hhhhh");
		},
	}),
	character({
		name: "Firey",
		trait: "Cloud Firestore",
		personality: "Responsive",
		signature: "Live document",
		colors: "f78641 ae4538 fffacf",
		face: 10,
		actions: "wave nod type",
		tap: "wave",
		badge: ".vvv/..vv",
		design: "Amber page folds and a tiny receiver",
		motion: "A document edit ripples to a listener",
		gear: [
			[
				6,
				1,
				".k.......k/kyk.....kok/kyyk...kook/kyyyk.koook/kyyyykooook/kyyyyoooook/kyyyyyooook/.kkyyyookk/...kkkkk",
			],
			[20, 3, "..kkk/.kmmmk/kmkkkmk/kmkkkmk/.kmmmk/..kkk"],
			[4, 8, "...k/.kkyk/koyyk/krook/.krrk/..kk"],
			[21, 9, ".kkk/kmmmk/.kumk/..kk"],
		],
		animate({ f, beat, put }) {
			const t = f % 16;
			put(10, 4 + beat, "hhhhh");
			put(13 + Math.floor(t * 0.7), 6 + Math.round(2 * Math.sin(f * 0.32)), "ww/wy");
			if (t > 9) put(25, 1, "y.y/.y");
		},
	}),
	character({
		name: "Hazy",
		trait: "HBase",
		personality: "Thorough",
		signature: "Family scan",
		colors: "8a81cf 443873 c6fcff",
		face: 2,
		actions: "inspect type look",
		tap: "shy",
		badge: "vvv./v.v.",
		design: "Two color-coded column families",
		motion: "Scans one family and skips the other",
		gear: [
			[
				5,
				2,
				".kkkkkkkk..kkkkkkkk/kvvvvvvvvkkmmmmmmmmk/kvvbbvvbbkkmmbbmmbbk/kvvvvvvvvkkmmmmmmmmk/kvvbbvvbbkkmmbbmmbbk/kvvvvvvvvkkmmmmmmmmk/kvvbbvvbbkkmmbbmmbbk/kvvvvvvvvkkmmmmmmmmk/.kkkkkkkk..kkkkkkkk",
			],
			[3, 8, "..kkk/.kvvvk/kvvbbk/.kvvk/..kk"],
			[22, 8, "..kk/.kmmk/kmbbk/.kmmk/..kk"],
		],
		animate({ f, beat, put }) {
			const y = 3 + (f % 7);
			put(5, y, "yyyyyyyyyy");
			put(16, 4 + beat, "r.....r/.r...r/..r.r/...r");
		},
	}),
	character({
		name: "Val",
		trait: "Valkey",
		personality: "Efficient",
		signature: "Atomic swap",
		colors: "65d8cf 2d7186 fffbdc",
		face: 3,
		actions: "type catch wink",
		tap: "wink",
		badge: ".v.v/.vvv",
		design: "Teal key teeth with two caches",
		motion: "Exchanges two values in a single beat",
		gear: [
			[5, 1, ".kkkk/kmmmmkkkkk/kmkkmmmmmmk/kmkkmmkmkmk/kmmmmk.k.k/.kkkk"],
			[
				6,
				6,
				".kkkkkk......kkkkkk/kggggggk....kvvvvvvk/kgyyyygk....kvwwwwvk/kggggggk....kvvvvvvk/.kkkkkk......kkkkkk",
			],
			[4, 9, ".kkkk/kmmmmk/.kmmk/..kmk/...k"],
		],
		animate({ f, pulse, put }) {
			const x = Math.round(6 * (1 - Math.cos(f * 0.16)));
			put(7 + x, 7 - pulse, "yyyyyy/yyyyyy");
			put(19 - x, 7 + Math.floor(pulse / 2), "wwwwww/wwwwww");
		},
	}),
];
