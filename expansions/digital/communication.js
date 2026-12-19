import { character } from "../shared/character.js";
export const communication = [
	character({
		name: "Slaki",
		trait: "Slack",
		personality: "Generous",
		signature: "Channel join",
		colors: "b24d8b 642b5e fff27c",
		face: 6,
		actions: "wave catch sit",
		tap: "wave",
		badge: "v..v/ovvo",
		design: "Plum cross crest with tile details",
		motion: "Four colored message bars converge into a hash",
		gear: [
			[11, 4, "....kk/...kaak/.kkkaakkk/kaaaaaaaak/kaaaaaaaak/.kkkaakkk/...kaak/....kk"],
			[5, 8, ".kk/kwwk/kwak/.kaak/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, 0);
			const d = 8 - pulse * 2;
			put(11 - d, 6, "mmmm/mmmm");
			put(17 + d, 8, "yyyy/yyyy");
			put(16, 5 - Math.floor(d / 2), "pp/pp/pp");
			put(14, 8 + Math.floor(d / 2), "gg/gg/gg");
			put(23, 3 + beat, "w.w");
		},
	}),
	character({
		name: "Disco",
		trait: "Discord",
		personality: "Sociable",
		signature: "Voice activity",
		colors: "7263d2 433682 c3ff92",
		face: 10,
		actions: "love dance catch",
		tap: "love",
		badge: ".vv./vvvo",
		design: "Indigo pad crest with antenna details",
		motion: "Bounces a voice meter on each side of the headset",
		gear: [
			[
				9,
				5,
				"...kkkkkkk/..kaaaaaaak/.kaaawaaaaak/.kawwwaaryak/kaaawaaaaaak/kaaakkkkkaaak/.kkk.....kkk",
			],
			[3, 10, ".k/kyk/kttk/.ktk/..ktk/...ktk/....ktk/.....k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++) {
				const h = 1 + Math.round(4 * Math.abs(Math.sin(f * 0.32 + i)));
				put(3 + i * 2, 10 - h, "v/".repeat(h) + "w", true);
			}
		},
	}),
	character({
		name: "Teamo",
		trait: "Microsoft Teams",
		personality: "Regal",
		signature: "Teamo’s chat open",
		colors: "9974da 573f86 ffdca1",
		face: 2,
		actions: "proud wave shake",
		tap: "wave",
		badge: "vovo/ovov",
		design: "Violet people crest with frame details",
		motion: "Fans out paired chat shapes",
		gear: [
			[10, 6, "..kk....kk/.kyyk..kaak/.kyyk..kaak/kyyyykkaaaak/kyyyykkaaaak/.kkkk..kkkk"],
			[5, 12, ".kkk/kbbbk/kbkak/kbkak/kbbbk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? "mmm/mwm/.m" : "m/m",
					true,
				);
		},
	}),
	character({
		name: "Zumi",
		trait: "Zoom",
		personality: "Softhearted",
		signature: "Zoom shine",
		colors: "537be8 33438d 89fff2",
		face: 7,
		actions: "love wave proud",
		tap: "love",
		badge: "vvv./..vv",
		design: "Blue camera crest with wing details",
		motion: "Lights four video shapes in sequence",
		gear: [
			[10, 6, "...kkkk/.kkbbbbk..k/kaaaaaaakkak/kaaummuaaaak/kaaukkukkkk/.kkk..k"],
			[4, 5, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.29)), -beat);
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "uu.u/uuuu" : t < 23 ? "u..u/.u" : "u");
			}
		},
	}),
	character({
		name: "Meetie",
		trait: "Google Meet",
		personality: "Cautious",
		signature: "Google Meet slide",
		colors: "67bf52 3e6541 89fff2",
		face: 3,
		actions: "inspect type nod",
		tap: "shy",
		badge: "v..v/.vv.",
		design: "Meeting camera",
		motion: "Sweeps a video frame along the rim",
		gear: [
			[11, 5, "..kkkkkk/.kyyyyrrkk/kgwwwwwrkgk/kgwwwwwrggk/kgwwwwwrkgk/.kuuuuurkk/..kkkkkk"],
			[5, 14, ".kk/kwwk/kwak/.kaak/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.25)), -beat);
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "uu.u/uuuu");
			put(12 + x, 11, "uu.u..u");
		},
	}),
	character({
		name: "Wappa",
		trait: "WhatsApp",
		personality: "Reflective",
		signature: "WhatsApp swing",
		colors: "36b68c 25615e fff27c",
		face: 7,
		actions: "sit look dance",
		tap: "love",
		badge: "vvvv/v..v",
		design: "Jade phone crest with speech details",
		motion: "Sways beneath a floating call icon",
		gear: [
			[11, 5, ".kkk/kaaak/kaaak.kkk/.kaakkaaak/..kaaaaaak/...kaaaak/....kkkk"],
			[5, 10, ".kkk/kwwwk/kwkwk/kwwk/.kwk/..k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.17)), beat);
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.32 + i)),
					1 + i * 3 + beat,
					i === 0 ? "m/.m/.mm" : "m/m",
				);
		},
	}),
	character({
		name: "Tele",
		trait: "Telegram",
		personality: "Imaginative",
		signature: "Paper delivery",
		colors: "428de2 2b4c8a f8faff",
		face: 10,
		actions: "nap stretch catch",
		tap: "shy",
		badge: ".vv./v..v",
		design: "Azure plane crest with ribbon details",
		motion: "Folds a note into a paper plane and launches it",
		gear: [
			[
				9,
				4,
				".........kkk/......kkkwwwk/...kkkwwwwwk/.kkwwwbwwwk/kwwwbbwwwk/.kkkwkwwk/...kwkkwk/....k..k",
			],
			[5, 13, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			const x = Math.floor(f * 0.6);
			part(0, beat);
			put(2 + x, 10 - pulse, f < 9 ? "www/wuw/www" : "...w/.www/uw/.u");
		},
	}),
	character({
		name: "Sigi",
		trait: "Signal messenger",
		personality: "Intrepid",
		signature: "Sigi’s lock burst",
		colors: "537be8 33438d 89fff2",
		face: 8,
		actions: "shake hop dance",
		tap: "excited",
		badge: "vv../..vv",
		design: "Blue bubble crest with dot details",
		motion: "Bursts into a rotating ring of lock shapes",
		gear: [
			[10, 4, "..kkkkkkkk/.kaaaaaaaak/kahaaaaaadak/kawkwkwkawdk/.kaaaaaaaak/..kaakkkkk/..kak/...k"],
			[5, 14, ".k.k/krkgk/kykuk/.k.k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 5; i++) {
				const a = f * 0.07 + 1.257 * i;
				put(
					14 + Math.round((3 + 2 * pulse) * Math.cos(a)),
					6 + Math.round((1 + pulse) * Math.sin(a)),
					".b/yy",
				);
			}
		},
	}),
	character({
		name: "Masto",
		trait: "Mastodon social",
		personality: "Steady",
		signature: "Masto’s word puff",
		colors: "9560cf 553581 89fff2",
		face: 10,
		actions: "look inspect catch",
		tap: "shy",
		badge: "v.v./.v.v",
		design: "Purple elephant crest with speech details",
		motion: "Puffs out two word shapes",
		gear: [
			[10, 7, "..kk....kk/.kaakkkkaak/kaaaaaaaaaak/kaaawaakkkk/.kkkkkk"],
			[5, 13, ".kkk/kwwwk/kwkwk/kwwk/.kwk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			put(11 - pulse * 2, 11 - pulse + beat, "ww/w.w", true);
			put(6 - pulse, 7 - pulse - beat, "w.w/.w", true);
		},
	}),
	character({
		name: "Sky",
		trait: "BlueSky",
		personality: "Lightfooted",
		signature: "BlueSky flutter",
		colors: "428de2 2b4c8a 89fff2",
		face: 1,
		actions: "hop stretch inspect",
		tap: "dance",
		badge: "vvv./.vvv",
		design: "Azure wings crest with cloud details",
		motion: "Flutters between two chat shapes",
		gear: [
			[10, 6, ".kk.....kk/kwwk...kwwk/kwwwkkkwwwk/.kwwaaawwk/..kwaaawk/...kkkkk"],
			[4, 11, "..kk/.kwwk/kwwwwk/.kbbk/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, -beat);
			put(1 + beat, 4 + Math.round(3 * Math.sin(f * 0.2)), "mmm/mwm/.m", true);
			put(4 + beat, 11 + beat, "mm/.mm", true);
		},
	}),
	character({
		name: "Matrik",
		trait: "Matrix protocol",
		personality: "Mischievous",
		signature: "Matrik’s dot flow",
		colors: "545976 343153 89fff2",
		face: 4,
		actions: "dance hop nod",
		tap: "dance",
		badge: ".v../vvv.",
		design: "Ink bracket crest with wire details",
		motion: "Winds a dot through a wave",
		gear: [
			[
				10,
				5,
				".kkk....kkk/kaaak..kaaak/kakkk..kkkak/kakkmkkmkkak/kakkk..kkkak/kaaak..kaaak/.kkk....kkk",
			],
			[5, 13, ".k/kbk/.kyk/..kbk/.kyk/..k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.24)), -beat);
			for (let i = 0; i < 10; i++)
				put(4 + 2 * i, 6 + Math.round(4 * Math.sin(f * 0.2 + i * 0.5)), i === 9 ? "rr/rk" : "rr");
		},
	}),
	character({
		name: "Elem",
		trait: "Element chat",
		personality: "Cheerful",
		signature: "Element chat spin",
		colors: "61dabe 3a7378 ffdca1",
		face: 15,
		actions: "dance wave type",
		tap: "dance",
		badge: ".v.v/v.v.",
		design: "Mint loop",
		motion: "Traces a spiral with a chat at its tip",
		gear: [
			[12, 4, "...kkkk/..kmmmmk/.kmkkkkmk/kmmkmkkmk/kmkkmkmmk/.kmkkkkmk/..kmmmmk/...kkkk"],
			[5, 12, ".kkk/kwwwk/kwkwk/kwwk/.kwk/..k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.25)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.28 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "m" : "mmm/mwm/.m",
				);
			}
		},
	}),
	character({
		name: "Maila",
		trait: "Gmail",
		personality: "Fleet",
		signature: "Inbox arrival",
		colors: "ef5050 832d40 f8faff",
		face: 10,
		actions: "walk hop catch",
		tap: "excited",
		badge: ".vv./.vv.",
		design: "Red fold",
		motion: "A letter drops into the envelope and the flap closes",
		gear: [
			[11, 5, ".k.......k/krk.....krk/krrk...krrk/krwrkkkrwrk/krwwrrrwwrk/krwwwwwwwrk/.kkkkkkkkk"],
			[5, 11, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			put(13, Math.min(7, Math.floor(f / 3) + 1), "wwwww/wuuuw/wwwww");
			if (f > 18) put(12, 6, "rrrrrrr/.rrrrr/..rrr/...r");
		},
	}),
	character({
		name: "Prota",
		trait: "Proton Mail",
		personality: "Alert",
		signature: "Encrypted seal",
		colors: "9974da 573f86 c3ff92",
		face: 10,
		actions: "look nod catch",
		tap: "shy",
		badge: "v.v./vvvv",
		design: "Locked fold",
		motion: "Seals a message with a closing padlock",
		gear: [
			[12, 5, ".kkkkkkk/kvvvvvvvk/kuvkkkvuk/kuuvvvuuk/kuuuvuuuk/.kuuuuuk/..kkkkk"],
			[5, 12, ".kkk/kyayk/kayak/kaaak/.kdk/..k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(14, 3 + Math.floor(pulse / 2), f < 15 ? "bbb/b/b" : "bbb/b.b/b.b");
			put(13, 7, "vvvvv/vvwvv/vvwvv");
		},
	}),
	character({
		name: "Threema",
		trait: "Threema",
		personality: "Thorough",
		signature: "Verification lights",
		colors: "67bf52 3e6541 ffdca1",
		face: 2,
		actions: "debug nod shake",
		tap: "wink",
		badge: "v..v/vvvv",
		design: "Grass lock crest with dot details",
		motion: "Locks the shackle then lights three identity dots",
		gear: [
			[11, 4, "...kkkk/..kbbbbk/.kbkkkkbk/.kbkkkkbk/kaaaaaaaak/kaaakkaaak/kaaakkaaak/.kkk..kkk"],
			[5, 13, ".k.k/krkgk/kykuk/.k.k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(13, 3 + Math.floor(pulse / 2), "bbbb/b..b/b..b");
			for (let i = 0; i < Math.min(3, 1 + Math.floor(f / 10)); i++) put(11 + 4 * i, 11, "gg/gg");
		},
	}),
	character({
		name: "Wire",
		trait: "Wire messenger",
		personality: "Creative",
		signature: "Wire messenger sway",
		colors: "b5c6cc 65697f ffdca1",
		face: 5,
		actions: "type debug stretch",
		tap: "wink",
		badge: "vv.v/v.vv",
		design: "Crossed wires",
		motion: "Sways beneath a drifting wave",
		gear: [
			[11, 5, ".k...k...k/kwkkkwkkkwk/kwkwkwkwkwk/.kwkwkwkwk/.kwkkkwkwk/..kwwwk.k/...kkk"],
			[5, 8, ".kkk/kwwwk/kwkwk/kwwk/.kwk/..k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.25)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.3 + i)),
					1 + i * 3 + beat,
					i === 0 ? ".mm/uu" : "m/m",
				);
		},
	}),
	character({
		name: "Liney",
		trait: "LINE messenger",
		personality: "Brave",
		signature: "LINE messenger hop",
		colors: "a4d744 5d723a c3ff92",
		face: 5,
		actions: "proud shake stretch",
		tap: "excited",
		badge: "vv../vvv.",
		design: "Green chat",
		motion: "Bounces alongside a bouncing word",
		gear: [
			[11, 4, "..kkkkkk/.kggggggk/kgwwwwwwgk/kgwggggwgk/kgwwwwwwgk/.kggggggk/..kgkkkk/...k"],
			[5, 9, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(3 + Math.floor(f * 0.6), 11 - Math.round(10 * Math.abs(Math.sin(f * 0.16))), "ww/w.w");
			put(3 + (f % 6), 13 - beat, "w..w", true);
		},
	}),
	character({
		name: "Vibra",
		trait: "Viber",
		personality: "Investigative",
		signature: "Viber trill",
		colors: "d889b8 774a75 fff27c",
		face: 14,
		actions: "inspect look walk",
		tap: "wink",
		badge: ".vvv/..vv",
		design: "Purple receiver",
		motion: "Sends up a sequence of note shapes",
		gear: [
			[11, 5, "..kkk...k/.kvvvkkkvk/kvwwvkvkvk/kvwvvkkkvk/kvvwvvwwvk/.kvvwwvvk/..kkkkkk"],
			[5, 7, "..k/.kyk/kayak/.kyk/.kak/..k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++) put(5 + 7 * i + beat, 10 - ((f + i * 4) % 11), ".yy/.y/yy");
		},
	}),
	character({
		name: "Jitsi",
		trait: "Jitsi Meet",
		personality: "Outgoing",
		signature: "Jitsi Meet pulse",
		colors: "7792ac 464e6f fff27c",
		face: 11,
		actions: "hop walk wave",
		tap: "wave",
		badge: "vvv./v.v.",
		design: "Loop call",
		motion: "Sends a wave of call shapes across the crest",
		gear: [
			[12, 5, "...kkk/..kuuuk/.kuwuwuk/kuwkkkwuk/kukuuukuk/.kukkkuk/..k...k"],
			[4, 5, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 8; i++)
				put(
					4 + 3 * i,
					6 + Math.round(4 * Math.sin(f * 0.21 + i * 0.8)),
					i % 3 ? "m/m" : "m/.m/.mm",
				);
		},
	}),
	character({
		name: "Zuli",
		trait: "Zulip",
		personality: "Persistent",
		signature: "Zulip split",
		colors: "34b9be 246278 fff27c",
		face: 8,
		actions: "walk proud dance",
		tap: "excited",
		badge: ".v.v/.vvv",
		design: "Teal zigzag crest with speech details",
		motion: "Breaks a chat into two halves",
		gear: [
			[10, 5, ".kkkkkkkkk/kaaaaaaaaak/.kkkkkaaak/..kkaaakk/.kaaakkkkk/kaaaaaaaaak/.kkkkkkkkk"],
			[5, 6, ".kkk/kwwwk/kwkwk/kwwk/.kwk/..k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(12 - pulse * 2, 8 - beat, "mmm/mwm/.m", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "mm", true);
		},
	}),
];
