import { character } from "../shared/character.js";
export const survival = [
	character({
		name: "Kindle",
		trait: "Flint striker",
		personality: "Brave",
		signature: "Flint striker hit",
		colors: "cc9150 714e40 f8faff",
		face: 13,
		actions: "proud shake coffee",
		tap: "excited",
		badge: "v..v/ovvo",
		design: "Flint and steel",
		motion: "Strikes down with a spark and sends out sparks",
		gear: [
			[12, 5, ".....k/....kbk/..kkssbk/.kttbbsk/ktltksssk/.ktk.kbbk/..k...kk"],
			[3, 6, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			const y = Math.min(9, f % 17);
			put(14, y, "h.h/.y");
			if (y > 6) put(6 + beat, 10 - (f % 4), "h.h/..h", true);
		},
	}),
	character({
		name: "Purity",
		trait: "Water filtration",
		personality: "Steady",
		signature: "Filter drip",
		colors: "81d6ec 4b718f c3ff92",
		face: 1,
		actions: "look inspect shake",
		tap: "shy",
		badge: ".vv./vvvo",
		design: "Ice funnel crest with pipe details",
		motion: "Cloudy water enters the filter and clear drops fall below",
		gear: [
			[10, 5, ".kkkkkkkkkk/kaaaaaaaaaak/.kaayyyyaak/..kaaaaaak/...kkaakk/....kaak/.....kk"],
			[5, 8, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(13, 2 + (f % 4), "ttlt/ttl");
			put(15, 9 + (f % 6), "u/um");
		},
	}),
	character({
		name: "Hitch",
		trait: "Rescue hitch",
		personality: "Generous",
		signature: "Rescue hitch in",
		colors: "fe893c 8b4a36 89fff2",
		face: 8,
		actions: "wave catch dance",
		tap: "wave",
		badge: "vovo/ovov",
		design: "Orange knot crest with hook details",
		motion: "Pulls two rope shapes together",
		gear: [
			[10, 5, "....k...k/..kkakkkak/.kaaaayaaak/kaytytyayak/.kaaayyaaak/..kakkakkk/...k..k"],
			[3, 10, ".k.k.k/kwkwkwk/kwkwkwk/kwwwwk/.kkaaak/.kdddk/..kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), -beat);
			put(2 + 2 * pulse, 6 + beat, "ty/yt", true);
			if (pulse > 2) put(12, 3 + (f % 3), "y.y.y.y");
		},
	}),
	character({
		name: "Reflect",
		trait: "Signal mirror",
		personality: "Softhearted",
		signature: "Signal flash",
		colors: "b5c6cc 65697f ffdca1",
		face: 13,
		actions: "love wave walk",
		tap: "love",
		badge: "vvv./..vv",
		design: "Silver mirror crest with beam details",
		motion: "Tilts a mirror to sweep a bright beam toward the horizon",
		gear: [
			[
				11,
				3,
				"...kkkk/..kbbbbk/.kbwwuubk/kbwwuuuubk/kbwuuuuubk/.kbbbbbbk/..kkttkk/....kttk/.....kk",
			],
			[5, 8, "...k/..kyk/.kyk/kyk/kyk/.kyk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(beat, 0);
			for (let i = 0; i < 11; i++) put(16 + i, 8 - Math.floor(i * pulse * 0.16), "wy");
			put(25, 7 - pulse, ".w/ywy/.w");
		},
	}),
	character({
		name: "Pippo",
		trait: "Rescue whistle",
		personality: "Alert",
		signature: "Rescue whistle puff",
		colors: "ef5050 832d40 fff27c",
		face: 6,
		actions: "look nod sit",
		tap: "shy",
		badge: "v..v/.vv.",
		design: "Red whistle crest with strap details",
		motion: "Puffs out two note shapes",
		gear: [
			[10, 6, "...kkkkkkk/..kaaaaaaak/.kaayaaaak/.kaaaaakk/..kaaak/...kkk"],
			[6, 12, ".kk/kttk/ktyk/kttk/ktyk/kttk/.kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), beat);
			put(11 - pulse * 2, 11 - pulse + beat, ".yy/.y/yy", true);
			put(6 - pulse, 7 - pulse - beat, "y.y/.y", true);
		},
	}),
	character({
		name: "Medic",
		trait: "First aid kit",
		personality: "Regal",
		signature: "First aid kit open",
		colors: "dceaf4 797b93 ffdca1",
		face: 6,
		actions: "proud wave love",
		tap: "wave",
		badge: "vvvv/v..v",
		design: "Snow case crest with cross details",
		motion: "Fans out paired heart shapes",
		gear: [
			[11, 7, "..kkkkkk/.kbbbbbbk/kaaaaaaaak/kaaaayyak/.kkkkkkk"],
			[5, 14, "..k/.krk/krrrk/.krk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? "p.p/ppp/.p" : "p/p",
					true,
				);
		},
	}),
	character({
		name: "Cordy",
		trait: "Paracord braid",
		personality: "Mischievous",
		signature: "Paracord braid spin",
		colors: "a4d744 5d723a c3ff92",
		face: 11,
		actions: "dance hop wave",
		tap: "dance",
		badge: ".vv./v..v",
		design: "Paracord strands",
		motion: "Traces a spiral with a rope at its tip",
		gear: [
			[12, 5, ".kkkkkk/kybybybk/kbybybyk/kybybybk/kbybybyk/kykkkkbk/.k....k"],
			[5, 7, ".kkk/kaaak/kyyak/kyyyk/kaaak/.kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.13)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.27 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "y" : "ty/yt",
				);
			}
		},
	}),
	character({
		name: "Hidey",
		trait: "Lean-to shelter",
		personality: "Cautious",
		signature: "Hidey’s leaf close",
		colors: "91a85b 535a45 f8faff",
		face: 7,
		actions: "inspect type love",
		tap: "shy",
		badge: "vv../..vv",
		design: "Lean to roof",
		motion: "Closes in from both sides with leaf marks",
		gear: [
			[10, 5, ".....kk/....kttk/...ktggtk/..ktggkktk/.ktggk..ktk/ktggk....ktk/.kkk......k"],
			[4, 11, ".k..k/ktkktk/ktktk/.kttk/..ktk/.ktttk/..kkk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.29)), Math.round(Math.sin(f * 0.38)));
			put(3 + pulse, 3 + beat, ".gg/gyg/gg", true);
			for (let i = 0; i < pulse; i++) put(4 + i * 2, 8 + beat, "gg/gg/gg", true);
		},
	}),
	character({
		name: "Raine",
		trait: "Rainwater collection",
		personality: "Thorough",
		signature: "Raine’s water gather",
		colors: "537be8 33438d fff27c",
		face: 1,
		actions: "debug nod inspect",
		tap: "wink",
		badge: "v.v./.v.v",
		design: "Rain bucket",
		motion: "Pulls two water shapes together",
		gear: [
			[12, 5, ".k.....k/kukk.kkuk/.kkukukk/kmmuuuuuk/.kbuuubk/.kbbbbbk/..kkkkk"],
			[5, 11, "..k/.kuk/kumuk/.kmk/..k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(2 + 2 * pulse, 6 + beat, "u/mm", true);
			if (pulse > 2) put(12, 3 + (f % 3), "u.u.u.u");
		},
	}),
	character({
		name: "Ration",
		trait: "Trail ration pack",
		personality: "Cheerful",
		signature: "Ration’s nut scatter",
		colors: "ffa626 8b592a 89fff2",
		face: 3,
		actions: "dance wave look",
		tap: "dance",
		badge: "vvv./.vvv",
		design: "Trail ration bag",
		motion: "Sends nut shapes over two splashing arcs",
		gear: [
			[11, 5, "...kkkk/..kttttk/.ktyyyytk/ktgyyyyytk/ktgyyyggtk/kttttttttk/.kkkkkkkk"],
			[5, 13, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 3; i++) {
				const t = (f + 5 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? ".t/tyt/.t" : "y",
					true,
				);
			}
		},
	}),
	character({
		name: "Flary",
		trait: "Signal flare",
		personality: "Creative",
		signature: "Signal flare rise",
		colors: "ef5050 832d40 fff27c",
		face: 2,
		actions: "type debug look",
		tap: "wink",
		badge: ".v../vvv.",
		design: "Red tube crest with smoke details",
		motion: "Raises three flare shapes in staggered columns",
		gear: [
			[10, 6, "...kkkkkk/.kkaaaaaak/ktyaaaaaytk/ktyaaaaaytk/.kkaaaaaak/...kkkkkk"],
			[5, 13, "..k/.kbk/kbkk/.kbbk/..kbk/...k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 4) % 12), i === 1 ? ".o/yhy/.o" : "o/o");
		},
	}),
	character({
		name: "Rafti",
		trait: "Emergency raft",
		personality: "Investigative",
		signature: "Inflation valve",
		colors: "ffc745 8b693a ffdca1",
		face: 12,
		actions: "inspect look wave",
		tap: "wink",
		badge: ".v.v/v.v.",
		design: "Inflatable raft",
		motion: "Widens a life raft and releases a puff from the valve",
		gear: [
			[10, 5, "...kkkkkk/..kooooook/.kowowowook/kookkkkkkook/.kowowowook/..kooooook/...kkkkkk"],
			[6, 8, ".kk/ktyk/kytk/ktyk/kytk/ktyk/.kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(10 - pulse, 7, ".oo/oo/oo/.oo", true);
			put(19 + pulse, 8 - (f % 7), ".m/u");
		},
	}),
	character({
		name: "Tin",
		trait: "Survival tin",
		personality: "Lightfooted",
		signature: "Survival tin open",
		colors: "95aec3 555d7a f8faff",
		face: 9,
		actions: "hop stretch proud",
		tap: "dance",
		badge: ".vv./.vv.",
		design: "Open survival tin",
		motion: "Fans out paired match shapes",
		gear: [
			[12, 5, ".kkkkkkk/kbbbbbbbk/kbbbbbbbk/.kkssskk/kbtytytbk/ksssssssk/.kkkkkkk"],
			[5, 7, "..k/.kbk/kbkbk/kyyyk/kytyk/.kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(11 - i * 3 - Math.floor(pulse / 2), 2 + i * 3 + beat, i === 1 ? "r/t/t" : "r/r", true);
		},
	}),
	character({
		name: "Barky",
		trait: "Tinder bundle",
		personality: "Intrepid",
		signature: "Tinder bundle burst",
		colors: "c97848 70413c fff27c",
		face: 1,
		actions: "shake hop inspect",
		tap: "excited",
		badge: "v.v./vvvv",
		design: "Loose tinder",
		motion: "Bursts into a rotating ring of spark shapes",
		gear: [
			[11, 6, "..k..k.k/.ktkkyktk/ktkyktkytk/.kttytltk/kttlytyttk/.kkkkkkkk"],
			[6, 8, ".k/kyk/.kyk/kyk/.kyk/kyk/.k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), beat);
			for (let i = 0; i < 5; i++) {
				const a = f * 0.07 + 1.257 * i;
				put(
					14 + Math.round((3 + 2 * pulse) * Math.cos(a)),
					6 + Math.round((1 + pulse) * Math.sin(a)),
					"h.h/.y",
				);
			}
		},
	}),
	character({
		name: "Pingra",
		trait: "Emergency locator",
		personality: "Sociable",
		signature: "Pingra’s wave pulse",
		colors: "fe893c 8b4a36 f8faff",
		face: 1,
		actions: "love dance inspect",
		tap: "love",
		badge: "v..v/vvvv",
		design: "Locator antenna",
		motion: "Sends a wave of wave shapes across the crest",
		gear: [
			[12, 4, "......k/.....kbk/..kkkkbk/.ksssssk/.ksrrrsk/.ksyyysk/.ksssssk/..kkkkk"],
			[3, 10, ".k/kyk/kttk/.ktk/..ktk/...ktk/....ktk/.....k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.26 + i * 0.8)), i % 3 ? "m/m" : ".mm/uu");
		},
	}),
	character({
		name: "Saw",
		trait: "Folding saw",
		personality: "Reflective",
		signature: "Serrated cut",
		colors: "9e9eaa 5a556e f8faff",
		face: 9,
		actions: "sit look proud",
		tap: "love",
		badge: "vv.v/v.vv",
		design: "Ash teeth crest with fold details",
		motion: "Draws teeth across a branch while sawdust falls",
		gear: [
			[10, 6, ".kkkkkkkkkk/kaaaaaaaaaak/kayaayaayaak/.kykkykkykk/..k.kyk.k/.....k"],
			[5, 13, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(2 * pulse - 4, 0);
			put(9, 10, "ttllttllttlltt");
			put(10 + pulse, 11 + (f % 3), "l.t/.l");
		},
	}),
	character({
		name: "Poncho",
		trait: "Rain poncho",
		personality: "Fleet",
		signature: "Rain shed",
		colors: "9974da 573f86 fff27c",
		face: 11,
		actions: "walk hop wave",
		tap: "excited",
		badge: "vv../vvv.",
		design: "Violet hood crest with drop details",
		motion: "Rain rolls off both sides of a raised hood",
		gear: [
			[10, 5, "...kkkkkk/..kaaaaaak/.kaawwwwaak/kaaawwwwaaak/kaaakkkkaaak/.kaak..kaak/..kk....kk"],
			[5, 7, "..k/.kuk/kumuk/.kmk/..k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 5; i++) put(3 + i * 2, 2 + ((f + 3 * i) % 9), "u/m", true);
			put(7 - pulse, 10 + beat, "mu", true);
		},
	}),
	character({
		name: "Thermo",
		trait: "Emergency blanket",
		personality: "Persistent",
		signature: "Thermo’s heat flutter",
		colors: "b5c6cc 65697f c3ff92",
		face: 3,
		actions: "walk proud look",
		tap: "excited",
		badge: ".vvv/..vv",
		design: "Foil folds",
		motion: "Flutters between two heat shapes",
		gear: [
			[11, 6, ".kkkkkkkk/kwwbbwwbbk/kbbwwbbwwk/kwwbbwwbbk/kbbwwbbwwk/.kkkkkkkk"],
			[4, 12, "...k/..kyk/.kyyyk/kyhyk/.kyk/..k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(1 + beat, 4 + Math.round(3 * Math.sin(f * 0.21)), "o/.y/o", true);
			put(4 + beat, 11 + beat, "oo/.oo", true);
		},
	}),
	character({
		name: "Twine",
		trait: "Field cord repair",
		personality: "Imaginative",
		signature: "Twine’s thread weave",
		colors: "a76c47 5e3b3b f8faff",
		face: 13,
		actions: "nap stretch coffee",
		tap: "shy",
		badge: "vvv./v.v.",
		design: "Repaired cord",
		motion: "Sends a wave of thread shapes across the crest",
		gear: [
			[11, 6, ".kkk..kkk/kgggkkrrrk/kgkkrrkkrk/kgggrrrrrk/.kkgkkrkk/...k..k"],
			[4, 6, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 8; i++)
				put(
					4 + 3 * i,
					6 + Math.round(4 * Math.sin(f * 0.25 + i * 0.8)),
					i % 3 ? "v/v" : "v.w/.v/w.v",
				);
		},
	}),
	character({
		name: "Blaze",
		trait: "Rescue smoke signal",
		personality: "Outgoing",
		signature: "Blaze’s cloud puff",
		colors: "7792ac 464e6f f8faff",
		face: 2,
		actions: "hop walk shake",
		tap: "wave",
		badge: ".v.v/.vvv",
		design: "Smoke signal",
		motion: "Puffs out two cloud shapes",
		gear: [
			[12, 4, "....kkk/...ksssk/..kbbsssk/...ksbsk/....ksk/...kyok/..korrok/...kkkk"],
			[5, 8, "..k/.kbk/kbkk/.kbbk/..kbk/...k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			put(11 - pulse * 2, 11 - pulse + beat, ".ww/wwww", true);
			put(6 - pulse, 7 - pulse - beat, "w.w/.w", true);
		},
	}),
];
