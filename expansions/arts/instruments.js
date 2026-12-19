import { character } from "../shared/character.js";
export const instruments = [
	character({
		name: "Fidda",
		trait: "Violin",
		personality: "Warm",
		signature: "Bow reversal",
		colors: "a76c47 5e3b3b ffdca1",
		face: 14,
		actions: "love dance wave",
		tap: "love",
		badge: "y..y/oyyo",
		design: "Violin bridge and pegs",
		motion: "Draws the bow diagonally across the strings and reverses",
		gear: [
			[
				11,
				3,
				"........kk/.......kttk/...kk.kltk/..kttkltk/.ktlytltk/..ktlytk/.ktyltk/ktlttk/.kttk/..kk",
			],
			[4, 5, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 9; i++) put(9 + pulse + i, 2 + i, i === 8 ? "tt" : "w");
		},
	}),
	character({
		name: "Pico",
		trait: "Piccolo",
		personality: "Gentle",
		signature: "Piccolo puff",
		colors: "b5c6cc 65697f fff27c",
		face: 5,
		actions: "love wave nod",
		tap: "love",
		badge: ".yy./yyyo",
		design: "Silver piccolo",
		motion: "Puffs out two note shapes",
		gear: [
			[10, 7, "..........k/.kkkkkkkkkwk/kwwbwbbwbwwk/kssbssbsbsbk/.kkkkkkkkkk"],
			[4, 6, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(11 - pulse * 2, 11 - pulse + beat, ".yy/.y/yy", true);
			put(6 - pulse, 7 - pulse - beat, "y.y/.y", true);
		},
	}),
	character({
		name: "Obi",
		trait: "Oboe",
		personality: "Patient",
		signature: "Oboe pulse",
		colors: "545976 343153 ffdca1",
		face: 6,
		actions: "look inspect sit",
		tap: "shy",
		badge: "yoyo/oyoy",
		design: "Reed and keywork",
		motion: "Sends a wave of note shapes across the crest",
		gear: [
			[11, 6, "........kk/...kkkkkyyk/.kktststtk/kssbsbkkk/ksskkk/.kk"],
			[5, 9, "...k/.kkgk/kgkgk/kgkyk/kgkyk/.kgk/..k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(
					4 + 3 * i,
					6 + Math.round(4 * Math.sin(f * 0.23 + i * 0.8)),
					i % 3 ? "y/y" : ".yy/.y/yy",
				);
		},
	}),
	character({
		name: "Brassy",
		trait: "Trombone",
		personality: "Careful",
		signature: "Slide position",
		colors: "ffa626 8b592a c3ff92",
		face: 8,
		actions: "inspect type look",
		tap: "shy",
		badge: "yyy./..yy",
		design: "Long brass slide",
		motion: "Extends a U-shaped slide as a low note floats up",
		gear: [
			[11, 6, ".......kk/.kkkkkkyyk/kyyyyyoyyyk/kykkkykyyk/kyyyyykkk/.kkkkk"],
			[5, 8, ".kk/kbbk/kbk/kbbk/.kkbk/...k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(-beat, 0);
			const x = 2 * pulse + 2;
			put(18, 7, "y".repeat(x) + "/" + ".".repeat(x - 1) + "y/" + "y".repeat(x));
			put(5, 9 - (f % 9), ".yy/.y/yy");
		},
	}),
	character({
		name: "Tuba",
		trait: "Tuba",
		personality: "Observant",
		signature: "Bass bloom",
		colors: "ffc745 8b693a 89fff2",
		face: 0,
		actions: "look nod inspect",
		tap: "shy",
		badge: "y..y/.yy.",
		design: "Wide flared bell",
		motion: "Sends a widening bass pulse out of its bell",
		gear: [
			[
				10,
				4,
				".kk.....kkkk/kyyk..kkyyyyk/kyykkkykkyyk/.kykykykkyyk/.kyyyyykkyyk/.kykykykkyyk/..kyyyyyyyk/...kkkkkkk",
			],
			[4, 7, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			const x = f % 7;
			put(19 - x, 8 - x, "y".repeat(2 * x + 1));
			put(6, 9 - pulse, ".yy/.y/yy");
		},
	}),
	character({
		name: "Clave",
		trait: "Marimba",
		personality: "Bold",
		signature: "Marimba run",
		colors: "c97848 70413c 89fff2",
		face: 7,
		actions: "proud shake walk",
		tap: "excited",
		badge: "yyyy/y..y",
		design: "Stepped marimba bars",
		motion: "Two mallets work their way down the bars",
		gear: [
			[
				11,
				4,
				"..k.k.k.k/.kykokrktk/klylolrltk/.kykokrktk/.kykokrktk/..kkokrktk/....kkrktk/......k.k",
			],
			[4, 12, ".kkkk/kbbbbk/kbbbbk/.kktk/..ktk/..ktk/...k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i < 2; i++) put(9 + i * 5 + pulse, 2 + (beat === i ? 3 : 0), "t/t/yy/yy");
		},
	}),
	character({
		name: "Saxo",
		trait: "Saxophone",
		personality: "Serene",
		signature: "Blue note",
		colors: "ffc745 8b693a 89fff2",
		face: 5,
		actions: "sit look love",
		tap: "love",
		badge: ".yy./y..y",
		design: "Curved brass neck",
		motion: "Rocks the horn as a bent note climbs from its bell",
		gear: [
			[
				10,
				4,
				"..kkk/.kyyyk..kkk/.kykk..kyyyk/.kyyk...kyk/..kyyk..kyk/..kywykkyyk/...kyyyyyk/....kkkkk",
			],
			[3, 13, ".k.k.k/kwkwkwk/kwkwkwk/kwwwwk/.kkaaak/.kdddk/..kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.22)), beat);
			put(22 + Math.round(3 * Math.sin(f * 0.35)), 11 - Math.floor(f * 0.24), ".uuu/.u/uu");
			put(12, 5 + beat, "w/w/w");
		},
	}),
	character({
		name: "Koto",
		trait: "Koto",
		personality: "Methodical",
		signature: "Bridge bend",
		colors: "f3cd95 856d63 c3ff92",
		face: 15,
		actions: "debug nod type",
		tap: "wink",
		badge: "yy../..yy",
		design: "Long zither bridges",
		motion: "Plucks successive strings and bends one above its bridge",
		gear: [
			[10, 5, ".........kk/.kkkkkkkkttk/ktwwwwwwwwtk/ktwywywywwtk/ktwwwwwwwwtk/kttkkkkkkkk/.kk"],
			[4, 8, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, 0);
			const x = 10 + Math.floor(f * 0.28);
			put(x, 7 - pulse, "wy/wy/wy/yy");
			put(x - 2, 3 + beat, "p.p/.p");
		},
	}),
	character({
		name: "Tabla",
		trait: "Tabla drums",
		personality: "Proud",
		signature: "Treble and bass",
		colors: "cc9150 714e40 f8faff",
		face: 10,
		actions: "proud wave stretch",
		tap: "wave",
		badge: "y.y./.y.y",
		design: "Two skin heads",
		motion: "Alternates fingertips between the two drum skins",
		gear: [
			[
				10,
				5,
				"..kkk....kk/.kwwwk..kwwk/kwsswwkkwsswk/ktytytkktytyk/ktytytkktytyk/.ktttk.ktytyk/..kkk...kkkk",
			],
			[5, 12, "..k/.kyk/kayak/.kyk/.kak/..k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(10, 2 + beat * 3, "lll/lll/l.l");
			put(17, 6 - beat * 3, "llll/l.ll");
			put(beat ? 6 : 23, 10 - (f % 7), "y.y/.y");
		},
	}),
	character({
		name: "Dulci",
		trait: "Hammered dulcimer",
		personality: "Agile",
		signature: "Hammered chords",
		colors: "e7ba72 7f6351 ffdca1",
		face: 1,
		actions: "hop stretch catch",
		tap: "dance",
		badge: "yyy./.yyy",
		design: "Trapezoid soundboard",
		motion: "Bounces two angled hammers across the courses",
		gear: [
			[10, 6, "...kkkkkk/..kttttttk/.kwwyyyywwk/.ktwwwwwwtk/ktttwwwwtttk/.kkkkkkkkkk"],
			[4, 12, ".kkkk/kbbbbk/kbbbbk/.kktk/..ktk/..ktk/...k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(beat, 0);
			put(6 + pulse, 2 + beat * 2, "t/.t/..t/...ww");
			put(20 - pulse, 4 - beat * 2, "...t/..t/.t/ww");
		},
	}),
	character({
		name: "Bando",
		trait: "Accordion",
		personality: "Sprightly",
		signature: "Bellows waltz",
		colors: "ef5050 832d40 f8faff",
		face: 10,
		actions: "dance wave hop",
		tap: "dance",
		badge: ".y../yyy.",
		design: "Red bellows crest with strap details",
		motion: "Opens an accordion fold by fold as a note escapes",
		gear: [
			[
				10,
				5,
				".kk......kk/kaakkkkkkaak/kaywywywyyak/kaytytytyyak/kaywywywyyak/kaakkkkkkaak/.kk......kk",
			],
			[6, 8, ".kk/kttk/ktyk/kttk/ktyk/kttk/.kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i <= pulse; i++) put(14 - i * 2, 6, "bw/bw/bw/bw/bw", true);
			put(20 + pulse, 9 - (f % 8), ".yy/.y/yy");
		},
	}),
	character({
		name: "Sita",
		trait: "Sitar",
		personality: "Playful",
		signature: "Sitar spin",
		colors: "fe893c 8b4a36 89fff2",
		face: 3,
		actions: "dance hop wink",
		tap: "dance",
		badge: ".y.y/y.y.",
		design: "Orange lute crest with gem details",
		motion: "Traces a spiral with a note at its tip",
		gear: [
			[11, 3, "......kk/.....kttk/...kkttk/..kaatak/.kaattaak/kaattyaak/.kaaaaak/..kaaak/...kkk"],
			[5, 11, "..k/.kyk/kyhyk/.kyk/.kdk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.17)), -beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.35 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "y" : ".yy/.y/yy",
				);
			}
		},
	}),
	character({
		name: "Baggy",
		trait: "Bagpipes",
		personality: "Inventive",
		signature: "Bagpipes puff",
		colors: "67bf52 3e6541 fff27c",
		face: 10,
		actions: "type debug inspect",
		tap: "wink",
		badge: ".yy./.yy.",
		design: "Tartan bag and pipes",
		motion: "Puffs out two air shapes",
		gear: [
			[11, 4, ".k.k.k/ktktktk/ktktktk.k/ktktktkktk/.kgrgrrtk/kggrgrgk/.krgrgk/..kkkk"],
			[5, 9, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.32)), beat);
			put(11 - pulse * 2, 11 - pulse + beat, "mmm/..m", true);
			put(6 - pulse, 7 - pulse - beat, "m.m/.m", true);
		},
	}),
	character({
		name: "Djem",
		trait: "Djembe",
		personality: "Daring",
		signature: "Rim and center",
		colors: "d85b43 773239 f8faff",
		face: 14,
		actions: "shake hop proud",
		tap: "excited",
		badge: "y.y./yyyy",
		design: "Goblet drum",
		motion: "Alternates a rim slap with a low center beat",
		gear: [
			[
				11,
				3,
				".kkkkkkkk/kwwwwwwwwk/.ktytytyk/.kttttttk/..ktytyk/...kttk/..kttttk/.kttttttk/..kkkkkk",
			],
			[5, 13, ".kkk/kyyyk/kaaak/kayak/kakak/.kkak/...k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(10 + pulse, 2 + (f % 4), "llll/l.ll");
			if (beat) put(6 - pulse, 6, "w/w/w", true);
		},
	}),
	character({
		name: "Toot",
		trait: "Ocarina",
		personality: "Curious",
		signature: "Ocarina hover",
		colors: "428de2 2b4c8a ffdca1",
		face: 0,
		actions: "inspect look nod",
		tap: "wink",
		badge: "y..y/yyyy",
		design: "Blue clay ocarina",
		motion: "Hovers under a circling note",
		gear: [
			[10, 6, "...kkkk...k/..kuuuukkkuk/.kuwuwuuuuk/kuuuwuwuuk/.kuuuuukk/..kkkkk"],
			[5, 14, ".kk/kaak/kapak/.kaak/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(
				13 + Math.round(10 * Math.sin(f * 0.16)),
				5 + Math.round(3 * Math.sin(f * 0.21)),
				".yy/.y/yy",
			);
			put(2, 9 - beat, "y..y/.y", true);
		},
	}),
	character({
		name: "Kalimba",
		trait: "Thumb piano",
		personality: "Dreamy",
		signature: "Thumb pluck",
		colors: "34b9be 246278 c3ff92",
		face: 9,
		actions: "nap stretch yawn",
		tap: "shy",
		badge: "yy.y/y.yy",
		design: "Thumb piano tines",
		motion: "Thumbs lift the tines in a rising scale",
		gear: [
			[11, 5, "...k.k.k/..kwkwkwk/.kbwbwbwbk/ktywywywytk/ktttwwwtttk/kttttwttttk/.kkkkkkkkk"],
			[5, 11, ".k.k/khkhk/kwhwk/kwwk/.kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			const x = 11 + Math.floor(f / 4);
			put(x, 4 + beat, "w/w/w/y");
			put(x - 1, 10 - (f % 6), "ll/ll");
		},
	}),
	character({
		name: "Gongli",
		trait: "Suspended gong",
		personality: "Helpful",
		signature: "Gong swell",
		colors: "cc9150 714e40 c3ff92",
		face: 14,
		actions: "wave catch nod",
		tap: "wave",
		badge: "yy../yyy.",
		design: "Suspended bronze disk",
		motion: "Strikes the center and sends rings out to both sides",
		gear: [
			[
				11,
				3,
				".kkkkkkkkk/ktttttttttk/ktkkyyykktk/ktkyoooyktk/ktkyoyoyktk/ktkyoooyktk/ktkkyyykktk/ktk.kkk.ktk/.k.......k",
			],
			[4, 13, ".kkkk/kbbbbk/kbbbbk/.kktk/..ktk/..ktk/...k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(beat, 0);
			put(5 + pulse * 2, 6, ".ttt/tttyy/.ttt");
			if (f > 10) put(9 - (f % 9), 4, ".y/y/y/y/.y", true);
		},
	}),
	character({
		name: "Tamb",
		trait: "Tambourine",
		personality: "Adventurous",
		signature: "Tambourine shake",
		colors: "ff8cae 8b4b70 c3ff92",
		face: 2,
		actions: "hop walk look",
		tap: "wave",
		badge: ".yyy/..yy",
		design: "Paired jingles",
		motion: "Puffs out two bell shapes",
		gear: [
			[11, 5, "..kkkkkk/.kbbbbbbk/kbyyyyyybk/kwykkkkywk/kbyyyyyybk/.kbbbbbbk/..kkkkkk"],
			[5, 9, "..k/.kyk/kayak/.kyk/.kak/..k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, ".y/yyy/.t", true);
			put(6 - pulse, 7 - pulse - beat, "y.y/.y", true);
		},
	}),
	character({
		name: "Cajo",
		trait: "Cajón",
		personality: "Swift",
		signature: "Cajón drum",
		colors: "af7752 624141 89fff2",
		face: 3,
		actions: "walk hop wink",
		tap: "excited",
		badge: "yyy./y.y.",
		design: "Wood box and sound hole",
		motion: "Bobs to the beat of paired dot marks",
		gear: [
			[12, 3, ".kkkkkk/kttttttk/ktlllltk/ktlssltk/ktlssltk/ktlllltk/ktlllltk/kttttttk/.kkkkkk"],
			[4, 6, "..kk/.kaak/kaaak/klaak/klalak/kaddak/.kddk/..kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			put(2 + beat, 3 + (Math.floor(f / 5) % 5), "rr/rk", true);
			put(9, 3 + beat, "r.r/r.r", true);
		},
	}),
	character({
		name: "Thera",
		trait: "Theremin",
		personality: "Determined",
		signature: "Air pitch",
		colors: "9974da 573f86 fff27c",
		face: 0,
		actions: "walk proud nod",
		tap: "excited",
		badge: ".y.y/.yyy",
		design: "Antenna and loop",
		motion: "Moves a hand near the antenna to tighten the pitch wave",
		gear: [
			[
				11,
				4,
				".........k/........kbk/.kkk....kbk/kbbbk...kbk/kbkbkkkkkbk/.kbbbbbbbbk/.ktssyysttk/..kkkkkkkk",
			],
			[3, 6, ".k/kyk/kttk/.ktk/..ktk/...ktk/....ktk/.....k", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(0, 0);
			put(26 - pulse, 5 + beat, "lll/l.l/ll");
			for (let i = 0; i < 14; i++)
				put(6 + i, 4 + Math.round(2 * Math.sin(i * (0.4 + pulse * 0.3) + f * 0.3)), "m");
		},
	}),
];
