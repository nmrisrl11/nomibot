import { character } from "../shared/character.js";
export const photography = [
	character({
		name: "Bokeh",
		trait: "Lens bokeh",
		personality: "Imaginative",
		signature: "Lens bokeh drift",
		colors: "d889b8 774a75 f8faff",
		face: 1,
		actions: "nap stretch inspect",
		tap: "shy",
		badge: "v..v/ovvo",
		design: "Soft focus discs",
		motion: "Glides under a drifting dot",
		gear: [
			[11, 5, "....k..k/..kkukkyk/.kpkkkyk.k/kpppkuukkgk/.kpkuuukggk/..k.kuk.kk/.....k"],
			[5, 9, "..k/.kyk/kyhyk/.kyk/.kdk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), Math.round(Math.sin(f * 0.38)));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, "rr/rk");
			put(8 + Math.floor(x / 2), 9 - beat, "rr..r", true);
		},
	}),
	character({
		name: "Shutter",
		trait: "Aperture blades",
		personality: "Steady",
		signature: "Iris stop",
		colors: "7792ac 464e6f f8faff",
		face: 13,
		actions: "look inspect coffee",
		tap: "shy",
		badge: ".vv./vvvo",
		design: "Slate iris crest with blade details",
		motion: "Closes the aperture around a glint and opens it again",
		gear: [
			[11, 4, "...kkkkk/..kaaaaak/.kaadddaak/kaaakkddak/kaddkkaaak/.kadddaak/..kaaaak/...kkkk"],
			[3, 13, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i < 6; i++) {
				const a = i * 1.047 + f * 0.07;
				put(
					15 + Math.round((6 - pulse) * Math.sin(a)),
					7 + Math.round((6 - pulse) * Math.cos(a)),
					"sb/ss",
				);
			}
			if (beat) put(15, 7, "w");
		},
	}),
	character({
		name: "Iso",
		trait: "Sensor gain",
		personality: "Generous",
		signature: "Sensor gain rise",
		colors: "9560cf 553581 f8faff",
		face: 5,
		actions: "wave catch stretch",
		tap: "wave",
		badge: "vovo/ovov",
		design: "Sensor grain",
		motion: "Raises three grain shapes in staggered columns",
		gear: [
			[12, 6, ".kkkkkkk/kswsbssbk/kwbssbswk/kbsswbsbk/kssbbswsk/.kkkkkkk"],
			[5, 8, ".kkk/kyyak/kyyak/.kbdk/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 8) % 12), i === 1 ? "y.h" : "y/y");
		},
	}),
	character({
		name: "Expa",
		trait: "Long exposure",
		personality: "Outgoing",
		signature: "Long exposure trail",
		colors: "525ba8 33326d c3ff92",
		face: 4,
		actions: "hop walk stretch",
		tap: "wave",
		badge: "vvv./..vv",
		design: "Long light trail",
		motion: "Leaves a winding light trail",
		gear: [
			[10, 5, ".....kk/...kkwwk/..kwwkk/...kwwwkkk/.kkkkwwwwwk/kppppppppppk/.kkkkkkkkkk"],
			[4, 7, ".k..k/kakkak/.kaak/kakk/.k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.14)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++)
				put(
					2 + ((f + 6 * i) % 25),
					3 + Math.round(2 * Math.sin(f * 0.33 + i)) + 2 * i,
					i === 0 ? ".h/yhy/.h" : "hh",
				);
		},
	}),
	character({
		name: "Foca",
		trait: "Focus stacking",
		personality: "Alert",
		signature: "Focus stacking scan",
		colors: "34b9be 246278 ffdca1",
		face: 7,
		actions: "look nod love",
		tap: "shy",
		badge: "v..v/.vv.",
		design: "Teal frames crest with glass details",
		motion: "Sweeps a beam across a flower",
		gear: [
			[9, 6, ".kkkkkkkkk/kbbbbbbbbbkk/kbkwwwwwwwwwk/kbkwkkkkkbkwk/kbbwbk...k.k/.kkkk"],
			[3, 10, "...kk/..kwwk/.kwhbwk/kwbbwbk/kwwbbwk/.kwwwk/..kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.19)), -Math.floor(pulse / 2));
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "p/p/p/p/p/p/p/p");
			put(x - 2, 5 + beat, ".p/pyp/.p");
		},
	}),
	character({
		name: "Macro",
		trait: "Macro photography",
		personality: "Investigative",
		signature: "Macro’s bug hover",
		colors: "a4d744 5d723a c3ff92",
		face: 12,
		actions: "inspect look wave",
		tap: "wink",
		badge: "vvvv/v..v",
		design: "Macro barrel",
		motion: "Hovers under a circling bug",
		gear: [
			[11, 5, ".....kkk/....kbbbk/.kkksuuusk/kbbbsubusk/kbbbsuuusk/.kkkkbbbk/.....kkk"],
			[4, 11, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(
				13 + Math.round(10 * Math.sin(f * 0.16)),
				5 + Math.round(3 * Math.sin(f * 0.28)),
				".r/kry/.r",
			);
			put(2, 9 - beat, "r..r/.r", true);
		},
	}),
	character({
		name: "Sepia",
		trait: "Sepia toning",
		personality: "Cautious",
		signature: "Sepia toning soak",
		colors: "e7ba72 7f6351 c3ff92",
		face: 6,
		actions: "inspect type sit",
		tap: "shy",
		badge: ".vv./v..v",
		design: "Brown print",
		motion: "Raises three ink shapes in staggered columns",
		gear: [
			[11, 5, ".kkkkkkkk/kttttttttk/ktlllllltk/ktllyltltk/ktlttttltk/kttttttttk/.kkkkkkkk"],
			[4, 12, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 7) % 12), i === 1 ? "v/vv" : "v/v");
		},
	}),
	character({
		name: "Strobe",
		trait: "Flash synchronization",
		personality: "Sociable",
		signature: "Strobe’s flash pulse",
		colors: "b5c6cc 65697f c3ff92",
		face: 1,
		actions: "love dance inspect",
		tap: "love",
		badge: "vv../..vv",
		design: "Silver flash crest with bolt details",
		motion: "Sends a wave of flash shapes across the crest",
		gear: [
			[11, 4, ".....kk/....kyyk/...kyykkk/..kyyyyyyk/...kkyyyk/...kyykk/..kykk/...k"],
			[5, 11, ".kk/kyyk/.kyk/kyyyk/kykk/.k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(
					4 + 3 * i,
					6 + Math.round(4 * Math.sin(f * 0.23 + i * 0.8)),
					i % 3 ? "h/h" : "h.y/.h/y.h",
				);
		},
	}),
	character({
		name: "Panor",
		trait: "Panorama stitching",
		personality: "Thorough",
		signature: "Panor’s peak sweep",
		colors: "428de2 2b4c8a ffdca1",
		face: 0,
		actions: "debug nod inspect",
		tap: "wink",
		badge: "v.v./.v.v",
		design: "Joined horizon",
		motion: "Sweeps a peak along the rim",
		gear: [
			[10, 6, "...k......k/..kwk.kk.kwk/.kggkkggkkgk/kggggggggggk/kttttttttttk/.kkkkkkkkkk"],
			[5, 10, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.2)), -Math.floor(pulse / 2));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, ".w/ggg");
			put(12 + x, 11, "ww.w..w");
		},
	}),
	character({
		name: "Loupe",
		trait: "Contact sheet",
		personality: "Creative",
		signature: "Contact sheet scan",
		colors: "f3cd95 856d63 ffdca1",
		face: 7,
		actions: "type debug love",
		tap: "wink",
		badge: "vvv./.vvv",
		design: "Contact sheet",
		motion: "Sweeps a beam across a frame",
		gear: [
			[
				11,
				4,
				".k.k.k.k.k/kbkbkbkbkbk/ksssssssssk/ksuusggspsk/ksuusggspsk/ksssssssssk/kbkbkbkbkbk/.k.k.k.k.k",
			],
			[3, 8, "...kk/..kwwk/.kwhbwk/kwbbwbk/kwwbbwk/.kwwwk/..kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.15)), -Math.floor(pulse / 2));
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "y/y/y/y/y/y/y/y");
			put(x - 2, 5 + beat, "bbb/b.b/bbb");
		},
	}),
	character({
		name: "Neg",
		trait: "Negative film",
		personality: "Regal",
		signature: "Negative film open",
		colors: "fe893c 8b4a36 ffdca1",
		face: 0,
		actions: "proud wave wink",
		tap: "wave",
		badge: ".v../vvv.",
		design: "Inverted film",
		motion: "Fans out paired frame shapes",
		gear: [
			[11, 5, "..k.k.k.k/.kwkwkwkwk/kwwwwwwwwwk/kwsvvwvvswk/kwvvvwvvvwk/kwwwwwwwwwk/.kkkkkkkkk"],
			[5, 11, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? "bbb/b.b/bbb" : "y/y",
					true,
				);
		},
	}),
	character({
		name: "Grady",
		trait: "Graduated filter",
		personality: "Reflective",
		signature: "Grady’s sun slide",
		colors: "537be8 33438d c3ff92",
		face: 11,
		actions: "sit look hop",
		tap: "love",
		badge: ".v.v/v.v.",
		design: "Graduated filter",
		motion: "Sweeps a sun along the rim",
		gear: [
			[11, 6, ".kkkkkkkk/kssssssssk/kbbbbbbbbk/kuuuuuuuuk/kwwwwwwwwk/.kkkkkkkk"],
			[3, 13, "...kk/..kwwk/.kwhbwk/kwbbwbk/kwwbbwk/.kwwwk/..kkk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.13)), Math.floor(pulse / 2));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, ".y/yhy/.y");
			put(12 + x, 11, "yy.y..y");
		},
	}),
	character({
		name: "Polar",
		trait: "Polarizing filter",
		personality: "Mischievous",
		signature: "Polar’s beam spin",
		colors: "34b9be 246278 fff27c",
		face: 14,
		actions: "dance hop walk",
		tap: "dance",
		badge: ".vv./.vv.",
		design: "Polarizer ring",
		motion: "Traces a spiral with a beam at its tip",
		gear: [
			[11, 4, "....kkk/...ksssk/..ksuuusk/.ksuuuwusk/.ksuuwuusk/..kswuusk/...ksssk/....kkk"],
			[4, 10, "..kk/.kyyk/kykkyk/kykkyk/.kyyk/..kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.16)), beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.28 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "y" : "yh/y",
				);
			}
		},
	}),
	character({
		name: "Opto",
		trait: "Pinhole projection",
		personality: "Softhearted",
		signature: "Opto’s sun in",
		colors: "545976 343153 c3ff92",
		face: 12,
		actions: "love wave coffee",
		tap: "love",
		badge: "v.v./vvvv",
		design: "Pinhole box",
		motion: "Pulls two sun shapes together",
		gear: [
			[11, 5, ".kkkkkkkk/kssssssssk/kskkkkkksk/ksk.kwkksk/kskkkkkksk/kssssssssk/.kkkkkkkk"],
			[5, 7, "..kk/.kaak/kakak/.kaak/..kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.29)), Math.floor(pulse / 2));
			put(2 + 2 * pulse, 6 + beat, ".y/yhy/.y", true);
			if (pulse > 2) put(12, 3 + (f % 3), "y.y.y.y");
		},
	}),
	character({
		name: "Tripod",
		trait: "Tripod leveling",
		personality: "Brave",
		signature: "Bubble center",
		colors: "95aec3 555d7a 89fff2",
		face: 10,
		actions: "proud shake hop",
		tap: "excited",
		badge: "v..v/vvvv",
		design: "Leveling tripod",
		motion: "Tilts toward level until the bubble rests between the marks",
		gear: [
			[11, 5, ".kkkkkkkkk/kbbbbbbbbbk/.kkkssskkk/..ksksksk/.kskkskksk/ksk.ksk.ksk/.k...k...k"],
			[3, 8, "...k/..kak/..kak/.kakak/.kakkak/kak.kak/kak.kak/.k...k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(8, 3, "ggggggwgwggggggg/ggggggwgwggggggg");
			put(8 + Math.min(7, Math.floor(f / 3)), 3, "ww");
		},
	}),
	character({
		name: "Luma",
		trait: "Histogram exposure",
		personality: "Fleet",
		signature: "Exposure sweep",
		colors: "ffa626 8b592a f8faff",
		face: 13,
		actions: "walk hop coffee",
		tap: "excited",
		badge: "vv.v/v.vv",
		design: "Exposure graph",
		motion: "Slides the histogram peak from shadows to highlights",
		gear: [
			[11, 5, "...k..k/..kwkkwk/..kwkwwk/.kwwkwwkk/.kwwkwwwwk/kwwwwwwwwk/.kkkkkkkk"],
			[3, 9, "...kk/..kwwk/.kwhbwk/kwbbwbk/kwwbbwk/.kwwwk/..kkk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			for (let i = 0; i < 12; i++) {
				const h = 6 - Math.abs(i - Math.floor(f / 3));
				for (let j = 0; j < h; j++) put(10 + i, 9 - j, i < 6 ? "u" : "y");
			}
		},
	}),
	character({
		name: "Croppa",
		trait: "Image cropping",
		personality: "Lightfooted",
		signature: "Image cropping close",
		colors: "67bf52 3e6541 c3ff92",
		face: 1,
		actions: "hop stretch inspect",
		tap: "dance",
		badge: "vv../vvv.",
		design: "Grass corners crest with blade details",
		motion: "Closes in from both sides with frame marks",
		gear: [
			[
				9,
				4,
				".kkk....kkk/kaaak..kaaak/kakk....kkak/kak......kak/.k........k/kakk....kkak/kaaak..kaaak/.kkk....kkk",
			],
			[3, 8, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.floor(pulse / 2));
			put(3 + pulse, 3 + beat, "bbb/b.b/bbb", true);
			for (let i = 0; i < pulse; i++) put(4 + i * 2, 8 + beat, "yy/yy/yy", true);
		},
	}),
	character({
		name: "Tilta",
		trait: "Tilt shift lens",
		personality: "Cheerful",
		signature: "Tilta’s tower sway",
		colors: "9974da 573f86 fff27c",
		face: 4,
		actions: "dance wave nod",
		tap: "dance",
		badge: ".vvv/..vv",
		design: "Tilted bellows",
		motion: "Sways beneath a tilted tower",
		gear: [
			[11, 4, "....kkkkk/...ksssssk/..ksbuubsk/..ksuuubsk/..ksssssk/.ksbsbsbk/ksbsbsbk/.kkkkkk"],
			[5, 10, ".kk/kbbk/kbk/kbbk/.kkbk/...k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.22)), beat);
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.26 + i)),
					1 + i * 3 + beat,
					i === 0 ? "bb/by/bb" : "y/y",
				);
		},
	}),
	character({
		name: "Cyan",
		trait: "Cyanotype printing",
		personality: "Persistent",
		signature: "Cyan’s leaf shine",
		colors: "537be8 33438d fff27c",
		face: 3,
		actions: "walk proud look",
		tap: "excited",
		badge: "vvv./v.v.",
		design: "Cyanotype fern",
		motion: "Lights four leaf shapes in sequence",
		gear: [
			[12, 4, ".kkkkkkk/kuuuuuuuk/kuuwuwuuk/kuuwwwuuk/kuwuwwuuk/kuuuuwuuk/kuuuuuuuk/.kkkkkkk"],
			[4, 10, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? ".gg/gyg/gg" : t < 23 ? "g..g/.g" : "g");
			}
		},
	}),
	character({
		name: "Kelva",
		trait: "White balance",
		personality: "Intrepid",
		signature: "White balance wave",
		colors: "dceaf4 797b93 f8faff",
		face: 13,
		actions: "shake hop coffee",
		tap: "excited",
		badge: ".v.v/.vvv",
		design: "Warm and cool swatches",
		motion: "Sends a wave of tile shapes across the crest",
		gear: [
			[11, 7, ".kkkkkkkkk/kyyywwwuuuk/kyyywwwuuuk/kyyywwwuuuk/.kkkkkkkkk"],
			[5, 7, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(Math.round(Math.sin(f * 0.32)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.29 + i * 0.8)), i % 3 ? "w/w" : "ww/wu");
		},
	}),
];
