import { character } from "../shared/character.js";
export const professions = [
	character({
		name: "Hem",
		trait: "Tailoring",
		personality: "Meticulous",
		signature: "Baste stitch",
		colors: "65d8cf 2d7186 fffbdc",
		face: 0,
		actions: "inspect type sit",
		tap: "shy",
		badge: "w..w/owwo",
		design: "Teal lapel and a long needle",
		motion: "Pulls a contrasting running stitch across a seam",
		gear: [
			[
				5,
				2,
				".kkk.............kkk/kmmmk...........kmmmk/kmwmmk.........kmmwmk/kmmwmmk.......kmmwmmk/kmmmwmmk.....kmmwmmmk/kmmmmwmmk...kmmwmmmmk/kmmmmmwmmk.kmmwmmmmmk/kmmmmmmwmmkmmwmmmmmmk/kmmmmmmmmmmmmmmmmmmmk/.kkkkkkkkkkkkkkkkkkk",
			],
			[4, 10, ".kkk/kmwwk/.kmmk/.kwmk/..kk", true],
		],
		animate({ f, beat, put }) {
			const x = Math.floor(f / 2);
			for (let i = 0; i < x; i += 3) put(6 + i, 8, "yy");
			put(5 + x, 4 + beat, "..h/.hh/hb/h");
		},
	}),
	character({
		name: "Api",
		trait: "Beekeeping",
		personality: "Gentle",
		signature: "Queen check",
		colors: "f6bc43 b45a34 fff8c6",
		face: 13,
		actions: "look catch wave",
		tap: "love",
		badge: ".ww./wwwo",
		design: "Mesh veil and a wooden hive frame",
		motion: "Lifts a frame as a bee circles the edge",
		gear: [
			[
				5,
				1,
				"..kkkkkkkkkkkkkkkkkk/.kyyyyyyyyyyyyyyyyyyk/kyyyyyyyyyyyyyyyyyyyyk/.kbwbwbwbwbwbwbwbwbwk/.kwbwbwbwbwbwbwbwbwbk/.kbwbwbwbwbwbwbwbwbwk/.kwbwbwbwbwbwbwbwbwbk/.kttttttttttttttttttk/..kkkkkkkkkkkkkkkkkk",
			],
			[5, 9, ".kkkk/kttttk/.kybwk/.kbkwk/..k.k", true],
		],
		animate({ f, pulse, beat, put }) {
			put(10, 8 - pulse, "tttttttttt/tyoyoyoyot/toyoyoyoyt/tttttttttt");
			put(14 + Math.round(10 * Math.sin(f * 0.19)), 3 + beat, "w.w/yky");
		},
	}),
	character({
		name: "Morty",
		trait: "Bricklaying",
		personality: "Dependable",
		signature: "Mortar course",
		colors: "dd8555 88394b ffd765",
		face: 2,
		actions: "proud nod stretch",
		tap: "wave",
		badge: "wowo/owow",
		design: "Staggered brick wall and silver trowel",
		motion: "Spreads mortar and fits the final bricks",
		gear: [
			[
				4,
				5,
				".kkkkkkkkkkkkkkkkkkkkk/krrrrrrrrrrbrrrrrrrrrrk/krtrrrrrrrrbrrrrrrrrrrk/kbbbbbbbbbbbbbbbbbbbbbk/krrrrrbrrrrrrrrrbrrrrrk/krrrrrbrrrrrrrrrbrrrrrk/.kkkkkkkkkkkkkkkkkkkkk",
			],
			[2, 8, ".kkkkk/krrtttk/.kbbbbk/..kkrtk/....kk"],
		],
		animate({ f, beat, put }) {
			put(5, 5, "b".repeat(1 + Math.floor(f / 2)));
			put(5 + Math.floor(f / 2), 2 + beat, "..t/.tt/bbb");
			if (f > 10) put(5, 3, "rrrrrbrrrrr/rrrrrbrrrrr");
			if (f > 25) put(16, 3, "brrrrrrrr/brrrrrrrr");
		},
	}),
	character({
		name: "Proof",
		trait: "Bread baking",
		personality: "Warm",
		signature: "Oven spring",
		colors: "d9b173 825b4c 8bf6e9",
		face: 11,
		actions: "coffee stretch love",
		tap: "love",
		badge: "www./..ww",
		design: "Pleated white toque and scored dough",
		motion: "A loaf swells and opens its scores",
		gear: [
			[
				7,
				0,
				"...kkkk.kkkkk/..kwwwwkwwwwwkk/.kwhwwwwhwwwwwwk/kwwwwbwwwwbwwwwwk/.kwwwbwwwwbwwwwk/..kwwbwwwwbwwwk/..kwwwwwwwwwwwk/...kkkkkkkkkkk",
			],
			[6, 8, "..kkkkkkkkkkkkkkkk/.kttttttttttttttttk/kttttttttttttttttttk/.kkkkkkkkkkkkkkkkkk"],
			[4, 8, "...kk/..kwwk/.kwbwk/kwwwwk/.kwwk/..kk", true],
		],
		animate({ pulse, put }) {
			for (let i = 0; i <= pulse; i++) put(7 + i, 10 - i, "o".repeat(18 - 2 * i));
			put(9, 9 - pulse, "..y...y...y/.y...y...y");
		},
	}),
	character({
		name: "Baton",
		trait: "Orchestra conducting",
		personality: "Expressive",
		signature: "Downbeat",
		colors: "8a81cf 443873 c6fcff",
		face: 1,
		actions: "dance nod wave",
		tap: "dance",
		badge: "w..w/.ww.",
		design: "White baton over two score pages",
		motion: "Traces a four-beat conducting pattern",
		gear: [
			[
				5,
				6,
				".kkkkkkkkk.k.kkkkkkkkk/kwwwwwwwwwkbkwwwwwwwwwk/kwkkkkkkkwkbkwkkkkkkkwk/kwwwwwwwwwkbkwwwwwwwwwk/kwkkkkkkkwkbkwkkkkkkkwk/.k.......k.k.k.......k",
			],
			[5, 11, ".kk/kwwk/kbkk/.kkwk/...k", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < 9; i++)
				put(
					15 + Math.round(i * Math.sin(f * 0.16)),
					8 - Math.round(i * (0.5 + 0.45 * Math.cos(f * 0.32))),
					"yh",
				);
		},
	}),
	character({
		name: "Flora",
		trait: "Floristry",
		personality: "Thoughtful",
		signature: "Bouquet tie",
		colors: "da88bd 884883 fff4a2",
		face: 9,
		actions: "love wave stretch",
		tap: "love",
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		badge: "wwww/w..w",
		design: "Paper cone and three cut blooms",
		motion: "Gathers stems into a bunch and ties a bow",
		gear: [
			[
				8,
				6,
				".kkkkkkkkkkkkkk/kyyyyyyyyyyyyyyk/.kllllllllllllk/..kllllllllllk/...kllllllllk/....kttttttk/.....kkkkkk",
			],
			[4, 8, "..kkk/.kgggk/kgpgk/.kggk/..kk", true],
			[10, 4, "..kk..kk.kk/.kppkkyykppk/kppypkyyykppk/.kggkkggkggk/..kk..kk.kk"],
		],
		animate({ pulse, beat, put }) {
			for (let i = -1; i <= 1; i++) {
				const x = 14 + i * (9 - pulse);
				put(x, 2 + beat + i * i, ".ppp/ppypp/.ppp/..g/..g/..g");
			}
			if (pulse > 2) put(11, 9, "rrr...rrr/.rrrrrrr/..r...r");
		},
	}),
	character({
		name: "Plumb",
		trait: "Plumbing",
		personality: "Practical",
		signature: "Leak seal",
		colors: "38a9e1 1d588e fff78a",
		face: 2,
		actions: "inspect debug nod",
		tap: "wink",
		badge: ".ww./w..w",
		design: "Bent copper pipe with a round valve",
		motion: "Turns the valve until a leak stops",
		gear: [
			[
				4,
				2,
				".kkkkkkkkkkkkkkkkkkk/ktttttttttttttttttttk/ktyyyyyyyyyyyyyyyyytk/ktttttttttttttttttytk/.kkkkkkkkkkkkkkkktytk/................ktytk/................ktttk/.................kkk",
			],
			[9, 0, ".kkkkkkk/krrrrrrrk/.kkkrkkk/...krk/....k"],
			[2, 6, "..kk/.kttk/ktbtk/.kkttk/..ktytk/...kkk"],
		],
		animate({ f, beat, put }) {
			put(11, 1, beat ? "y...y/.r.r/..r" : "..r/rrrrr/..r");
			if (f < 30) put(21, 8 + (f % 6), ".u/umu/.m");
		},
	}),
	character({
		name: "Mend",
		trait: "Veterinary care",
		personality: "Compassionate",
		signature: "Paw wrap",
		colors: "fb817c a84259 fff2b8",
		face: 13,
		actions: "love sit inspect",
		tap: "love",
		badge: "ww../..ww",
		design: "Paw pad and a roll of gauze",
		motion: "Wraps a paw and adds a heart",
		gear: [
			[
				7,
				1,
				"..kk..kk..kk/.kppkkppkkppk/.kppkkppkkppk/..kkkppppkkk/...kppppppk/..kppppppppk/..kppppppppk/...kppppppk/....kkkkkk",
			],
			[19, 7, "..kkkk/.kwwwwk/kwbwwbwk/.kwwwwk/..kkkk"],
			[5, 9, ".kkk/kpppk/kpwpk/.kppk/..kk", true],
		],
		animate({ pulse, beat, put }) {
			for (let i = 0; i < pulse; i++) put(10, 9 - i, "wwbwwbwwb");
			if (pulse > 2) put(13, 5 - beat, "r.r/rrr/.r");
		},
	}),
	character({
		name: "Sole",
		trait: "Shoemaking",
		personality: "Conscientious",
		signature: "Last lace",
		colors: "d9b173 825b4c 8bf6e9",
		face: 7,
		actions: "type nod inspect",
		tap: "shy",
		badge: "w.w./.w.w",
		design: "Leather shoe with paired eyelets",
		motion: "Threads crisscross laces and pulls them tight",
		gear: [
			[
				6,
				1,
				".kkkkkkkk/kttttttttk/ktyttttytk/kttttttttk/ktyttttytkkkk/kttttttttttttkkk/ktyttttyttttttttk/kttttttttttttttttk/kwwwwwwwwwwwwwwwwk/.kkkkkkkkkkkkkkkk",
			],
			[5, 10, ".kkk/klttk/kttk/.ktyk/..kk", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < Math.min(12, Math.floor(f / 2)); i++)
				put(8 + (i % 6), 3 + Math.floor(i / 6) * 2 + Math.floor((i % 6) / 2), "w", true);
			if (f > 24) put(8, 2, "yyy..yyy/.yyyyyy");
		},
	}),
	character({
		name: "Survey",
		trait: "Land surveying",
		personality: "Exacting",
		signature: "Level sight",
		colors: "f6bc43 b45a34 fff8c6",
		face: 6,
		actions: "look inspect walk",
		tap: "wink",
		badge: "www./.www",
		design: "Brass surveyor level on tripod legs",
		motion: "Swivels toward a striped staff and centers a bubble",
		gear: [
			[
				6,
				2,
				".kkkkkkkkkkkkkk/kyyyyyyyyyyyyyyk/kyttttmmttttttyk/kyyyyyyyyyyyyyyk/.kkkkkttkkkkkkk/....ktkktk/...ktk..ktk/..ktk....ktk/.ktk......ktk/..k........k",
			],
			[23, 1, ".kk/krwk/kwrk/krwk/kwrk/krwk/kwrk/krwk/kwrk/.kk"],
			[4, 11, ".kkk/kyyyk/.kbyk/.kbyk/..kk", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(Math.floor(pulse / 2), 0);
			put(9 + pulse, 4, "hh");
			put(21, 6 + beat, "mmmm");
		},
	}),
	character({
		name: "Cue",
		trait: "Stage management",
		personality: "Organized",
		signature: "Curtain call",
		colors: "ef5e73 923358 ffe78d",
		face: 4,
		actions: "wave proud nod",
		tap: "wave",
		badge: ".w../www.",
		design: "Velvet curtains and brass tiebacks",
		motion: "Draws curtains to reveal a lit stage",
		gear: [
			[
				4,
				1,
				".kkkkkkkkkkk/kyyyyyyyyyyyk/krrrrrrrrrrrk/krprprprprprk/krprprprprprk/krprprprprprk/krprprprprprk/krrrrrrrrrrrk/krprprprprprk/krrrrrrrrrrrk/.kkkkkkkkkkk",
				true,
			],
			[2, 9, ".kkk/krryk/krrryk/krrkyk/krkkyk/.k..k", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(-pulse, 0);
			put(14, 4 + beat, ".yy/.hh/wwww");
		},
	}),
	character({
		name: "Rescue",
		trait: "Firefighting",
		personality: "Brave",
		signature: "Hose arc",
		colors: "f78641 ae4538 fffacf",
		face: 2,
		actions: "catch proud wave",
		tap: "excited",
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		badge: ".w.w/w.w.",
		design: "Red brim and coiled hose",
		motion: "Sprays a water arc over a fading flame",
		gear: [
			[
				5,
				3,
				".....kkkkkkkk/...kkrrrrrrrrk/..krrryrrryrrrk/.krrrryyyyyrrrrk/krrrrryyyyyrrrrrk/krrrrrrrrrrrrrrrrkkkk/kyyyyyyyyyyyyyyyyyyyyk/.kkkkkkkkkkkkkkkkkkkk",
			],
			[1, 9, ".kkkkkk/kttttttk/ktkkkktk/kttttttk/.kkkkkk"],
			[4, 10, ".kk/krrk/kryyk/.kkyk/...k", true],
		],
		animate({ pulse, put }) {
			for (let i = 0; i < 20; i++)
				put(6 + i, 10 - Math.round(pulse * 2 * Math.sin(i * 0.16)), "u/m");
			put(24, 8 + pulse, ".r/ryr/ooo");
		},
	}),
	character({
		name: "Shear",
		trait: "Barbering",
		personality: "Sociable",
		signature: "Snip snip",
		colors: "fb817c a84259 fff2b8",
		face: 9,
		actions: "dance inspect wink",
		tap: "wink",
		badge: ".ww./.ww.",
		design: "Striped pole and steel shears",
		motion: "Closes two blades on a bouncing curl",
		gear: [
			[
				5,
				0,
				".kkkkkk/kbbbbbbk/krwwuuwk/kwwuuwrk/kwuuwrrk/kuuwrrwk/kuwrrwwk/kwrrwwuk/krrwwuuk/kbbbbbbk/.kkkkkk",
			],
			[14, 6, "..kk..kk/.kbbkkbbk/kbkkbbkkbk/.kbbkkbbk/..kk..kk"],
			[3, 11, "..kkk/.kuwwk/..kwrk/...kk"],
			[21, 10, ".kk/kbbkk/.kkbbk/.kbkbk/..k.k"],
		],
		animate({ f, beat, put }) {
			for (let i = 0; i < 6; i++) put(18 + Math.round(i * Math.sin(f * 0.25)), 7 - i, "hh", false);
			put(18, 2 + beat, "tt/.tt");
		},
	}),
	character({
		name: "Optic",
		trait: "Optometry",
		personality: "Attentive",
		signature: "Lens choice",
		colors: "6287db 334375 73f7ed",
		face: 0,
		actions: "inspect look wink",
		tap: "wave",
		lift: (f) => (f > 14 && f < 24 ? 1 : 0),
		badge: "w.w./wwww",
		design: "Trial frames with mismatched test lenses",
		motion: "Swaps lenses until a tiny E comes into focus",
		gear: [
			[
				4,
				4,
				"..kkkkkk/.kbbbbbbk/.kbmmmmmbkk/kbmmmmmmmbbk/kbmmmmmmmbbk/.kbmmmmmbkk/..kbbbbbk/...kkkkk",
				true,
			],
			[4, 9, ".kkk/kuuuk/.kuk/.kbk/..k", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(-Math.floor(pulse / 2), 0);
			put(8, 6, pulse > 2 ? "kkk/k/kkk/k/kkk" : "bb/bb/bb/bb");
			put(23, 4 + beat, "y/y/y");
		},
	}),
	character({
		name: "Spruce",
		trait: "Arboriculture",
		personality: "Careful",
		signature: "Crown prune",
		colors: "57bf87 206854 fff597",
		face: 10,
		actions: "walk inspect love",
		tap: "love",
		badge: "w..w/wwww",
		design: "Forked branches and secateurs",
		motion: "Clips an overgrown twig and catches a falling leaf",
		gear: [
			[
				6,
				2,
				".kkkk.....kkkk/kggggk...kggggk/kgggggk.kggggggk/.kktttk.ktttkkk/...kkttkttkk/.....ktttk/......ktk/......ktk/......ktk/.......k",
			],
			[4, 9, ".kk/kggkk/kggygk/.kgtk/..kk", true],
		],
		animate({ f, beat, put }) {
			put(18, 3 + beat, "hh..hh/.hhhh/..bb");
			put(22 + Math.round(3 * Math.sin(f * 0.22)), 3 + Math.floor(f / 4), "ggg/.gg");
		},
	}),
	character({
		name: "Trowel",
		trait: "Archaeological excavation",
		personality: "Curious",
		signature: "Buried clue",
		colors: "d9b173 825b4c 8bf6e9",
		face: 5,
		actions: "inspect sit look",
		tap: "wink",
		badge: "ww.w/w.ww",
		design: "Ochre dig grid and a small brush",
		motion: "Sweeps away sand to uncover a patterned shard",
		gear: [
			[
				4,
				3,
				".kkkkkkkkkkkkkkkkkkkk/kyyyytyyyytyyyytyyyytk/klllltlllltlllltlllltk/kttttttttttttttttttttk/kyyyytyyyytyyyytyyyytk/klllltlllltlllltlllltk/kttttttttttttttttttttk/.kkkkkkkkkkkkkkkkkkkk",
			],
			[4, 9, ".kkk/ktttk/ktyttk/.kttk/..kk"],
			[22, 8, "..kk/.kttk/..ktk/..kttk/..kytk/..kyyk/...kk"],
		],
		animate({ f, beat, put }) {
			const x = Math.floor(f * 0.4);
			for (let i = 0; i < x; i++) put(7 + i, 6, i % 3 ? "u/ww" : "w/uu");
			put(6 + x, 2 + beat, "..t/.t/tt/bbb/bbb");
		},
	}),
	character({
		name: "Binder",
		trait: "Bookbinding",
		personality: "Precise",
		signature: "Spine stitch",
		colors: "6297af 365669 f6ceff",
		face: 7,
		actions: "type inspect coffee",
		tap: "shy",
		badge: "ww../www.",
		design: "Stacked signatures and a linen spine",
		motion: "Loops thread through the folded pages",
		gear: [
			[
				5,
				3,
				".kkkkkkkkkkkkkkkkkkkk/krrwwwwwwwwwwwwwwwwrrk/krrbbbbbbbbbbbbbbbbrrk/krrwwwwwwwwwwwwwwwwrrk/krrbbbbbbbbbbbbbbbbrrk/krrwwwwwwwwwwwwwwwwrrk/krrbbbbbbbbbbbbbbbbrrk/krrrrrrrrrrrrrrrrrrrrk/.kkkkkkkkkkkkkkkkkkkk",
			],
			[2, 6, "..kkk/.krrrk/kryrrk/krrrrk/kryrrk/krrrrk/.kkkk"],
		],
		animate({ f, beat, put }) {
			for (let i = 0; i <= Math.floor(f / 7); i++) put(7 + i * 3, 4, "y/.y/y/.y/y");
			put(7 + Math.floor(f * 0.45), 2 + beat, "hhh/.h");
		},
	}),
	character({
		name: "Tuner",
		trait: "Piano tuning",
		personality: "Discerning",
		signature: "Pitch match",
		colors: "9cb2cb 445479 91fbff",
		face: 2,
		actions: "nod look inspect",
		tap: "wink",
		badge: ".www/..ww",
		design: "Three upright strings and a tuning lever",
		motion: "Turns a peg until the strings vibrate together",
		gear: [
			[
				7,
				0,
				"..kk...kk...kk/.kyyk.kyyk.kyyk/.kttk.kttk.kttk/..kbk..kbk..kbk/..kbk..kbk..kbk/..kbk..kbk..kbk/..kbk..kbk..kbk/..kbk..kbk..kbk/..kbk..kbk..kbk/.kkbkkkkbkkkkbkk/kbbbbbbbbbbbbbbbk/.kkkkkkkkkkkkkkk",
			],
			[5, 9, ".kkk/ktttk/.kttk/.ktyk/..kk", true],
		],
		animate({ f, beat, put }) {
			for (let i = 0; i < 3; i++)
				put(
					10 + i * 5 + Math.round(Math.sin(f * 0.5 + i * Math.max(0, 25 - f) * 0.1)),
					4,
					"h/h/h/h/h",
				);
			put(14, 1, beat ? "hhhh/..h" : "..h/hhh");
		},
	}),
	character({
		name: "Weldo",
		trait: "Welding",
		personality: "Cautious",
		signature: "Seam weld",
		colors: "6297af 365669 f6ceff",
		face: 4,
		actions: "debug inspect proud",
		tap: "shy",
		badge: "www./w.w.",
		design: "Dark flip shield and paired steel plates",
		motion: "Lowers its shield and lays a glowing bead",
		gear: [
			[
				7,
				0,
				".kkkkkkkkkkkkkkkk/kssssssssssssssssk/ksmmmmmmmmmmmmmmsk/ksuuuuuuuuuuuuuusk/kssssssssssssssssk/.kkkkkkkkkkkkkkkk",
			],
			[
				4,
				8,
				".kkkkkkkkkkkkkkkkkkkkk/kbbbbbbbbbbsbbbbbbbbbbk/kssssssssssbssssssssssk/.kkkkkkkkkkkkkkkkkkkkk",
			],
			[5, 10, ".kkk/kbbbk/kbssk/kbssk/kbbk/.kk", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, pulse);
			put(6, 9, "o".repeat(Math.floor(f / 2) + 1));
			put(6 + Math.floor(f / 2), 6 + beat, "y.h/.y/hyh");
		},
	}),
	character({
		name: "Guide",
		trait: "Park ranger",
		personality: "Observant",
		signature: "Trail marking",
		colors: "83ba48 436634 fdffae",
		face: 6,
		actions: "walk look wave",
		tap: "wave",
		badge: ".w.w/.www",
		design: "Broad campaign hat with a wooden signpost",
		motion: "Rotates trail arrows toward two paths",
		gear: [
			[
				4,
				3,
				".......kkkkkkkkkk/......kttttttttttk/.....kttyyyyyyyyttk/.kkkkttttttttttttttkkkk/kttttttttttttttttttttttk/.kkkkkkkkkkkkkkkkkkkkkk",
			],
			[23, 5, ".kk/kttk/kttk/kttk/kttk/kttk/kttk/kttk/.kk"],
			[3, 9, ".kkkkk/ktttttk/.ktttyk/..kkkk", true],
		],
		animate({ f, pulse, beat, put }) {
			put(19, 3 + beat, pulse > 2 ? "......g/gggggggg/......g" : ".g/gggggggg/.g");
			put(18 + (f % 4), 7, ".y/yyyyyyy/.y");
		},
	}),
];
