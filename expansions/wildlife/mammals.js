import { character } from "../shared/character.js";
export const mammals = [
	character({
		name: "Rusko",
		trait: "Red panda",
		personality: "Playful",
		signature: "Ringed tail curl",
		colors: "fe893c 8b4a36 ffdca1",
		face: 4,
		actions: "dance hop wink",
		tap: "dance",
		badge: "y..y/oyyo",
		design: "Orange red panda crest with tuft details",
		motion: "Curls a cream striped tail over its red mask",
		gear: [
			[
				10,
				5,
				"...kkkkkk/..kaaaaaak/.kwwaaaawwk/kwwwaaaawwwk/kakwwaawwkak/kaaakkkkaaak/.kkk....kkk",
			],
			[3, 12, ".k/kak/kaakk/kapaak/kawpak/kaaadak/.kdddk/..kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(-beat, 0);
			for (let i = 0; i < 4 + pulse * 2; i++) {
				const r = 9 - i * 0.45;
				put(
					15 + Math.round(r * Math.cos(i * 0.47)),
					7 - Math.round(0.7 * r * Math.sin(i * 0.47)),
					i % 3 ? "oo/ro" : "ww/ww",
				);
			}
		},
	}),
	character({
		name: "Pombo",
		trait: "Giant panda",
		personality: "Dreamy",
		signature: "Bamboo bites",
		colors: "dceaf4 797b93 f8faff",
		face: 11,
		actions: "nap stretch yawn",
		tap: "shy",
		badge: ".yy./yyyo",
		design: "Snow giant panda crest with round details",
		motion: "Grips a jointed stalk and nibbles away its tip",
		gear: [
			[
				10,
				5,
				"..kkkkkkkk/.kwwwwwwwwk/kwwkwwwwkwwk/kwkkwwwwkkwk/kwwwwkkwwwwk/.kkwwwwwwkk/...kkkkkk",
			],
			[3, 9, "..kkk/.kaaak/kaappak/kapppak/kaappak/.kaaak/..kkk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 6 - Math.floor(f / 9); i++) put(4 + i, 14 - i * 2, "gg/yg");
			put(10 - Math.floor(f / 9), 3 + Math.floor(f / 9) * 2, "..g/.gg/gg");
			if (beat) put(9, 9 + (f % 4), "g.g/.y");
		},
	}),
	character({
		name: "Wally",
		trait: "Walrus",
		personality: "Sprightly",
		signature: "Tusk splash",
		colors: "a76c47 5e3b3b 89fff2",
		face: 15,
		actions: "dance wave hop",
		tap: "dance",
		badge: "yoyo/oyoy",
		design: "Umber walrus crest with whisker details",
		motion: "Dips long ivory tusks into a spreading splash",
		gear: [
			[
				10,
				4,
				"..kkkkkk/.kaaaaaak/kallaallakk/kllllkkllllk/kllwllllwllk/.kkwkkkkwkk/..kwk..kwk/...k....k",
			],
			[4, 13, ".kkkk/kwwwwk/.kkwwk/kwwwwk/.kkkwk/kwwwk/.kkk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(beat, Math.floor(pulse / 2));
			put(12, 7 + Math.floor(pulse / 2), "ww/ww/w/w", true);
			put(9 - pulse, 12 - (f % 6), "u.u/.m", true);
			put(8, 12, "ummuuummuummuuuu");
		},
	}),
	character({
		name: "Zuri",
		trait: "Zebra",
		personality: "Swift",
		signature: "Stripe sprint",
		colors: "9e9eaa 5a556e 89fff2",
		face: 2,
		actions: "walk hop wink",
		tap: "excited",
		badge: "yyy./..yy",
		design: "Ash zebra crest with pointed details",
		motion: "Bounds past a blur of black and white stripes",
		gear: [
			[10, 5, ".kkk.kk/kwwwkwwkk/kwwkkwkkwk/kwkwwkwwkwk/.kkwwkwwkk/kwwkkwkkwwk/.kk..k..kk"],
			[4, 8, ".k/kak/kaak/kapak/kapaak/kaapak/kaaadk/.kddk/..kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.floor(f * 0.3) - 6, -beat);
			for (let i = 0; i < 3; i++)
				put(3 + ((f * 2 + i * 8) % 23), 5 + i * 3, i % 2 ? "wwwk" : "kkkw");
		},
	}),
	character({
		name: "Gigi",
		trait: "Giraffe",
		personality: "Helpful",
		signature: "Acacia reach",
		colors: "ffc745 8b693a f8faff",
		face: 4,
		actions: "wave catch nod",
		tap: "wave",
		badge: "y..y/.yy.",
		design: "Gold giraffe crest with knobs details",
		motion: "Stretches toward the canopy and plucks its highest leaves",
		gear: [
			[10, 6, "..kkkkkkkk/.ktaaaaaatk/kaaattaataak/kttaaaaattak/kaaatttaaaak/.kkkkkkkkkk"],
			[4, 10, ".kk/kaak/kyak/.ktk/.ktk/.ktkk/.ktaak/..kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(pulse, -pulse);
			put(22, 2, "..gggg/.gygggg/gggg..t/......t/......t/......t");
			put(18 + pulse, 6 - pulse + beat, "gg/g");
		},
	}),
	character({
		name: "Woola",
		trait: "Alpaca",
		personality: "Gentle",
		signature: "Wool puff",
		colors: "f3cd95 856d63 f8faff",
		face: 12,
		actions: "love wave nod",
		tap: "love",
		badge: "yyyy/y..y",
		design: "Cream alpaca crest with tall details",
		motion: "Shakes loose tufts of cream fleece",
		gear: [
			[10, 5, "...kk..kk/..kwwkkwwk/.kwwwwwwwwk/kwwlwwlwwwwk/kwwwwwwwwwwk/.kbbwwwwbbk/..kkkkkkkk"],
			[5, 4, "..kk/.kaak/kapak/kapak/kapak/kapak/kaaak/.kaak/.kddk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.5)), beat);
			for (let i = 0; i < 3; i++) put(3 + i * 3, 10 - ((f + i * 3) % 9), ".w/wlw", true);
		},
	}),
	character({
		name: "Koko",
		trait: "Koala",
		personality: "Serene",
		signature: "Eucalyptus sway",
		colors: "7792ac 464e6f f8faff",
		face: 8,
		actions: "sit look love",
		tap: "love",
		badge: ".yy./y..y",
		design: "Slate koala crest with fuzzy details",
		motion: "Clings to a branch while eucalyptus leaves sway overhead",
		gear: [
			[10, 6, "..kkkkkkkk/.kbbbaabbbk/kbbbkkkbbbbk/kbaakkkkaabk/.kkakkkkaak/...k....kk"],
			[3, 12, "..kkk/.kbwwk/kwawwwk/kwwpwak/kwppwak/kwwwak/.kbbk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.16) * 2), 0);
			put(5 + beat, 3, "t/t/t/t/t/t/t/t/t");
			put(6 + beat, 4 + pulse, ".gg/gyg/g");
		},
	}),
	character({
		name: "Roo",
		trait: "Kangaroo",
		personality: "Agile",
		signature: "Springing tracks",
		colors: "c97848 70413c f8faff",
		face: 2,
		actions: "hop stretch catch",
		tap: "dance",
		badge: "yy../..yy",
		design: "Sienna kangaroo crest with tall details",
		motion: "Bounds twice and kicks up dust on landing",
		gear: [
			[10, 6, "..kk....kk/.kaak..kaak/kaaaakkaaaak/kaaalwwlaaak/.kaaaaaaakk/..kkkkkkk"],
			[5, 10, "..kk/.kaak/kapak/kapak/kapak/kapak/kaaak/.kaak/.kddk/..kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, put, part }) {
			const h = Math.round(4 * Math.abs(Math.sin((f * Math.PI) / 19)));
			part(Math.floor(f / 5) - 4, -h);
			put(3 + Math.floor(f / 2), 8 + h, ".t/t./tt");
			if (h < 3) put(3 + h, 9 + h, ".l..l/l..t", true);
		},
	}),
	character({
		name: "Pango",
		trait: "Pangolin",
		personality: "Determined",
		signature: "Armored curl",
		colors: "a76c47 5e3b3b 89fff2",
		face: 5,
		actions: "walk proud nod",
		tap: "excited",
		badge: "y.y./.y.y",
		design: "Umber pangolin crest with scale details",
		motion: "Rolls a fan of overlapping scales into a protective ball",
		gear: [
			[9, 6, "..kk..kk..kk/.kyykkyykkyyk/ktaattaattaak/.kddyyddyyddk/ktattaattaatk/.kkkkkkkkkkk"],
			[5, 5, "..k/.kak/kayak/.kdak/kayak/.kdak/kayak/.kddk/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4 + pulse * 2; i++) {
				const a = i * 0.51 + f * 0.09;
				put(15 + Math.round(7 * Math.cos(a)), 7 + Math.round(5 * Math.sin(a)), "yy/td");
			}
		},
	}),
	character({
		name: "Tigra",
		trait: "Bengal tiger",
		personality: "Bold",
		signature: "Claw rake",
		colors: "fe893c 8b4a36 c3ff92",
		face: 1,
		actions: "proud shake walk",
		tap: "excited",
		badge: "yyy./.yyy",
		design: "Orange bengal tiger crest with round details",
		motion: "Slashes three parallel claw marks across the air",
		gear: [
			[9, 6, "....kkkk/.kkkyaaykkkk/kaaakkaakaaak/.kkaykayakkk/..kwwkkwwk/...kk..kk"],
			[3, 6, "..kkk/.kaaak/kaappak/kapppak/kaappak/.kaaak/..kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(2 - beat, 0);
			for (let i = 0; i < Math.min(10, Math.floor(f / 2)); i++) put(17 - i, 3 + i, "w..w..w");
		},
	}),
	character({
		name: "Naro",
		trait: "Narwhal",
		personality: "Patient",
		signature: "Narwhal dive",
		colors: "81d6ec 4b718f fff27c",
		face: 0,
		actions: "look inspect sit",
		tap: "shy",
		badge: ".y../yyy.",
		design: "Ice narwhal crest with fin details",
		motion: "Ducks beneath a shower of bubble shapes",
		gear: [
			[11, 3, ".....k/....kwk/....kwyk/...kywk/...kwwyk/..kyywwk/..kuauuk/.kuaaaauk/..kkkkkk"],
			[3, 11, "..k/.kak/kaak/kaaak/kaadak/.kaddak/..kkkk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 4) % 13, ".uu/uh.u/.uu");
		},
	}),
	character({
		name: "Prongo",
		trait: "Pronghorn",
		personality: "Methodical",
		signature: "Grassland race",
		colors: "e7ba72 7f6351 f8faff",
		face: 9,
		actions: "debug nod type",
		tap: "wink",
		badge: ".y.y/y.y.",
		design: "Sand pronghorn crest with fork details",
		motion: "Bounds through bending tufts of prairie grass",
		gear: [
			[10, 7, "..kkkkkkkk/.kttwaawttk/kaaawwaaaak/kawwkkwwaak/.kkk..kkkk"],
			[4, 5, ".k..k/ktkktk/ktktk/ktktk/.kttk/..ktk/..ktk/..kaak/...kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(4 * Math.sin(f * 0.15)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) put(2 + ((f + i * 6) % 25), 10 + beat, "y.g/.gg/.g");
		},
	}),
	character({
		name: "Capo",
		trait: "Capybara",
		personality: "Adventurous",
		signature: "Hot spring dip",
		colors: "af7752 624141 ffdca1",
		face: 13,
		actions: "hop walk look",
		tap: "wave",
		badge: ".yy./.yy.",
		design: "Cocoa capybara crest with nubs details",
		motion: "Sinks into a steaming bath as a citrus fruit bobs on top",
		gear: [
			[10, 5, "..kk....kk/.kttkkkkttk/kaaaaaaaaaak/kaaakaaakaak/.kkllllllkk/..kttttttk/...kkkkkk"],
			[5, 10, ".kk/kaak/kapak/.kaak/..kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(7, 11 - beat, "uummuuuummuuuuuumm");
			put(13 + beat, 3 + Math.floor(pulse / 2), "..g/.ooo/oyo/.oo");
			put(5, 7 - (f % 6), ".w/w/.w", true);
		},
	}),
	character({
		name: "Bucky",
		trait: "Beaver",
		personality: "Warm",
		signature: "Dam builder",
		colors: "c97848 70413c fff27c",
		face: 14,
		actions: "love dance wave",
		tap: "love",
		badge: "y.y./yyyy",
		design: "Sienna beaver crest with paddle details",
		motion: "Chews a notch in a log and pushes the halves apart",
		gear: [
			[10, 5, ".kkkkkkkk/kttttttttkk/kwwwwkkwwwwk/.kttwwwwttk/..kwwkwwkk/..kwwkwwk/...kk.kk"],
			[2, 11, ".kk/kttkk/ktyttk/kttyttk/.kttyttk/..ktttk/..kddk/...kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			const x = Math.max(0, Math.floor((f - 16) / 4));
			put(7 - x, 10, "ttttttttt/tlllllllt/ttttttttt", true);
			put(15 - x, 9, "ww/ww", true);
			if (f > 12) put(12 - x, 7 + (f % 6), "l.t/.l", true);
		},
	}),
	character({
		name: "Bongo",
		trait: "Mountain gorilla",
		personality: "Proud",
		signature: "Chest drum",
		colors: "7792ac 464e6f 89fff2",
		face: 9,
		actions: "proud wave stretch",
		tap: "wave",
		badge: "y..y/yyyy",
		design: "Slate mountain gorilla crest with fist details",
		motion: "Alternates a pair of heavy knuckle beats",
		gear: [
			[10, 6, "..kkkkkkkk/.kssssssssk/kssbbbbbbssk/ksbbkkkkbbsk/.kssbbbbssk/..kkkkkkkk"],
			[4, 6, "..kk/.kaak/kaaak/klaak/klalak/kaddak/.kddk/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 2; i++) {
				const h = beat === i ? pulse : 0;
				put(i ? 24 - h : 3 + h, 9 - h, ".bbb/bsssb/bbbbs/.sss");
				if (h) put(i ? 26 : 2, 4 + (f % 3), "b.b/.w");
			}
		},
	}),
	character({
		name: "Stripe",
		trait: "Skunk",
		personality: "Careful",
		signature: "Skunk trail",
		colors: "545976 343153 89fff2",
		face: 13,
		actions: "inspect type look",
		tap: "shy",
		badge: "yy.y/y.yy",
		design: "Ink skunk crest with plume details",
		motion: "Leaves a winding haze trail",
		gear: [
			[11, 6, "...kkkk/..kwwwwk/.kwwkkwwk/kwwksskwwk/kwksssskwk/.k.kkkk.k"],
			[3, 6, ".k/kak/kaak/.kaak/kwwaak/.kwwaak/..kwwak/..kdddk/...kkk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.17)), -beat);
			for (let i = 0; i < 4; i++)
				put(
					2 + ((f + 6 * i) % 25),
					3 + Math.round(2 * Math.sin(f * 0.3 + i)) + 2 * i,
					i === 0 ? ".bb/b.." : "yy",
				);
		},
	}),
	character({
		name: "Nosey",
		trait: "Giant anteater",
		personality: "Inventive",
		signature: "Ant trail",
		colors: "a76c47 5e3b3b 89fff2",
		face: 6,
		actions: "type debug inspect",
		tap: "wink",
		badge: "yy../yyy.",
		design: "Umber giant anteater crest with quill details",
		motion: "Extends a sticky pink tongue to collect the last ant in line",
		gear: [
			[10, 4, "......kkk/.....kaaak/....kaalttk/...kaalttk/..kaalttk/.kaalttk/.kkkkkk/"],
			[3, 8, ".k..k/kwkkwk/kwtkwk/kwtkwtk/.ktkwtk/..ktttk/..kaaak/...kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(-beat, 0);
			put(11 - pulse * 2, 10, "p".repeat(pulse * 2 + 1));
			put(8 - pulse * 2, 9 + beat, "k.k/kkk");
			if (f < 19) put(1 + Math.floor(f / 6), 6 + beat, "s.s/kkk");
		},
	}),
	character({
		name: "Snooze",
		trait: "Three-toed sloth",
		personality: "Daring",
		signature: "Canopy hang",
		colors: "e7ba72 7f6351 c3ff92",
		face: 6,
		actions: "shake hop proud",
		tap: "excited",
		badge: ".yyy/..yy",
		design: "Sand three-toed sloth crest with hook details",
		motion: "Hangs under a swaying branch by three curved claws",
		gear: [
			[10, 6, "..kkkkkkkk/.kwwwwwwwwk/kwttwwwwttwk/kwwtakkatwwk/.kwwwwwwwkk/..kkkkkkk"],
			[3, 6, ".k.k.k/kwkwkwk/kwkwkwk/kwwwwk/.kkaaak/.kdddk/..kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			const x = Math.round(Math.sin(f * 0.16) * 3);
			part(x, beat);
			put(4, 2, "..gg...............gg/tttttttttttttttttttttttt");
			put(10 + x, 2, "w.w.w/w.w.w/ttttt");
			put(17 + x, 2, "w.w.w/w.w.w/ttttt");
		},
	}),
	character({
		name: "Flit",
		trait: "Flying fox",
		personality: "Observant",
		signature: "Orchard glide",
		colors: "9974da 573f86 f8faff",
		face: 1,
		actions: "look nod inspect",
		tap: "shy",
		badge: "yyy./y.y.",
		design: "Violet flying fox crest with bat details",
		motion: "Folds dark wings around a dangling piece of fruit",
		gear: [
			[10, 6, "...kk..kk/..kaakkaak/.kkaakkaak/kaaapppaaak/.kkkkkkkkk/"],
			[3, 7, ".k/kak/kdak/kdsak/kdssak/kdaasak/kakakak/.k.k.k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, -beat);
			put(1 + pulse, 6 - beat, "s/ss/sssk/ssvssk/.s.ss", true);
			put(14 + beat, 1 + Math.floor(f / 9), ".g/opp/ppo/.o");
		},
	}),
	character({
		name: "Pika",
		trait: "American pika",
		personality: "Curious",
		signature: "Hay pile",
		colors: "ffc745 8b693a f8faff",
		face: 15,
		actions: "inspect look nod",
		tap: "wink",
		badge: ".y.y/.yyy",
		design: "Round tufted ears and a gold muzzle",
		motion: "Carries grass to a growing winter cache",
		gear: [
			[10, 6, "...kkkkkk/..kaaaaaak/.kalwwwwlak/kaaapkkpaaak/.kkwwwwwwkk/...kkkkkk"],
			[3, 9, "..kkk/.kbwwk/kwawwwk/kwwpwak/kwppwak/kwwwak/.kbbk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(beat, 0);
			const x = 22 - Math.floor(f * 0.5);
			put(x, 4 + beat, "g.g/g.y/.gg/.g");
			for (let i = 0; i <= f / 9; i++) put(2 + i, 12 - i, "yg/g");
		},
	}),
];
