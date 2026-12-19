import { character } from "../shared/character.js";
export const volcanoes = [
	character({
		name: "Ashi",
		trait: "Ash plume",
		personality: "Generous",
		signature: "Ash column",
		colors: "9e9eaa 5a556e f8faff",
		face: 3,
		actions: "wave catch look",
		tap: "wave",
		badge: "v..v/ovvo",
		design: "Vertical ash column",
		motion: "An ash plume rises then bends in the wind",
		gear: [
			[
				11,
				4,
				"....kkkkk/...ksssssk/..kbbbssssk/.kbbbsssbbk/..kksbskkk/...kbskk/..ktttttk/...kkkkk",
			],
			[5, 9, "..k/.kbk/kbkk/.kbbk/..kbk/...k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i <= pulse * 2; i++)
				put(14 + Math.floor((i * i) / 11), 10 - i, i % 2 ? "bssb" : "sbb");
			put(17 + pulse, 3 + (f % 4), "b.s/.b");
		},
	}),
	character({
		name: "Lavi",
		trait: "Lava fountain",
		personality: "Intrepid",
		signature: "Lava jet",
		colors: "ef5050 832d40 89fff2",
		face: 8,
		actions: "shake hop dance",
		tap: "excited",
		badge: ".vv./vvvo",
		design: "Red volcano crest with flame details",
		motion: "Shoots molten droplets from the vent in staggered arcs",
		gear: [
			[9, 5, "....kkk/...krorkk/...kaaaaak/..kaaryaaak/.kaaaaraaaak/kaaaaaraaaaak/.kkkkkkkkkkk"],
			[5, 10, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 5; i++) {
				const t = (f + i * 3) % 16;
				put(
					15 + Math.round((i - 2) * t * 0.35),
					6 - Math.round(5 * Math.sin(t * 0.196)) + Math.floor((t * t) / 31),
					"y/o",
				);
			}
		},
	}),
	character({
		name: "Calda",
		trait: "Caldera lake",
		personality: "Reflective",
		signature: "Caldera lake sway",
		colors: "34b9be 246278 f8faff",
		face: 11,
		actions: "sit look hop",
		tap: "love",
		badge: "vovo/ovov",
		design: "Teal pit crest with ring details",
		motion: "Sways beneath a drifting drop",
		gear: [
			[9, 5, ".kk.......kk/kaak.....kaak/.kaak...kaak/..kaakkkaak/...kaaaaak/...kdddddk/....kkkkk"],
			[4, 8, "..kk/.kyyk/kykkyk/kykkyk/.kyyk/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.19)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.27 + i)),
					1 + i * 3 + beat,
					i === 0 ? ".u/mhm/.u" : "u/u",
				);
		},
	}),
	character({
		name: "Shield",
		trait: "Shield volcano",
		personality: "Mischievous",
		signature: "Slow lava sheet",
		colors: "d85b43 773239 89fff2",
		face: 9,
		actions: "dance hop proud",
		tap: "dance",
		badge: "vvv./..vv",
		design: "Brick hill crest with flame details",
		motion: "Lava fans down both shallow slopes",
		gear: [
			[9, 5, ".....kkk/....kgggk/...kgaaaak/..kgaaaaaak/.kgaaaaaaaak/ktttttttttttk/.kkkkkkkkkkk"],
			[5, 12, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i <= f / 3; i++) put(15 - i, 6 + Math.floor(i / 2), "or", true);
		},
	}),
	character({
		name: "Scoria",
		trait: "Cinder cone",
		personality: "Cheerful",
		signature: "Cinder cone spray",
		colors: "cc9150 714e40 f8faff",
		face: 11,
		actions: "dance wave coffee",
		tap: "dance",
		badge: "v..v/.vv.",
		design: "Scoria cone",
		motion: "Sends rock shapes over two splashing arcs",
		gear: [
			[10, 6, "....kkkk/...kroork/..krtttrrk/.krtttrrrrk/krtrrrrrtttk/.kkkkkkkkkk"],
			[5, 7, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++) {
				const t = (f + 8 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "bs/bb" : "y",
					true,
				);
			}
		},
	}),
	character({
		name: "Pumi",
		trait: "Pumice raft",
		personality: "Regal",
		signature: "Pumice raft bob",
		colors: "f3cd95 856d63 89fff2",
		face: 1,
		actions: "proud wave inspect",
		tap: "wave",
		badge: "vvvv/v..v",
		design: "Cream sponge crest with wave details",
		motion: "Bobs to the beat of paired stone marks",
		gear: [
			[10, 5, "...kkkkkk/..kbbbbbbk/.kbssbbbsbk/kbbbbsbbbbbk/kbsbbbbbssbk/.kbbbbbbbbk/..kkkkkkkk"],
			[5, 9, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			put(2 + beat, 3 + (Math.floor(f / 5) % 5), "bb/bs", true);
			put(9, 3 + beat, "y.y/y.y", true);
		},
	}),
	character({
		name: "Fuma",
		trait: "Fumarole",
		personality: "Softhearted",
		signature: "Fumarole puff",
		colors: "dceaf4 797b93 c3ff92",
		face: 3,
		actions: "love wave look",
		tap: "love",
		badge: ".vv./v..v",
		design: "Snow rocks crest with steam details",
		motion: "Puffs out two steam shapes",
		gear: [
			[9, 6, "....kk/.kkkbbk..kk/kbbkbbkkkaak/kbbbkkaakaaak/kssbbbaaassak/.kkkkkkkkkkk"],
			[6, 9, "..k/.kwk/kwk/.kwk/kwk/.k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, "w/.w/w", true);
			put(6 - pulse, 7 - pulse - beat, "w.w/.w", true);
		},
	}),
	character({
		name: "Pillow",
		trait: "Pillow lava",
		personality: "Steady",
		signature: "Lava crust",
		colors: "525ba8 33326d 89fff2",
		face: 1,
		actions: "look inspect shake",
		tap: "shy",
		badge: "vv../..vv",
		design: "Navy stones crest with wave details",
		motion: "Lobes of molten rock cool from orange to dark grey under water",
		gear: [
			[10, 5, ".....kk/....kaak/...kaaaak/..kbbbbbbk/..kkaaaaaak/.ktttttttttk/..kkkkkkkkk"],
			[5, 11, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i <= f / 7; i++)
				put(6 + i * 3, 9 - (i % 2), f - i * 7 < 9 ? ".o/oyo/rrr" : ".s/sbs/sss");
		},
	}),
	character({
		name: "Obsid",
		trait: "Volcanic glass",
		personality: "Alert",
		signature: "Volcanic glass shine",
		colors: "545976 343153 ffdca1",
		face: 11,
		actions: "look nod hop",
		tap: "shy",
		badge: "v.v./.v.v",
		design: "Ink shard crest with flame details",
		motion: "Lights four ray shapes in sequence",
		gear: [
			[12, 3, ".....k/...kkak/..kaaak/.kaahaak/kaahaaak/.kaaaadk/..kaadk/..kadk/...kk"],
			[5, 13, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "y/.y/..h" : t < 23 ? "y..y/.y" : "y");
			}
		},
	}),
	character({
		name: "Lahar",
		trait: "Volcanic mudflow",
		personality: "Fleet",
		signature: "Lahar’s mud rush",
		colors: "a76c47 5e3b3b c3ff92",
		face: 4,
		actions: "walk hop nod",
		tap: "excited",
		badge: "vvv./.vvv",
		design: "Umber mountain crest with wave details",
		motion: "Dashes through streaks of mud pixels",
		gear: [
			[
				9,
				4,
				"......k/.....kwk/...kkwwwk/..kwbwbbwk/.kwbbbbbbwk/kbbbbbbbbbbk/kaaadddaaaaak/.kkkkkkkkkkk",
			],
			[5, 10, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.2)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(22 - ((f * (i + 1) + 4 * i) % 22), 2 + i * 4 + beat, i ? "yy..y" : "tt/tb");
		},
	}),
	character({
		name: "Maar",
		trait: "Explosion crater",
		personality: "Lightfooted",
		signature: "Maar’s drop splash",
		colors: "428de2 2b4c8a fff27c",
		face: 5,
		actions: "hop stretch sit",
		tap: "dance",
		badge: ".v../vvv.",
		design: "Crater lake",
		motion: "Sends drop shapes over two splashing arcs",
		gear: [
			[11, 5, "...kkkkk/..kgggggk/.kgruuurgk/kgruuuuurgk/krryyyyyrrk/.ktttttttk/..kkkkkkk"],
			[4, 9, ".k.k/kgkgk/kgkggk/kggggk/.kggk/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), beat);
			for (let i = 0; i < 3; i++) {
				const t = (f + 4 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? ".u/mhm/.u" : "u",
					true,
				);
			}
		},
	}),
	character({
		name: "Fiss",
		trait: "Fissure eruption",
		personality: "Persistent",
		signature: "Fiss’s flame split",
		colors: "ef5050 832d40 fff27c",
		face: 3,
		actions: "walk proud look",
		tap: "excited",
		badge: ".v.v/v.v.",
		design: "Red crack crest with spike details",
		motion: "Breaks a flame into two halves",
		gear: [
			[11, 5, ".kkkkkkkk/ktttyttttk/kttytttttk/ktttyytttk/kttttytttk/ktttyttttk/.kkkkkkkk"],
			[5, 7, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(12 - pulse * 2, 8 - beat, ".r/oyo/.y", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "rr", true);
		},
	}),
	character({
		name: "Tube",
		trait: "Lava tube",
		personality: "Brave",
		signature: "Underground flow",
		colors: "fe893c 8b4a36 fff27c",
		face: 4,
		actions: "proud shake nod",
		tap: "excited",
		badge: ".vv./.vv.",
		design: "Orange cave crest with pipe details",
		motion: "A bright pulse travels through a dark lava tunnel",
		gear: [
			[10, 7, "....kkkkk/...kaaaaak/..kaaassaak/.kaaskkkkk/..kkk"],
			[5, 8, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, 0);
			put(6, 9, "ssssssssssssssssssss");
			put(5 + Math.floor(f * 0.48), 8, "royyo");
			put(9 + pulse, 4 + beat, "o/.r");
		},
	}),
	character({
		name: "Domi",
		trait: "Lava dome",
		personality: "Cautious",
		signature: "Lava dome swell",
		colors: "fb7460 893f48 c3ff92",
		face: 7,
		actions: "inspect type love",
		tap: "shy",
		badge: "v.v./vvvv",
		design: "Lava dome",
		motion: "Puffs out two flare shapes",
		gear: [
			[11, 5, "....kkk/...koook/..korrrrk/.krroorrrk/.krrororrk/ktttttttttk/.kkkkkkkkk"],
			[4, 12, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, ".o/yhy/.o", true);
			put(6 - pulse, 7 - pulse - beat, "o.o/.o", true);
		},
	}),
	character({
		name: "Bombal",
		trait: "Volcanic bomb",
		personality: "Outgoing",
		signature: "Volcanic bomb toss",
		colors: "c97848 70413c f8faff",
		face: 13,
		actions: "hop walk type",
		tap: "wave",
		badge: "v..v/vvvv",
		design: "Sienna rock crest with flame details",
		motion: "Tosses a rock over the crest",
		gear: [
			[10, 5, ".....kkk/...kkbbbk/..kbbbbsk/.kbbaabbsk/kbaaaaabssk/.ksssssskk/..kkkkkk"],
			[5, 7, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.round(Math.sin(f * 0.38)));
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), "bs/bb");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "yy");
		},
	}),
	character({
		name: "Teph",
		trait: "Tephra fall",
		personality: "Sociable",
		signature: "Ash fallout",
		colors: "7792ac 464e6f 89fff2",
		face: 9,
		actions: "love dance catch",
		tap: "love",
		badge: "vv.v/v.vv",
		design: "Airborne fragments",
		motion: "Stone fragments fall on either side of the ash column",
		gear: [
			[11, 5, ".k..k..k.k/kskkbkksksk/.kbkkkbk.k/.kksskbkkbk/kbkskksksk/.k.kttttk/....kkkk"],
			[4, 8, "..k/.ktk/kbbbk/kssbbk/.kkkk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(beat, 0);
			for (let i = 0; i < 7; i++) put(4 + i * 3, 2 + ((f + 5 * i) % 12), i % 2 ? "ss" : "b/s");
		},
	}),
	character({
		name: "Surge",
		trait: "Pyroclastic flow",
		personality: "Investigative",
		signature: "Surge’s ash rush",
		colors: "95aec3 555d7a c3ff92",
		face: 14,
		actions: "inspect look walk",
		tap: "wink",
		badge: "vv../vvv.",
		design: "Flank ash flow",
		motion: "Dashes through streaks of ash pixels",
		gear: [
			[10, 5, "...kk/..ksskk/..kssbbkk/.ktrtssbbkk/ktttrtssbbbk/ktttttssssssk/.kkkkkkkkkkk"],
			[5, 10, "..k/.kbk/kbkk/.kbbk/..kbk/...k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.18)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(22 - ((f * (i + 1) + 4 * i) % 22), 2 + i * 4 + beat, i ? "yy..y" : "b..s/.b");
		},
	}),
	character({
		name: "Dike",
		trait: "Magmatic dyke",
		personality: "Thorough",
		signature: "Vertical intrusion",
		colors: "b24d8b 642b5e 89fff2",
		face: 15,
		actions: "debug nod wink",
		tap: "wink",
		badge: ".vvv/..vv",
		design: "Plum layers crest with spike details",
		motion: "Forces a molten seam upward across horizontal layers",
		gear: [
			[
				10,
				5,
				".kkkkkkkkkk/kaaaaaaaaaak/kttttttttttk/kllllllllllk/kaaayyyyaaak/kddddddddddk/.kkkkkkkkkk",
			],
			[5, 7, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(beat, 0);
			for (let i = 0; i <= f / 4; i++) put(14 + Math.floor(i / 2), 11 - i, "ro");
		},
	}),
	character({
		name: "Sill",
		trait: "Magmatic sill",
		personality: "Imaginative",
		signature: "Bedding plane",
		colors: "fe893c 8b4a36 f8faff",
		face: 6,
		actions: "nap stretch sit",
		tap: "shy",
		badge: "vvv./v.v.",
		design: "Horizontal intrusion",
		motion: "Spreads a thin lava seam between two beds of rock",
		gear: [
			[11, 5, ".kkkkkkkkk/kbbbbbbbbbk/ktttttttttk/korooooorok/ktttttttttk/kbbbbbbbbbk/.kkkkkkkkk"],
			[5, 7, "..k/.krk/.krok/kyoyk/.kyk/..k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			const d = Math.floor(f / 3);
			put(15 - d, 7 + beat, "o".repeat(2 * d + 1));
			put(14 + d, 7 + beat, "yy/rr");
		},
	}),
	character({
		name: "Steamy",
		trait: "Steam explosion",
		personality: "Creative",
		signature: "Steamy’s mist puff",
		colors: "81d6ec 4b718f ffdca1",
		face: 9,
		actions: "type debug proud",
		tap: "wink",
		badge: ".v.v/.vvv",
		design: "Steam plume",
		motion: "Puffs out two mist shapes",
		gear: [
			[12, 4, "..kk..kk/.kwwkkwwk/.kwkwwkwk/..kwwwwk/...kuuk/..kttttk/.kttttttk/..kkkkkk"],
			[5, 12, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, ".ww/ww", true);
			put(6 - pulse, 7 - pulse - beat, "w.w/.w", true);
		},
	}),
];
