import { character } from "../shared/character.js";
export const sports = [
	character({
		name: "Smash",
		trait: "Tennis serve",
		personality: "Confident",
		signature: "Service ace",
		colors: "83ba48 436634 fdffae",
		face: 1,
		actions: "hop catch proud",
		tap: "excited",
		lift: (f) => (f >= 7 && f <= 14 ? 1 : 0),
		badge: "p..p/oppo",
		design: "Lime string bed and angled grip",
		motion: "Tosses a ball and smacks it down the line",
		gear: [
			[4, 3, "..kkkkk/.kgggggk/kgwhwhwgk/kghwhwhgk/kgwhwhwgk/.kgggggk/..kkttk/...kttk/....kk"],
			[12, 10, ".kkkkkkkkkkk/kwwwwwwwwwwwk/.kkkkkkkkkkk"],
			[5, 9, ".kk/kyyk/kygyk/.kgyk/..kk"],
			[19, 7, "..kk/.kggk/.kghgk/..kggk/...kk"],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(pulse, -beat);
			put(9 + Math.floor(f / 2), 1 + Math.round(7 * Math.abs(Math.cos(f * 0.15))), "yy/yh");
		},
	}),
	character({
		name: "Foil",
		trait: "Fencing lunge",
		personality: "Disciplined",
		signature: "Point in line",
		colors: "9cb2cb 445479 91fbff",
		face: 2,
		actions: "inspect proud walk",
		tap: "wink",
		badge: ".pp./pppo",
		design: "Silver mesh mask and bell guard",
		motion: "Extends a thin blade in a sudden thrust",
		gear: [
			[2, 8, "..kkk/.kbbbk/kbwhhbk/.kbbbk/..ktk/...k"],
			[
				9,
				1,
				"..kkkkkkkkkk/.kbbbbbbbbbbk/kbksskssksskbk/kbsbssbssbssbk/kbssbssbssbsbk/kbsbssbssbssbk/kbksskssksskbk/.kbbbbbbbbbbk/..kkkkkkkkkk",
			],
			[4, 10, ".kk/kwwk/kbsbk/.kbsbk/..kkk", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			const x = Math.round(11 * Math.sin(f * 0.08));
			part(x, 0);
			put(x + 7, 9, "hhhhhhhhhhhy");
			put(x + 8, 10, "bbbbbbbb");
		},
	}),
	character({
		name: "Draw",
		trait: "Archery draw",
		personality: "Focused",
		signature: "Bow release",
		colors: "d9b173 825b4c 8bf6e9",
		face: 6,
		actions: "look catch nod",
		tap: "shy",
		badge: "popo/opop",
		design: "Curved yew bow and teal fletching",
		motion: "Draws the string and looses a straight arrow",
		gear: [
			[17, 0, ".k/ktk/.ktk/..ktk/...ktk/....ktk/.....ktk/....ktk/...ktk/..ktk/.ktk/ktk/.k"],
			[4, 8, "..k/.kgk/kgggk/.kggk/..kgk/..kgk/...k"],
		],
		animate({ f, put }) {
			const x = f < 20 ? 16 - Math.floor(f / 2) : Math.min(23, f - 13);
			for (let i = 0; i < 6; i++)
				put(18 - Math.round(((18 - Math.min(x, 16)) * i) / 5), 1 + i, "w");
			put(x - 4, 5, "m.....y/mmttttty/m.....y");
		},
	}),
	character({
		name: "Volley",
		trait: "Volleyball block",
		personality: "Cooperative",
		signature: "Net defense",
		colors: "38a9e1 1d588e fff78a",
		face: 0,
		actions: "catch hop wave",
		tap: "wave",
		badge: "ppp./..pp",
		design: "White net between blue posts",
		motion: "Raises two hands to deflect the ball",
		gear: [
			[
				4,
				5,
				".kkkkkkkkkkkkkkkkkkkkkk/kbbbbbbbbbbbbbbbbbbbbbbk/kbkwkwkwkwkwkwkwkwkwkwbk/kbwwwwwwwwwwwwwwwwwwwwbk/kbkwkwkwkwkwkwkwkwkwkwbk/kbwwwwwwwwwwwwwwwwwwwwbk/kbkkkkkkkkkkkkkkkkkkkkbk/.k....................k",
			],
			[4, 10, ".kk/kbbk/kwwbk/.kkbk/...k", true],
		],
		animate({ f, pulse, put }) {
			put(8, 9 - pulse, "w.w.w/wwwww/.www/.www", true);
			put(3 + Math.floor(f / 2), Math.round(4 * Math.abs(Math.sin(f * 0.16))), "yyy/yuh/uuu");
		},
	}),
	character({
		name: "Swish",
		trait: "Basketball shooting",
		personality: "Cool",
		signature: "Clean basket",
		colors: "f78641 ae4538 fffacf",
		face: 11,
		actions: "hop wink dance",
		tap: "wink",
		badge: "p..p/.pp.",
		design: "Orange rim and tapered white net",
		motion: "Arcs a ball into the net and stretches the mesh",
		gear: [
			[
				16,
				4,
				".kkkkkkkkkkk/krrrrrrrrrrrk/kwkwkwkwkwkwk/.kwkwkwkwkwk/..kwkwkwkwk/...kwwwwwk/....kkkkk",
			],
			[25, 0, ".kkk/kbbbk/kbwbk/kbwbk/kbwbk/kbbbk/.kkk"],
			[4, 8, "..kk/.kook/kootok/.kook/..kk"],
		],
		animate({ f, beat, put }) {
			const x = Math.min(21, 3 + f);
			put(x, Math.round(8 * ((f - 11) / 26) ** 2), "oro/rro/ooo");
			if (f > 19) put(20, 9 + beat, "w.w.w/.www");
		},
	}),
	character({
		name: "Pitch",
		trait: "Baseball pitching",
		personality: "Patient",
		signature: "Curveball",
		colors: "ef5e73 923358 ffe78d",
		face: 5,
		actions: "catch shake hop",
		tap: "excited",
		badge: "pppp/p..p",
		design: "Red seams and a stitched brown glove",
		motion: "Uncoils a curving pitch from its glove",
		gear: [
			[3, 3, ".k.k.k/ktktktk/ktytytyk/ktttttttk/ktllllttk/.ktttttk/..ktttk/...kkk"],
			[18, 5, "..kkkk/.kwwwwk/kwrwwrwk/kwrwwrwk/.kwwwwk/..kkkk"],
			[4, 9, ".kk/krrk/kwwrk/.kwrk/..kk", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(-beat, pulse);
			put(6 + Math.floor(f * 0.53), 7 - Math.round(5 * Math.sin(f * 0.11)), "wwr/wrw/rww");
		},
	}),
	character({
		name: "Goalie",
		trait: "Football goalkeeping",
		personality: "Alert",
		signature: "Corner save",
		colors: "57bf87 206854 fff597",
		face: 4,
		actions: "catch stretch walk",
		tap: "wave",
		badge: ".pp./p..p",
		design: "Striped crossbar and padded gloves",
		motion: "Dives to the side for a rising shot",
		gear: [
			[
				3,
				1,
				".kkkkkkkkkkkkkkkkkkkkkkkk/kywywywywywywywywywywywywk/kwkkkkkkkkkkkkkkkkkkkkkkwk/kyk....................kyk/kwk....................kwk/kyk....................kyk/kwk....................kwk/kyk....................kyk/kwk....................kwk/.k......................k",
			],
			[3, 10, ".kkk/kbwbk/kwwbk/kwkbk/.k.k", true],
		],
		animate({ f, pulse, put }) {
			const x = Math.round(f * 0.5);
			put(6 + x, 9 - pulse, "wwww/.wwww/.bbb");
			put(7 + x, 6 - pulse, "kwk/www/kwk");
		},
	}),
	character({
		name: "Lunge",
		trait: "Swimming butterfly stroke",
		personality: "Driven",
		signature: "Butterfly pull",
		colors: "65d8cf 2d7186 fffbdc",
		face: 9,
		actions: "stretch dance wave",
		tap: "love",
		lift: (f) => Math.round(2 * Math.abs(Math.sin((f * Math.PI) / 19.5))),
		badge: "pp../..pp",
		design: "Turquoise lane ropes and silver goggles",
		motion: "Sweeps both arms and throws up spray",
		gear: [
			[5, 8, "..kkkk..kk/.kuuuukkbbk/kumhhmuubbk/.kuuuukkkk/..kkkk", true],
			[4, 5, ".kkkkkkkkkkkkkkkkkkkkkk/kwwrrwwrrwwrrwwrrwwrrwwk/.kkkkkkkkkkkkkkkkkkkkkk"],
			[3, 10, ".kkk/kummk/.kumk/.kuuk/..kk", true],
		],
		animate({ pulse, beat, put }) {
			put(1 + pulse, 8 - pulse, "ww/.ww/.ww/..ww", true);
			put(3 + beat, 4 + beat, "m..u/.h/.u.m", true);
		},
	}),
	character({
		name: "Pointe",
		trait: "Figure skating",
		personality: "Elegant",
		signature: "Ice pirouette",
		colors: "8a81cf 443873 c6fcff",
		face: 15,
		actions: "dance proud wink",
		tap: "dance",
		lift: (f) => Math.round(2 * Math.sin((f * Math.PI) / 39)),
		badge: "p.p./.p.p",
		design: "Laced white skate and slender runner",
		motion: "Spins on a flashing blade and leaves an ice curl",
		gear: [
			[9, 2, "wwww/wkbw/wwbw/wwwwww/wwwwwwwww/kkkkkkkkkkk/.b.....b/bbbbbbbbbbb"],
			[4, 8, "...k/..kvk/.kvwk/.kwwk/kwwvk/.kkk", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.35)), 0);
			for (let i = 0; i < 8; i++)
				put(
					15 + Math.round(10 * Math.cos((f + i) * 0.25)),
					11 + Math.round(2 * Math.sin((f + i) * 0.25)),
					"uh",
				);
		},
	}),
	character({
		name: "Tumble",
		trait: "Gymnastics rings",
		personality: "Composed",
		signature: "Iron cross",
		colors: "f6bc43 b45a34 fff8c6",
		face: 2,
		actions: "stretch proud sit",
		tap: "wave",
		badge: "ppp./.ppp",
		design: "Pair of brass rings on straps",
		motion: "Pulls the rings outward and holds them level",
		gear: [
			[8, 0, "...k/..kbk/..kbk/..kbk/..kbk/..kbk/..kbk/.kyyyk/kykkkyk/kykkkyk/.kyyyk/..kkk", true],
			[6, 11, "..kk/.kyok/kyoyk/.kok/..k", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(-pulse, beat);
			put(3, 10 + beat, "wwwwwwww", true);
		},
	}),
	character({
		name: "Scrum",
		trait: "Rugby conversion",
		personality: "Resolute",
		signature: "Over the posts",
		colors: "57bf87 206854 fff597",
		face: 6,
		actions: "hop proud shake",
		tap: "excited",
		badge: ".p../ppp.",
		design: "Tall H posts and an oval ball",
		motion: "Kicks an end-over-end ball through the uprights",
		gear: [
			[6, 0, ".kk/kwwk/kwwk/kwwk/kwwk/kwwk/kwwkkkkkkk/kwwwwwwwwwk/kwwkkkkkkk/kwwk/kwwk/.kk", true],
			[5, 9, ".kkk/kggwk/.kgwk/.kgwk/..kk", true],
		],
		animate({ f, pulse, beat, put }) {
			const x = Math.floor(f * 0.6);
			put(3 + x, 9 - 2 * pulse, beat ? ".ttt/ttwtt/.ttt" : ".t/tt/tw/tt/.t");
		},
	}),
	character({
		name: "Par",
		trait: "Golf putting",
		personality: "Methodical",
		signature: "Last roll",
		colors: "83ba48 436634 fdffae",
		face: 9,
		actions: "inspect nod wink",
		tap: "wink",
		badge: ".p.p/p.p.",
		design: "Red pin flag and raised green",
		motion: "Rolls a pearl ball into the cup",
		gear: [
			[
				4,
				8,
				".kkkkkkkkkkkkkkkkkkkkkk/kggggggggggggggggggggggk/kggggggggggggggggkkkggggk/.kkkkkkkkkkkkkkkk...kkkk",
			],
			[21, 0, ".kkkk/krrrrk/krrrk/krrk/krk/kwk/kwk/kwk/kwk/.k"],
			[4, 9, ".kk/kggk/kgggk/.kkggk/...kk", true],
		],
		animate({ f, beat, put }) {
			put(5 + Math.min(16, Math.floor(f * 0.55)), f > 31 ? 9 : 7, ".w/whw/.w");
			put(22, 1, f % 8 < 4 ? "yyyo/yy" : "oooo/ooo");
			if (f > 29) put(20, 4 + beat, "y..y/.yy");
		},
	}),
	character({
		name: "Rally",
		trait: "Table tennis",
		personality: "Quick",
		signature: "Edge rally",
		colors: "ef5e73 923358 ffe78d",
		face: 1,
		actions: "dance catch hop",
		tap: "excited",
		badge: ".pp./.pp.",
		design: "Twin red and blue bats",
		motion: "Bats a tiny ball from side to side",
		gear: [
			[2, 4, "..kkk/.krrrk/krrrrrk/krrrrrk/.krrrk/..ktk/..ktk/...k"],
			[23, 4, "..kkk/.kuuuk/kuuuuuk/kuuuuuk/.kuuuk/..ktk/..ktk/...k"],
			[3, 11, ".kk/krrk/krrtk/.kktk/...k"],
			[23, 11, ".kk/kuuk/kuutk/ktkk/.k"],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(beat, -beat);
			put(
				8 + Math.round(14 * Math.abs(Math.sin(f * 0.18))),
				3 + Math.round(3 * Math.abs(Math.cos(f * 0.36))),
				"hh/hw",
			);
		},
	}),
	character({
		name: "Stride",
		trait: "Track hurdles",
		personality: "Determined",
		signature: "Hurdle hop",
		colors: "f78641 ae4538 fffacf",
		face: 5,
		actions: "walk stretch hop",
		tap: "wave",
		lift: (f) => Math.round(Math.abs(Math.sin((f * Math.PI) / 19.5))),
		badge: "p.p./pppp",
		design: "Two striped hurdles on a clay lane",
		motion: "A winged shoe clears each hurdle",
		gear: [
			[8, 5, ".kkkkkk/krwwwrwk/krkkkkrk/krk..krk/krk..krk/krk..krk/krk..krk/.k....k", true],
			[4, 11, ".kkkkkkkkkkkkkkkkkkkkkk/kttttttttttttttttttttttk/.kkkkkkkkkkkkkkkkkkkkkk"],
			[6, 12, ".kkkkkkkkkkkkkkkkkk/krwwrwwrwwrwwrwwrwwk/.kkkkkkkkkkkkkkkkkk"],
		],
		animate({ f, put }) {
			put(
				3 + Math.floor(f * 0.56),
				7 - Math.round(6 * Math.abs(Math.sin(f * 0.16))),
				"uu/uuwww/wwwwww",
			);
		},
	}),
	character({
		name: "Crux",
		trait: "Sport climbing",
		personality: "Adventurous",
		signature: "Dyno reach",
		colors: "6297af 365669 f6ceff",
		face: 3,
		actions: "catch stretch inspect",
		tap: "excited",
		badge: "p..p/pppp",
		design: "Angular rock wall with colorful holds",
		motion: "Jumps a hand from one hold to the next",
		gear: [
			[
				7,
				0,
				"...kkkkkkkkk/..ksssssssssk/.ksrrssssggssk/kbsssssssssbsk/kbsuuusssssssbk/ksssssssyyysssbk/kssmmssssssbbssk/ksssssssvvvssssk/ksssssssssssbbbk/ksspppsssssssssk/.kkkkkkkkkkkkkk",
			],
			[4, 9, ".kk/ksskk/.ksrrk/.kssk/..kk"],
			[21, 9, ".kkkk/kggssk/ksssk/.kksk/...k"],
		],
		animate({ f, put }) {
			const y = 9 - Math.floor(f / 5);
			put(10 + Math.round(7 * Math.abs(Math.sin(f * 0.25))), y, "w.w.w/wwwww/.www");
		},
	}),
	character({
		name: "Glove",
		trait: "Boxing footwork",
		personality: "Spirited",
		signature: "One two",
		colors: "ef5e73 923358 ffe78d",
		face: 4,
		actions: "shake hop dance",
		tap: "excited",
		lift: (f) => (f % 8 === 4 ? 1 : 0),
		badge: "pp.p/p.pp",
		design: "Scarconst gloves and white cuffs",
		motion: "Alternates jabs before tucking into guard",
		gear: [
			[2, 7, "..kkk/.krrrk/krhrrrk/krrrrrk/krrrkk/.kwwwk/..kkk"],
			[23, 7, "..kkk/.krrrk/krrrhrk/krrrrrk/.kkrrrk/.kwwwk/..kkk"],
			[5, 10, "..kk/.krrk/krrk/.kwwk/..kk", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(beat, -pulse);
			put(23, 8 - (4 - pulse), "rrrr/rhrrr/rrrrr/.www");
			put(2 + beat, 4, "y.y/.y", true);
		},
	}),
	character({
		name: "Sweep",
		trait: "Curling delivery",
		personality: "Strategic",
		signature: "Stone slide",
		colors: "9cb2cb 445479 91fbff",
		face: 8,
		actions: "walk nod catch",
		tap: "wave",
		badge: "pp../ppp.",
		design: "Granite stone with red handle and broom",
		motion: "Brushes a lane for a sliding stone",
		gear: [
			[2, 5, "..kkk/.krrrk/..kkrkkk/.kbbbbbbk/kbwwwwwwbk/.kbbbbbbk/..kkkkkk"],
			[3, 10, ".kkkkkkkkkkkkkkkkkkkkkkkk/kuuuuwwwwuuuuwwwwuuuuwwwwk/.kkkkkkkkkkkkkkkkkkkkkkkk"],
			[5, 10, ".kkk/kuuwk/kwbbk/.kkbk/...k", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			const x = Math.floor(f * 0.45);
			part(x, 0);
			put(11 + x, 6 + beat, "..t/.t/yyy/www");
		},
	}),
	character({
		name: "Birdie",
		trait: "Badminton smash",
		personality: "Nimble",
		signature: "Shuttle dive",
		colors: "65d8cf 2d7186 fffbdc",
		face: 12,
		actions: "hop dance wink",
		tap: "wink",
		badge: ".ppp/..pp",
		design: "White shuttle skirt and cork tip",
		motion: "Tips the shuttle into a steep dive",
		gear: [
			[7, 0, ".k.k.k.k/kwkwkwkwk/.kwwwwwk/.kwwwwwk/..kwwwk/..ktttk/..kyyyk/...kkk"],
			[5, 10, ".k/kwkk/kywwk/.kyyk/..kk", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.floor(f / 3), Math.round(6 * (f / 39) ** 2));
			put(6 + Math.floor(f / 3), 2 + beat, "m.m/m.m");
		},
	}),
	character({
		name: "Barra",
		trait: "Olympic weightlifting",
		personality: "Steadfast",
		signature: "Clean and jerk",
		colors: "6287db 334375 73f7ed",
		face: 0,
		actions: "stretch proud nod",
		tap: "excited",
		badge: "ppp./p.p.",
		design: "Banded plates on a steel bar",
		motion: "Raises the bar in two stages with a small wobble",
		gear: [
			[3, 7, ".rru/.rru/rrrrbbbbbbbbb/.rru/.rru", true],
			[3, 9, ".kkk/kruuk/.kubk/.kbbk/..kk", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -Math.min(6, Math.floor(f / 4)) + beat);
			put(4, 11 + beat, "h.h", true);
		},
	}),
	character({
		name: "Slalom",
		trait: "Alpine slalom",
		personality: "Agile",
		signature: "Gate weave",
		colors: "38a9e1 1d588e fff78a",
		face: 4,
		actions: "walk peek hop",
		tap: "wave",
		badge: ".p.p/.ppp",
		design: "Offset ski gates and a striped trail",
		motion: "Weaves down a tight line of gates",
		gear: [
			[4, 0, ".kkkk/krrrrk/krrrk/krkk/krk/krk/.k"],
			[21, 4, ".kkkk/kuuuuk/kuuuk/kukk/kuk/kuk/.k"],
			[5, 7, ".kk/kwwk/kwwk/kwwwk/kwwk/.kk"],
			[5, 9, ".kkk/kurrk/kuwrk/kuwrk/.kkk"],
			[21, 10, ".kkk/kuuwk/.kurk/..kk"],
		],
		animate({ f, put }) {
			const y = Math.floor(f / 4);
			put(13 + Math.round(6 * Math.sin(f * 0.3)), y, "yy/.ww/.ww/.bb/u..u");
		},
	}),
];
