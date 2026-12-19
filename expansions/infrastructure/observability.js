import { character } from "../shared/character.js";
export const observability = [
	character({
		name: "Prom",
		trait: "Prometheus",
		personality: "Diligent",
		signature: "Metric scrape",
		colors: "f78641 ae4538 fffacf",
		face: 12,
		actions: "inspect walk type",
		tap: "wave",
		badge: "b..b/obbo",
		design: "Coral flame above three instrument ports",
		motion: "Collects three samples into a short series",
		gear: [
			[11, 0, "....k/...krk.k/..krorkrk/.koroyrok/krooyyook/koroyyyok/.koooook/..krrrk/...kkk"],
			[5, 9, ".kkkk...kkkk...kkkk/kmmmmk.kmmmmk.kmmmmk/.kkkk...kkkk...kkkk"],
			[4, 9, ".kkk/kryok/.krok/.kyrk/..kk", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) put(6 + i * 7, 9 - ((f + i * 3) % 8), "yy/yh");
			put(10, 9, "m".repeat(1 + (f % 12)));
		},
	}),
	character({
		name: "Graff",
		trait: "Grafana",
		personality: "Insightful",
		signature: "Panel sweep",
		colors: "f78641 ae4538 fffacf",
		face: 3,
		actions: "look type inspect",
		tap: "wink",
		badge: ".bb./bbbo",
		design: "Orange spiral and paired dashboard tiles",
		motion: "A shared cursor reveals two readings",
		gear: [
			[2, 4, ".kkkkkkkkk/kbbbbbbbbbk/kbgggbgggbk/kbgbgggbgbk/kbbbbbbbbbk/.kkkkkkkkk", true],
			[12, 1, "..kkkkk/.koooook/koyyyyok/koykoyok/koyyyyok/kooooook/.kkkkkk"],
			[3, 9, "..kk/.kook/koyok/.kook/..kk", true],
		],
		animate({ f, beat, put }) {
			put(4 + (f % 7), 4, "y/y/y/y/y/y", true);
			put(2, 2 + beat, "mmm", true);
		},
	}),
	character({
		name: "Otel",
		trait: "OpenTelemetry",
		personality: "Helpful",
		signature: "Signal export",
		colors: "f6bc43 b45a34 fff8c6",
		face: 5,
		actions: "wave inspect catch",
		tap: "love",
		badge: "bobo/obob",
		design: "Gold collector funnel with three colored inputs",
		motion: "Bundles traces, metrics and logs into an outgoing stream",
		gear: [
			[
				6,
				3,
				".kkkkkkkkkkkkkkkkkk/kyyyyyyyyyyyyyyyyyyk/.kooooooooooooooook/..kyyyyyyyyyyyyyyk/...kkooooooooookk/.....kkyyyyyykk/.......kooook/.......kyyyyk/........kkkk",
			],
			[5, 9, "...k/.kkyk/kyyyk/.kkyk/...k", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < 3; i++) put(7 + i * 7, 1 + (f % 4), ["rr/rr", "mm/mm", "vv/vv"][i]);
			put(16 + (f % 10), 10, "rmv/rmv");
		},
	}),
	character({
		name: "Jaeg",
		trait: "Jaeger",
		personality: "Investigative",
		signature: "Span chase",
		colors: "38a9e1 1d588e fff78a",
		face: 0,
		actions: "inspect type nod",
		tap: "shy",
		badge: "bbb./..bb",
		design: "Blue track with nested timing bars",
		motion: "Follows a request through three child spans",
		gear: [
			[
				4,
				1,
				".kkkkkkkkkkkkkkkkkkkkkk/kuuuuuuuuuuuuuuuuuuuuuuk/.kkkkkkkkkkkkkkkkkkkkkk/..kmmmmmmmmmmmmmmmmk/...kkkkkkkkkkkkkkkk/....kggggggggggk/.....kkkkkkkkkk/........krrrrrrk/.........kkkkkk/..........kyyk/...........kk",
			],
			[3, 6, ".kkk/kbbbk/kbkuk/kbbk/kbkmk/kbbk/kbkrk/.k.k"],
		],
		animate({ f, put }) {
			const i = Math.floor(f / 8);
			put(5 + 2 * i + (f % 7), 2 + i * 2, "yyy/yhy/.y");
			put(3, 2 + i * 2, "hh");
		},
	}),
	character({
		name: "Lok",
		trait: "Grafana Loki",
		personality: "Orderly",
		signature: "Label filter",
		colors: "f6bc43 b45a34 fff8c6",
		face: 4,
		actions: "type look wink",
		tap: "wink",
		badge: "b..b/.bb.",
		design: "Stacked log ribbons and a yellow tab",
		motion: "Keeps rows matching the selected label",
		gear: [
			[
				5,
				1,
				".kk.kkkkkkkkkkkk/kyykwwwwwwwwwwwwk/kyykbbbbbbbbbbbbk/.kk.kkkkkkkkkkkkkk/krrkwwwwwwwwwwwwwwk/krrkbbbbbbbbbbbbbbk/.kk.kkkkkkkkkkkkkkk/kyykwwwwwwwwwwwwwwwk/kyykbbbbbbbbbbbbbbbk/.kk.kkkkkkkkkkkkkkk",
			],
			[4, 8, "...k/..kyk/.kyyk/kyyk/.kyyk/..kk"],
		],
		animate({ f, pulse, put }) {
			put(6 + pulse, 5, "rr.sssssssssssssss/rr.sssssssssssssss");
			put(6, 2, "y".repeat(3 + (f % 14)));
			put(6, 8, "y".repeat(3 + (f % 15)));
		},
	}),
	character({
		name: "Tempo",
		trait: "Grafana Tempo",
		personality: "Patient",
		signature: "Trace lookup",
		colors: "a677dd 563672 ffdf83",
		face: 6,
		actions: "sit inspect type",
		tap: "shy",
		badge: "bbbb/b..b",
		design: "Purple trace key and a compact block",
		motion: "Pulls a linked sequence out of a block",
		gear: [
			[
				5,
				3,
				".kkkkkkkkkkkk/kvvvvvvvvvvvvk/kvsvsvsvsvsvvk/kvvvvvvvvvvvvk/kvsvsvsvsvsvvk/kvvvvvvvvvvvvk/.kkkkkkkkkkkk",
			],
			[18, 1, ".kkk/kyyykkkk/kykyyyyyk/kyyykkyk/.kkk..k"],
			[5, 9, ".kkk/kvvvk/.kvyk/..kyk/...k", true],
		],
		animate({ f, beat, put }) {
			for (let i = 0; i < 4; i++)
				put(10 + Math.min(i * 4, Math.floor(f / 3)), 3 + i * 2 + beat, "mmmh");
		},
	}),
	character({
		name: "Zip",
		trait: "Zipkin",
		personality: "Inquisitive",
		signature: "Latency split",
		colors: "ef5e73 923358 ffe78d",
		face: 7,
		actions: "nod inspect walk",
		tap: "wave",
		badge: ".bb./b..b",
		design: "Two-tone timing ruler and paired brackets",
		motion: "Separates service time from a waiting gap",
		gear: [
			[
				4,
				1,
				".k.k.k.k.k.k.k.k.k.k.k/kbkbkbkbkbkbkbkbkbkbkbk/kbbbbbbbbbbbbbbbbbbbbbk/.kkkkkkkkkkkkkkkkkkkkk/krrrrrrrrrruuuuuuuuuuuk/krrrrrrrrrruuuuuuuuuuuk/.kkkkkkkkkkkkkkkkkkkkk",
			],
			[4, 9, ".kkkk/krrrrk/.krrk/..kk"],
			[22, 9, ".kkkk/kuuuuk/.kuuk/..kk"],
		],
		animate({ pulse, put }) {
			put(12 - pulse, 7, "yy/y/yy");
			put(16 + pulse, 7, "yy/.y/yy");
			put(13 - pulse, 4, "h".repeat(2 + 2 * pulse));
		},
	}),
	character({
		name: "Dogo",
		trait: "Datadog",
		personality: "Faithful",
		signature: "Threshold bark",
		colors: "a677dd 563672 ffdf83",
		face: 9,
		actions: "hop look shake",
		tap: "excited",
		lift: (f) => (f > 13 && f < 26 ? 1 : 0),
		badge: "bb../..bb",
		design: "Purple hound ears and a dotted limit line",
		motion: "Ears spring up when the metric crosses its limit",
		gear: [
			[3, 4, "/.kkk/.kavk/.kaavk/.kdavk/..kddk/...kk/", true],
			[9, 5, ".k.k.k.k.k.k.k/kpkpkpkpkpkpkpk/ksssssssssssssk/.kkkkkkkkkkkkk"],
			[4, 9, ".kkk/kvvvk/.kvdk/.kddk/..kk", true],
		],
		moving: 0,
		animate({ pulse, put, part }) {
			part(0, -pulse);
			for (let i = 0; i < 6; i++) put(10 + 2 * i, 9 - Math.floor((pulse * i) / 3), "m/m");
			if (pulse === 4) put(23, 3, "y.y/.y");
		},
	}),
	character({
		name: "Hny",
		trait: "Honeycomb observability",
		personality: "Perceptive",
		signature: "Outlier hunt",
		colors: "f6bc43 b45a34 fff8c6",
		face: 10,
		actions: "peek inspect wink",
		tap: "wink",
		badge: "b.b./.b.b",
		design: "Cluster of amber hexagonal cells",
		motion: "Magnifies a single unusual event",
		gear: [
			[
				5,
				1,
				"..kk..kk..kk..kk/.kyykkyykkyykkyyk/kykkyykkyykkyykkyk/.kyykkyykkyykkyyk/..kykkyykkyykkyk/...kyykkyykkyyk/....kk..kk..kk",
			],
			[5, 8, "..kk/.kyyk/kyoyk/.kyyk/..kk", true],
		],
		animate({ f, beat, put }) {
			const x = 6 + Math.floor(f / 5) * 2;
			put(x, 3 + beat, ".wwww/w....w/w.rr.w/w.rr.w/.wwww/....ww/.....ww");
		},
	}),
	character({
		name: "Elastic",
		trait: "Elastic APM",
		personality: "Flexible",
		signature: "Dependency map",
		colors: "57bf87 206854 fff597",
		face: 2,
		actions: "debug type hop",
		tap: "excited",
		badge: "bbb./.bbb",
		design: "Interlocking color bands and branching services",
		motion: "Reveals one slow branch in a service map",
		gear: [
			[
				4,
				0,
				"..kkk/.kgggk/kggyygk/.kuuuk/..kbkkkkkkkkkkkkkkkkk/..kbbbbbbbbbbbbbbbbbbk/..kbkkkkkkkkbkkkkkkkbk/.kmmmk....kuuuk...krrrk/..kkk......kkk.....kkk",
			],
			[3, 8, ".kkk/kgggk/.kyyk/.kuuk/..kk", true],
		],
		animate({ f, beat, put }) {
			const i = Math.floor(f / 13);
			put([6, 15, 23][i], 6 + beat, "yyyy/yooy/yyyy");
			put(8, 5, "m".repeat((f % 17) + 1));
		},
	}),
	character({
		name: "Splo",
		trait: "Splunk",
		personality: "Direct",
		signature: "Event search",
		colors: "83ba48 436634 fdffae",
		face: 4,
		actions: "type inspect wink",
		tap: "wink",
		badge: ".b../bbb.",
		design: "Green prompt beside a scrolling event list",
		motion: "Sweeps through events and marks a matching line",
		gear: [
			[
				4,
				2,
				".k....kkkkkkkkkkkkkk/kgk..kbbbbbbbbbbbbbbk/.kgkkkwwwwwwwwwwkkkk/..kkgkkbbbbbbbbbbkk/.kgkkkwwwwwwwwwwwwwk/kgk..kbbbbbbbbbbbbbbk/.k...kwwwwwwwwwwwwkk/......kkkkkkkkkkkk",
			],
			[4, 9, ".k/kgk/.kgk/..kgk/.kgk/kgk/.k"],
		],
		animate({ f, put }) {
			const y = 3 + (f % 6);
			put(10, y, "g".repeat(4 + (f % 11)));
			put(6, y, "yy/yy");
		},
	}),
	character({
		name: "Relic",
		trait: "New Relic",
		personality: "Attentive",
		signature: "Golden signals",
		colors: "57bf87 206854 fff597",
		face: 1,
		actions: "look dance wave",
		tap: "wave",
		badge: ".b.b/b.b.",
		design: "Faceted green frame with four gauges",
		motion: "Four readings fill at different rates",
		gear: [
			[
				5,
				1,
				"...kkkkkkkkkkkkkkkk/..kggggggggggggggggk/.kgkkkkkkkkkkkkkkkkgk/kgk................kgk/kgk................kgk/kgk................kgk/kgkkkkkkkkkkkkkkkkkkgk/.kggggggggggggggggggk/..kkkkkkkkkkkkkkkkkk",
			],
			[4, 8, "...k/..kgk/.kggk/kggk/.kk", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < 4; i++)
				for (let j = 0; j < 1 + (Math.floor(f / (i + 3)) % 5); j++)
					put(9 + i * 4, 7 - j, ["mmm", "yyy", "ppp", "uuu"][i]);
		},
	}),
	character({
		name: "Pyro",
		trait: "Grafana Pyroscope",
		personality: "Intense",
		signature: "Hot stack",
		colors: "dd8555 88394b ffd765",
		face: 0,
		actions: "debug shake proud",
		tap: "excited",
		badge: ".bb./.bb.",
		design: "Stepped orange flame graph",
		motion: "Expands the busiest call stack",
		gear: [
			[
				4,
				1,
				".....kkk.......kk/....krrrk.....kyyk/..kkoooookk..kkrrrkk/.kyyyyyyyyykkrrrrrrrk/.koooooooooooooooooookk/krrrrrrrrrrrrrrrrrrrrrrk/kyyyyyyyyyyyyyyyyyyyyyyk/.kkkkkkkkkkkkkkkkkkkkkk",
			],
			[5, 9, ".kkkkk/krroook/korryyk/.kkkkk", true],
		],
		animate({ pulse, beat, put }) {
			for (let i = 0; i <= pulse; i++) put(6 + i, 9 - i * 2, "o".repeat(17 - 3 * i));
			put(10 + beat, 2, "yy/hh");
		},
	}),
	character({
		name: "Thano",
		trait: "Thanos metrics",
		personality: "Farseeing",
		signature: "Long view",
		colors: "8a81cf 443873 c6fcff",
		face: 11,
		actions: "stretch look sit",
		tap: "love",
		badge: "b.b./bbbb",
		design: "Vioconst data blocks above a distant horizon",
		motion: "Compresses old samples into larger intervals",
		gear: [
			[
				4,
				3,
				".kk.kk.kk.kk.kk.kk.kk/kvvkvvkvvkvvkvvkvvkvvk/kbbkbbkbbkbbkbbkbbkbbk/.kkkkkkkkkkkkkkkkkkkk/kssssssssssssssssssssk/kuuuuuuuuuuuuuuuuuuuuk/.kkkkkkkkkkkkkkkkkkkk",
			],
			[5, 8, ".kkkk/kvvvvk/.kvvk/.kvbk/..kk", true],
		],
		animate({ f, beat, put }) {
			for (let i = 0; i < Math.floor(f / 6); i++) put(5 + i * 3, 4, "mmm/mmm");
			put(6, 9 + beat, "v".repeat(1 + Math.floor(f / 3)));
		},
	}),
	character({
		name: "Zab",
		trait: "Zabbix",
		personality: "Protective",
		signature: "Trigger reset",
		colors: "ef5e73 923358 ffe78d",
		face: 5,
		actions: "nod debug shake",
		tap: "excited",
		lift: (f) => (f > 12 && f < 24 ? 1 : 0),
		badge: "b..b/bbbb",
		design: "Red switch with a stepped signal",
		motion: "Trips a warning and clears it on recovery",
		gear: [
			[
				4,
				1,
				".kkkkkk/krrrrrrk/krwwwwrk/krrrrrrkkk/.kkbbkkuuuk/..kbbkkukk/..kbbbbuk/..kbbkkk/...kk",
			],
			[4, 10, ".kk/krrk/krrrk/.krrk/..kk"],
			[22, 8, ".kkk/krrrk/.kkrrk/..krk/...k"],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, pulse);
			put(13, 6, "m".repeat(1 + (f % 12)));
			put(20, 3, pulse > 2 ? "rrr/ryr/rrr" : "ggg/ghg/ggg");
		},
	}),
	character({
		name: "Nag",
		trait: "Nagios",
		personality: "Persistent",
		signature: "Check retry",
		colors: "9cb2cb 445479 91fbff",
		face: 2,
		actions: "inspect nod wave",
		tap: "wave",
		badge: "bb.b/b.bb",
		design: "Round check lamps and a black status rail",
		motion: "Retries a failed check until the lamp turns green",
		gear: [
			[
				3,
				2,
				"/.kkkkkkkkkkkkkkkkkkkkkkk/.kkrrrk..kyyyk..kgggk.kk/.krrrrrkkyyyyykkgggggkkk/.kkrrrk..kyyyk..kgggk.kk/.kkkkkkkkkkkkkkkkkkkkkkk/",
			],
			[5, 8, ".kkk/kbbbk/kbbbk/.kbbk/..kk", true],
		],
		animate({ f, beat, put }) {
			const i = Math.min(2, Math.floor(f / 12));
			put(5 + 7 * i, 4, [".ppp/prrrp/.ppp", ".yyy/yhhhy/.yyy", ".mmm/mhhhm/.mmm"][i]);
			put(5 + 7 * i, 8 + beat, "wwwww/.www");
		},
	}),
	character({
		name: "Uply",
		trait: "Uptime Kuma",
		personality: "Reassuring",
		signature: "Heartbeat check",
		colors: "65d8cf 2d7186 fffbdc",
		face: 9,
		actions: "love wave nod",
		tap: "love",
		badge: "bb../bbb.",
		design: "Mint bear ears and a heartbeat strip",
		motion: "A pulse travels across the status strip",
		gear: [
			[4, 2, "..kkk/.kmmmk/kmmhmmk/kmhhhmk/.kmmmk/..kkk", true],
			[6, 7, ".kkkkkkkkkkkkkkkkkk/kmmmmmmmmmmmmmmmmmmk/.kkkkkkkkkkkkkkkkkk/"],
			[4, 8, ".kkk/kmmmk/kumumk/.kmuk/..kk", true],
		],
		animate({ f, put }) {
			const x = 6 + (f % 15);
			put(x, 4, "..h/..h/.h.h/.h.h/h...h/....h/....h");
		},
	}),
	character({
		name: "Aler",
		trait: "Alertmanager",
		personality: "Calm",
		signature: "Alert grouping",
		colors: "ef5e73 923358 ffe78d",
		face: 6,
		actions: "inspect catch sit",
		tap: "shy",
		badge: ".bbb/..bb",
		design: "Red clappers and an amber notification tray",
		motion: "Folds matching alerts into a single notification",
		gear: [
			[5, 0, "..kkk..kkk..kkk/.krrrkkrrrkkrrrk/krrrrrrrrrrrrrrrk/.kyyykkyyykkyyyk/..kkk..kkk..kkk"],
			[
				6,
				7,
				".k................k/krkkkkkkkkkkkkkkkkrk/krrrrrrrrrrrrrrrrrrk/.kttttttttttttttttk/..kkkkkkkkkkkkkkkk",
			],
			[5, 8, "..kk/.krrk/krryk/.kkrk/...k", true],
		],
		animate({ f, pulse, beat, put }) {
			for (let i = -1; i <= 1; i++) put(14 + i * (7 - pulse), 2 + pulse, "yy/yh");
			if (f > 24) put(12, 3 + beat, "rrrrrrr/ryyyyyr/rrrrrrr");
		},
	}),
	character({
		name: "Sloane",
		trait: "Service level objectives",
		personality: "Prudent",
		signature: "Budget burn",
		colors: "6287db 334375 73f7ed",
		face: 3,
		actions: "inspect look sit",
		tap: "shy",
		badge: "bbb./b.b.",
		design: "Blue target arc and a row of tokens",
		motion: "Consumes two error tokens as a gauge dips",
		gear: [
			[
				6,
				0,
				".......kkkkkk/.....kkuuuuuukk/...kkuukkkkkkuukk/..kuukk......kkuuk/.kukk..........kkuk/kuk..............kuk/kuk..............kuk/.k................k",
			],
			[6, 7, ".kk.kk.kk.kk.kk.kk/kyykyykyykyykyykyyk/kyykyykyykyykyykyyk/.kk.kk.kk.kk.kk.kk"],
			[4, 8, ".kkk/kuuyk/.kuyk/..kyk/...k", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < 7; i++)
				put(
					15 + Math.round(i * Math.sin(1 - f * 0.05)),
					7 - Math.round(i * Math.cos(1 - f * 0.05)),
					"w",
				);
			if (f > 10) put(19, 8, f > 20 ? "ss.ss/ss.ss" : "ss/ss");
		},
	}),
	character({
		name: "Canary",
		trait: "Synthetic monitoring",
		personality: "Proactive",
		signature: "Probe flight",
		colors: "f6bc43 b45a34 fff8c6",
		face: 8,
		actions: "walk hop wave",
		tap: "wave",
		badge: ".b.b/.bbb",
		design: "Yellow bird and three checkpoint flags",
		motion: "Flies a test route and lights each flag",
		gear: [
			[4, 2, ".yyy/yykyy/.yyyyrr/..yy"],
			[
				5,
				6,
				".kk......kk......kk/kggk....kggk....kggk/ktk.....ktk.....ktk/ktk.....ktk.....ktk/ktk.....ktk.....ktk/.k.......k.......k",
			],
			[4, 8, ".k/ktkk/ktttk/.kkttk/...kk"],
			[21, 9, ".kkk/ktttk/.kktk/...k"],
		],
		moving: 0,
		animate({ f, put, part }) {
			const n = Math.floor(f * 0.53);
			part(n, Math.round(2 * Math.sin(f * 0.4)));
			for (let i = 0; i < 3; i++) if (n >= i * 8) put(6 + 8 * i, 7, "mmm/mhm");
		},
	}),
];
