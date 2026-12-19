import { character } from "../shared/character.js";
export const wonders = [
	character({
		name: "Giza",
		trait: "Great Pyramid",
		personality: "Softhearted",
		signature: "Great Pyramid shine",
		colors: "e7ba72 7f6351 fff27c",
		face: 9,
		actions: "love wave catch",
		tap: "love",
		badge: "v..v/ovvo",
		design: "Sand pyramid crest with step details",
		motion: "Lights four sun shapes in sequence",
		gear: [
			[
				9,
				4,
				"......k/.....kyk/....kyyyk/...kaaayyk/..kaaaaayyk/.kaaaaaaayyk/kaaaaaaaaayyk/.kkkkkkkkkkk",
			],
			[5, 13, "...k/..kbk/.kbbk/kbbbk/.kkk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? ".y/yhy/.y" : t < 23 ? "y..y/.y" : "y");
			}
		},
	}),
	character({
		name: "Babyl",
		trait: "Hanging Gardens",
		personality: "Generous",
		signature: "Babyl’s flower rise",
		colors: "67bf52 3e6541 fff27c",
		face: 6,
		actions: "wave catch sit",
		tap: "wave",
		badge: ".vv./vvvo",
		design: "Hanging vines",
		motion: "Raises three flower shapes in staggered columns",
		gear: [
			[10, 5, ".....kkk/....kgggk/...kgggttk/..kggttgtk/.kggttggggk/kgggttttttgk/.kkkkkkkkkk"],
			[5, 6, ".kk/kggk/.kggk/.kgk/kggk/.kgk/..k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 4) % 12), i === 1 ? ".p/pyp/.p" : "p/p");
		},
	}),
	character({
		name: "Colos",
		trait: "Colossus of Rhodes",
		personality: "Steady",
		signature: "Colos’s flame shine",
		colors: "cc9150 714e40 ffdca1",
		face: 4,
		actions: "look inspect stretch",
		tap: "shy",
		badge: "vovo/ovov",
		design: "Bronze torch crest with crown details",
		motion: "Lights four flame shapes in sequence",
		gear: [
			[12, 3, "...k/..kok/.kyryk/kroyyok/.kyyok/..kttk/..kttk/..kttk/...kk"],
			[5, 11, ".k.k/kykyk/kyyyk/kywyk/ktaak/.kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? ".r/oyo/.y" : t < 23 ? "r..r/.r" : "r");
			}
		},
	}),
	character({
		name: "Pharo",
		trait: "Lighthouse of Alexandria",
		personality: "Cautious",
		signature: "Harbor signal",
		colors: "f3cd95 856d63 89fff2",
		face: 6,
		actions: "inspect type sit",
		tap: "shy",
		badge: "vvv./..vv",
		design: "Lighthouse beacon",
		motion: "Sweeps a widening beam above the harbor",
		gear: [
			[12, 3, "....k/...kyk/..kyyyk/..kwwwk/..ktwtk/..kwwwk/.kwwwwwk/.ktttttk/..kkkkk"],
			[5, 12, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 12; i++)
				put(15 + Math.round(i * Math.cos(f * 0.17)), 4 + Math.floor(i / 4), i < 6 ? "y" : "yw/y");
		},
	}),
	character({
		name: "Maus",
		trait: "Mausoleum at Halicarnassus",
		personality: "Alert",
		signature: "Maus’s star rise",
		colors: "dceaf4 797b93 89fff2",
		face: 2,
		actions: "look nod shake",
		tap: "shy",
		badge: "v..v/.vv.",
		design: "Stepped mausoleum",
		motion: "Raises three star shapes in staggered columns",
		gear: [
			[
				11,
				3,
				"....kk/...kbbk/..kbbbbk/.kbbbbbbk/kbbbbbbbbk/.kbbwwbbk/.kbbbbbbk/kssssssssk/.kkkkkkkk",
			],
			[5, 12, "...k/..kbk/.kbbk/kbbbk/.kkk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.29)), -beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 5) % 12), i === 1 ? ".h/yhy/.h" : "h/h");
		},
	}),
	character({
		name: "Artem",
		trait: "Temple of Artemis",
		personality: "Regal",
		signature: "Artem’s moon fan",
		colors: "81d6ec 4b718f fff27c",
		face: 11,
		actions: "proud wave hop",
		tap: "wave",
		badge: "vvvv/v..v",
		design: "Marble colonnade",
		motion: "Fans out paired moon shapes",
		gear: [
			[
				11,
				3,
				".....k/....kwk/...kwwwk/..kwwwwwk/.kwwwwwwwk/kwwwwwwwwwk/kwkwkwkwkwk/kwwwwwwwwwk/.kkkkkkkkk",
			],
			[4, 5, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), beat);
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? ".y/y/y/.y" : "y/y",
					true,
				);
		},
	}),
	character({
		name: "Olym",
		trait: "Statue of Zeus",
		personality: "Brave",
		signature: "Statue of Zeus strike",
		colors: "ffc745 8b693a ffdca1",
		face: 1,
		actions: "proud shake inspect",
		tap: "excited",
		badge: ".vv./v..v",
		design: "Gold throne crest with wing details",
		motion: "Strikes down with a bolt and sends out sparks",
		gear: [
			[
				10,
				4,
				".kk......kk/kyykkkkkkyyk/kyaaaaaaaayk/kyayyyyyyayk/kyykkkkkkyyk/kyyyyyyyyyyk/.ktkkkkkktk/..k......k",
			],
			[4, 12, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			const y = Math.min(9, f % 17);
			put(14, y, ".y/yy/y");
			if (y > 6) put(6 + beat, 10 - (f % 4), "y.y/..y", true);
		},
	}),
	character({
		name: "Petra",
		trait: "Petra Treasury",
		personality: "Lightfooted",
		signature: "Petra Treasury open",
		colors: "fb7460 893f48 c3ff92",
		face: 14,
		actions: "hop stretch walk",
		tap: "dance",
		badge: "vv../..vv",
		design: "Sandstone treasury",
		motion: "Fans out paired gem shapes",
		gear: [
			[
				11,
				3,
				"....k.k/...ktktk/..kktttkk/.kttktkttk/ktttttttttk/ktktkkktktk/ktktksktktk/ktttttttttk/.kkkkkkkkk",
			],
			[5, 11, ".kkk/kyyyk/kbwbk/kbwbk/kbwbk/kyyyk/.kkk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? ".y/yhy/.y" : "y/y",
					true,
				);
		},
	}),
	character({
		name: "Machu",
		trait: "Machu Picchu",
		personality: "Persistent",
		signature: "Machu Picchu climb",
		colors: "91a85b 535a45 f8faff",
		face: 12,
		actions: "walk proud wave",
		tap: "excited",
		badge: "v.v./.v.v",
		design: "Ridge ruins",
		motion: "Climbs a staircase of cloud marks",
		gear: [
			[
				10,
				4,
				".......k/...k..kgk/..kgkkgggk/.kggggtgggk/kgggtbbttggk/.kgtttbbbtk/.kbbbtbbbk/..kkkkkkk",
			],
			[5, 8, "...k/..kbk/.kbbk/kbbbk/.kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(6 + 2 * i, 11 - i, i === Math.floor(f / 5) ? ".ww/wwww" : "ww");
		},
	}),
	character({
		name: "Anko",
		trait: "Angkor Wat",
		personality: "Thorough",
		signature: "Angkor Wat rise",
		colors: "ffa626 8b592a c3ff92",
		face: 1,
		actions: "debug nod inspect",
		tap: "wink",
		badge: "vvv./.vvv",
		design: "Lotus towers",
		motion: "Raises three lotus shapes in staggered columns",
		gear: [
			[
				11,
				3,
				".....k/....ktk/...kklkk/..ktktktk/.kkltttlkk/ktkttlttktk/kttltttlttk/ktltltltltk/.kkkkkkkkk",
			],
			[4, 6, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 7) % 12), i === 1 ? "p.p/ppp" : "p/p");
		},
	}),
	character({
		name: "Chichen",
		trait: "El Castillo",
		personality: "Mischievous",
		signature: "Stair shadow",
		colors: "36b68c 25615e 89fff2",
		face: 2,
		actions: "dance hop look",
		tap: "dance",
		badge: ".v../vvv.",
		design: "Pyramid stairway",
		motion: "A stepped serpent shadow descends the pyramid",
		gear: [
			[
				10,
				4,
				".....kkk/....ktttk/...ktttttk/...kttwttk/..ktttwtttk/.kttttwttttk/ktttttwtttttk/.kkkkkkkkkkk",
			],
			[4, 6, ".k..k/ktkktk/ktktk/ktktk/.kttk/..ktk/..ktk/..kaak/...kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i < 6; i++) put(16 - i, 4 + i, "s");
			put(16 - Math.floor(f / 6), 4 + Math.floor(f / 6), beat ? "gg/yg/r" : "gy/gg");
		},
	}),
	character({
		name: "Romo",
		trait: "Colosseum",
		personality: "Sociable",
		signature: "Colosseum wave",
		colors: "e7ba72 7f6351 c3ff92",
		face: 15,
		actions: "love dance type",
		tap: "love",
		badge: ".v.v/v.v.",
		design: "Sand arena crest with crack details",
		motion: "Sends a wave of flag shapes across the crest",
		gear: [
			[
				9,
				5,
				"...kkkkkkkkkk/..kaaaaaaaaaak/.kaykaykaykayk/kaaaaaaaaaaaak/kaykaykaykayak/kaaaaaaaaaaaak/.kkkkkkkkkkkk",
			],
			[4, 8, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.32 + i * 0.8)), i % 3 ? "r/r" : "ryr/r/r");
		},
	}),
	character({
		name: "Taja",
		trait: "Taj Mahal",
		personality: "Intrepid",
		signature: "Taj Mahal bloom",
		colors: "dceaf4 797b93 f8faff",
		face: 4,
		actions: "shake hop nod",
		tap: "excited",
		badge: ".vv./.vv.",
		design: "Snow dome crest with pin details",
		motion: "Bursts into a rotating ring of flower shapes",
		gear: [
			[
				10,
				3,
				".....k/....kyk/...kkakk/..kaaaaak/.kaaawaaak/kaaawwaaaak/kaaaaaaaaak/ktttttttttk/.kkkkkkkkk",
			],
			[4, 7, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 5; i++) {
				const a = f * 0.07 + 1.257 * i;
				put(
					14 + Math.round((3 + 2 * pulse) * Math.cos(a)),
					6 + Math.round((1 + pulse) * Math.sin(a)),
					".p/pyp/.p",
				);
			}
		},
	}),
	character({
		name: "Rapa",
		trait: "Rapa Nui moai",
		personality: "Cheerful",
		signature: "Rapa Nui moai nod",
		colors: "7792ac 464e6f c3ff92",
		face: 0,
		actions: "dance wave wink",
		tap: "dance",
		badge: "v.v./vvvv",
		design: "Projecting stone nose",
		motion: "Bobs to the beat of paired stone marks",
		gear: [
			[13, 3, "...kkk/..kbbbk/..kbbbk/.ksssbk/kbbbbsk/.kkbbsk/.kssbsk/..kbbbk/...kkk"],
			[5, 8, "..k/.kak/.kaak/kappk/kapak/kaddk/.kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), Math.floor(pulse / 2));
			put(2 + beat, 3 + (Math.floor(f / 7) % 5), "bb/bs", true);
			put(9, 3 + beat, "y.y/y.y", true);
		},
	}),
	character({
		name: "Wallis",
		trait: "Great Wall",
		personality: "Outgoing",
		signature: "Great Wall trail",
		colors: "d85b43 773239 fff27c",
		face: 4,
		actions: "hop walk nod",
		tap: "wave",
		badge: "v..v/vvvv",
		design: "Winding ramparts",
		motion: "Leaves a winding flag trail",
		gear: [
			[
				8,
				5,
				".kk.k.......k.k/kttktk.....ktktk/ktttttkk.kkttttk/.kttttttktttttk/.kttkkttttkkttk/.kttk.kttk.kttk/..kk...kk...kk",
			],
			[5, 8, ".kkk/ktttk/kbbbk/kttbk/kbbbk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.22)), beat);
			for (let i = 0; i < 4; i++)
				put(
					2 + ((f + 6 * i) % 25),
					3 + Math.round(2 * Math.sin(f * 0.31 + i)) + 2 * i,
					i === 0 ? "ryr/r/r" : "rr",
				);
		},
	}),
	character({
		name: "Henga",
		trait: "Stonehenge",
		personality: "Creative",
		signature: "Stonehenge scan",
		colors: "95aec3 555d7a c3ff92",
		face: 11,
		actions: "type debug hop",
		tap: "wink",
		badge: "vv.v/v.vv",
		design: "Standing stones",
		motion: "Sweeps a beam across a sun",
		gear: [
			[11, 5, ".kkkkk.kkk/kbbbbbkbbbk/.kbkbkkbkbk/.kbkbkkbkbk/.kbkbkkbkbk/.kbkbkkbkbk/..k.k..k.k"],
			[4, 12, ".k.k/kgkgk/kgkggk/kggggk/.kggk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.13)), Math.floor(pulse / 2));
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "y/y/y/y/y/y/y/y");
			put(x - 2, 5 + beat, ".y/yhy/.y");
		},
	}),
	character({
		name: "Boro",
		trait: "Borobudur",
		personality: "Fleet",
		signature: "Borobudur spin",
		colors: "cc9150 714e40 ffdca1",
		face: 10,
		actions: "walk hop catch",
		tap: "excited",
		badge: "vv../vvv.",
		design: "Perforated stupa",
		motion: "Traces a spiral with a bell at its tip",
		gear: [
			[11, 4, ".....k/....kbk/...kbbbk/..kbsbsbk/.kbbsbsbbk/kbbbbbbbbbk/kssbbbbbssk/.kkkkkkkkk"],
			[5, 12, "...k/..kbk/.kbbk/kbbbk/.kkk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.12)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.32 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "y" : ".y/yyy/.t",
				);
			}
		},
	}),
	character({
		name: "Bana",
		trait: "Banaue rice terraces",
		personality: "Investigative",
		signature: "Bana’s drop flow",
		colors: "a4d744 5d723a fff27c",
		face: 2,
		actions: "inspect look shake",
		tap: "wink",
		badge: ".vvv/..vv",
		design: "Flooded terraces",
		motion: "Winds a drop through a wave",
		gear: [
			[
				11,
				4,
				"......kkkk/...kkkggguk/..kggguuuuk/.kguggggggk/kgguuugggk/kuuuggggggk/kgggggggttk/.kkkkkkkkk",
			],
			[5, 7, ".kk/kggk/.kggk/.kgk/kggk/.kgk/..k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.14)), beat);
			for (let i = 0; i < 10; i++)
				put(
					4 + 2 * i,
					6 + Math.round(4 * Math.sin(f * 0.25 + i * 0.5)),
					i === 9 ? ".u/mhm/.u" : "uu",
				);
		},
	}),
	character({
		name: "Alba",
		trait: "Alhambra tilework",
		personality: "Reflective",
		signature: "Alba’s tile build",
		colors: "34b9be 246278 c3ff92",
		face: 10,
		actions: "sit look catch",
		tap: "love",
		badge: "vvv./v.v.",
		design: "Tiled arch",
		motion: "Stacks tile shapes in two rows",
		gear: [
			[
				10,
				5,
				"..kkk.k.kkk/.kuyukwkuyuk/kuyuyuwuyuyuk/kuyywkkkwyyuk/kuywk...kwyuk/kuuwk...kwuuk/.kkk.....kkk",
			],
			[5, 13, "..k/.kyk/kyhyk/.kyk/.kdk/..k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, "ww/wu");
		},
	}),
	character({
		name: "Zigga",
		trait: "Ziggurat of Ur",
		personality: "Imaginative",
		signature: "Ziggurat of Ur ascend",
		colors: "c97848 70413c c3ff92",
		face: 2,
		actions: "nap stretch shake",
		tap: "shy",
		badge: ".v.v/.vvv",
		design: "Brick ziggurat",
		motion: "Climbs a staircase of torch marks",
		gear: [
			[
				9,
				5,
				".....kkkk/....kttttk/...kttttttk/..kttlttttlk/.kttlttttttlk/kttlttttttttlk/.kkkkkkkkkkkk",
			],
			[5, 13, ".kkk/kyyyk/kbwbk/kbwbk/kbwbk/kyyyk/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(6 + 2 * i, 11 - i, i === Math.floor(f / 5) ? "o/y/t" : "oo");
		},
	}),
];
