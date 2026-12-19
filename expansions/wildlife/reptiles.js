import { character } from "../shared/character.js";
export const reptiles = [
	character({
		name: "Chroma",
		trait: "Panther chameleon",
		personality: "Supportive",
		signature: "Flick and retract",
		colors: "a4d744 5d723a ffdca1",
		face: 6,
		actions: "wave catch sit",
		tap: "wave",
		badge: "p..p/oppo",
		design: "Lime panther chameleon crest with curl details",
		motion: "Flicks a pink tongue toward a fly and draws it back",
		gear: [
			[11, 6, "...kkkkk/..kgggggk/.kguggyggk/kgykggykgk/.kgggggggk/..kkkkkkk"],
			[4, 7, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			const d = Math.max(0, 10 - Math.abs(f - 15));
			part(beat, 0);
			put(17, 9, "p".repeat(d + 1));
			put(f < 15 ? 27 : 17 + d, 7 + beat, "b.b/ksk");
		},
	}),
	character({
		name: "Gekko",
		trait: "Leopard gecko",
		personality: "Tireless",
		signature: "Sticky toe climb",
		colors: "e7ba72 7f6351 ffdca1",
		face: 1,
		actions: "walk proud inspect",
		tap: "excited",
		badge: ".pp./pppo",
		design: "Sand leopard gecko crest with toes details",
		motion: "Alternates splayed toe pads while scrambling up a wall",
		gear: [
			[10, 6, "..kkkkkkkk/.kooyooyook/kyykyyykyyk/kyttkykttyk/.kkyyyyyyk/...kkkkkk"],
			[3, 11, ".k.k.k/kykykyk/.kaaak/..kak/..kak/.kaak/..kk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(beat, -Math.floor(f / 10));
			for (let i = 0; i < 2; i++)
				put(i ? 24 : 3, 10 - Math.floor(f / 6) - (beat === i ? 2 : 0), "y.y/.o/yyy");
		},
	}),
	character({
		name: "Serrin",
		trait: "King cobra",
		personality: "Studious",
		signature: "Hood warning",
		colors: "ffc745 8b693a ffdca1",
		face: 7,
		actions: "inspect look love",
		tap: "wink",
		badge: "popo/opop",
		design: "Gold king cobra crest with hood details",
		motion: "Flares a patterned hood and flicks a forked tongue",
		gear: [
			[11, 5, "...kkkk/..kttttk/.kykllkyk/kttttttttk/.kktyytkk/..kttttk/...kkkk"],
			[3, 8, "...kk/..kaak/.kaayak/kayayak/kaaaaak/.kaddak/..kaak/...kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(beat, -Math.floor(pulse / 2));
			put(9 - pulse, 6, ".tty/tyyt/tllt/.ttt", true);
			put(14 + beat, 10, f % 6 < 3 ? "r/r/r.r" : "r");
		},
	}),
	character({
		name: "Dilly",
		trait: "Nile crocodile",
		personality: "Mellow",
		signature: "River snap",
		colors: "6eaa64 415b4a fff27c",
		face: 4,
		actions: "nap stretch nod",
		tap: "shy",
		badge: "ppp./..pp",
		design: "Moss nile crocodile crest with scale details",
		motion: "Snaps white teeth over a fish swimming between its jaws",
		gear: [
			[
				9,
				5,
				"..kk....kk/.kggkkkkggk/kgykggggkygk/kgggggggggggk/kwwgwwgwwgwk/.kkggggggkk/...kkkkkk",
			],
			[5, 5, "..k/.kak/kayak/.kdak/kayak/.kdak/kayak/.kddk/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -beat);
			put(10, 9 + Math.floor(pulse / 2), "w..w..w..w/gggggggggg");
			put(26 - Math.floor(f * 0.42), 9 + beat, "uub.u/.uuu");
		},
	}),
	character({
		name: "Spike",
		trait: "Desert horned lizard",
		personality: "Thoughtful",
		signature: "Spike shake",
		colors: "cc9150 714e40 c3ff92",
		face: 6,
		actions: "love wave sit",
		tap: "love",
		badge: "p..p/.pp.",
		design: "Bronze desert horned lizard crest with spike details",
		motion: "Puffs out two dust shapes",
		gear: [
			[10, 6, ".k..k..k..k/ktkktkktkktk/.kttttttttk/kyttlttlttyk/.kaaaaaaakk/..kkkkkkk"],
			[5, 12, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, "t..l/.t", true);
			put(6 - pulse, 7 - pulse - beat, "y.y/.y", true);
		},
	}),
	character({
		name: "Shelly",
		trait: "Galapagos tortoise",
		personality: "Perceptive",
		signature: "Cactus bite",
		colors: "91a85b 535a45 fff27c",
		face: 9,
		actions: "look nod proud",
		tap: "shy",
		badge: "pppp/p..p",
		design: "Olive galapagos tortoise crest with shell details",
		motion: "Nibbles a prickly pad and leaves a crescent bite",
		gear: [
			[10, 5, "....kkkk/..kkggggkk/.kggtyytggk/kgtgtyytgtgk/kgtygttgytgk/kttttttttttk/.kkkkkkkkkk"],
			[3, 7, "...kkk/..kaaak/.kayak/kaydak/kaddk/.kddk/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(pulse, beat);
			put(23, 5, f < 19 ? ".ggg/gygg/gggg/.gg/..g" : "...g/..gg/gggg/.gg/..g");
			if (f > 18) put(19 + beat, 8 + (f % 5), "g.g");
		},
	}),
	character({
		name: "Patag",
		trait: "Flying lizard",
		personality: "Unhurried",
		signature: "Flying lizard glide",
		colors: "fe893c 8b4a36 c3ff92",
		face: 9,
		actions: "look inspect proud",
		tap: "shy",
		badge: ".pp./p..p",
		design: "Orange flying lizard crest with sail details",
		motion: "Glides under a drifting leaf",
		gear: [
			[11, 6, "...kkkk/..kggggkk/.kggyggygk/kgggyyyggk/.kggggggk/..kkkkkk"],
			[3, 12, ".k/kak/kyak/kyaak/kayaak/kayaaak/.kayaak/..kaaak/...kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.21)), Math.floor(pulse / 2));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".gg/gyg/gg");
			put(8 + Math.floor(x / 2), 9 - beat, "gg..g", true);
		},
	}),
	character({
		name: "Frilly",
		trait: "Frilled lizard",
		personality: "Commanding",
		signature: "Warning collar",
		colors: "d85b43 773239 89fff2",
		face: 12,
		actions: "proud wave coffee",
		tap: "wave",
		badge: "pp../..pp",
		design: "Brick frilled lizard crest with frill details",
		motion: "Flashes a pleated red and gold frill on both sides",
		gear: [
			[11, 6, "...kkkk/..kyyyyk/.koyrryok/koyrrrryok/.koyyyyok/..kkkkkk"],
			[3, 7, "....k/.k.kak/kykayk/kayyyk/kaaayk/kayaayk/kyyyak/.kayak/..kaak/...kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i <= 2 * pulse; i++)
				put(10 - i, 5 + Math.floor(i / 3), i % 2 ? "rr/r/o/r/rr" : "y/oy/y/oy/y", true);
		},
	}),
	character({
		name: "Komodo",
		trait: "Komodo monitor",
		personality: "Easygoing",
		signature: "Scent sampling",
		colors: "9e9eaa 5a556e ffdca1",
		face: 1,
		actions: "sit look inspect",
		tap: "love",
		badge: "p.p./.p.p",
		design: "Ash komodo monitor crest with scale details",
		motion: "Sweeps a long forked tongue across a scent trail",
		gear: [
			[10, 6, "...kkkkkk/..kaaaaaak/.kakaaaakak/kaaaaaaaaaak/.kbbttttbbk/..kkkkkkkk"],
			[5, 9, "..k/.kak/kayak/.kdak/kayak/.kdak/kayak/.kddk/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(beat, 0);
			put(18, 8, "y".repeat(2 * pulse + 1));
			put(19 + pulse * 2, 7 + beat, ".y/y/.y");
			put(26, 3 + (f % 4), "l.l/.l");
		},
	}),
	character({
		name: "Basil",
		trait: "Basilisk lizard",
		personality: "Energetic",
		signature: "Water run",
		colors: "36b68c 25615e 89fff2",
		face: 7,
		actions: "walk hop love",
		tap: "excited",
		badge: "ppp./.ppp",
		design: "Jade basilisk lizard crest with crest details",
		motion: "Alternates tiny footfalls with splashes along the waterline",
		gear: [
			[11, 4, "......kk/.....kggk/....kgggk/...kgggyk/..kggggyk/.kgggggyyk/kggggggggk/.kkkkkkkk"],
			[4, 5, "...k/..kak/.kaak/kaak/kyaak/.kyaak/..kdak/...kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.floor(f / 4) - 5, -beat);
			put(5, 12, "uuummuuummuuummuuummuu");
			put(9 + Math.floor(f / 4) + beat * 4, 8 + (f % 4), "u.u/.m/gg");
		},
	}),
	character({
		name: "Tufty",
		trait: "Tuatara",
		personality: "Audacious",
		signature: "Third eye blink",
		colors: "91a85b 535a45 fff27c",
		face: 10,
		actions: "shake hop catch",
		tap: "excited",
		badge: ".p../ppp.",
		design: "Olive tuatara crest with quill details",
		motion: "Reveals a tiny crown eye that closes under the sun",
		gear: [
			[9, 6, "...k..k..k/..kwkkwkkwk/.kwgwwgwwgwk/kgagagagagagk/.kkyyyyykkkk/...kkkkk"],
			[3, 9, ".k..k/kwkkwk/kwtkwk/kwtkwtk/.ktkwtk/..ktttk/..kaaak/...kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(13, 4 + beat, f % 14 < 4 ? "ttttt" : ".yyy/gykyg/.yyy");
			put(4 + Math.floor(f / 2), 2 + beat, ".y/yhy/.y");
		},
	}),
	character({
		name: "Caiman",
		trait: "Spectacled caiman",
		personality: "Exploratory",
		signature: "Caiman soak",
		colors: "34b9be 246278 fff27c",
		face: 15,
		actions: "hop walk type",
		tap: "wave",
		badge: ".p.p/p.p.",
		design: "Teal spectacled caiman crest with fin details",
		motion: "Raises three bubble shapes in staggered columns",
		gear: [
			[10, 5, "..kk....kk/.kuukkkkuuk/kuykyuuykyuk/.kkuuuuuukk/..kwuwuuwk/..kaaaaaak/...kkkkkk"],
			[3, 13, "..k/.kak/kaak/kaaak/kaadak/.kaddak/..kkkk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 4) % 12), i === 1 ? ".uu/uh.u/.uu" : "u/u");
		},
	}),
	character({
		name: "Ratta",
		trait: "Rattlesnake",
		personality: "Lively",
		signature: "Tail rattle",
		colors: "cc9150 714e40 c3ff92",
		face: 2,
		actions: "dance wave look",
		tap: "dance",
		badge: ".pp./.pp.",
		design: "Bronze rattlesnake crest with rattle details",
		motion: "Shakes a segmented tail faster as it rises",
		gear: [
			[11, 5, "..kkkkkk/.kooooook/kooykkyook/ktttootttk/.kyyyyyyk/..krrrkk/...kkk"],
			[4, 9, "...k/..ktk/.ktytk/..ktk/.ktytk/..ktk/.ktytk/..ktk/...k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(-beat, 0);
			for (let i = 0; i < 5; i++)
				put(21 + i + Math.round(Math.sin(f * f * 0.035 + i)), 10 - i - pulse, "yt/ty");
			if (beat) put(27, 3, "y.y/.y");
		},
	}),
	character({
		name: "Aspen",
		trait: "Emerald tree boa",
		personality: "Witty",
		signature: "Emerald tree boa coil",
		colors: "36b68c 25615e c3ff92",
		face: 7,
		actions: "dance hop love",
		tap: "dance",
		badge: "p.p./pppp",
		design: "Jade emerald tree boa crest with branch details",
		motion: "Traces a spiral with a tongue at its tip",
		gear: [
			[11, 5, "..kkkkkk/.kggggggk/kggwggwggk/kggggggggk/.kkggtgggk/kttttttttk/.kkkkkkkk"],
			[4, 12, ".k..k/ktkktk/ktktk/.kttk/..ktk/.ktttk/..kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.17)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.26 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "r" : "rrr/...p/..p.p",
				);
			}
		},
	}),
	character({
		name: "Agami",
		trait: "Bearded dragon",
		personality: "Mindful",
		signature: "Beard display",
		colors: "fe893c 8b4a36 f8faff",
		face: 7,
		actions: "inspect type love",
		tap: "shy",
		badge: "p..p/pppp",
		design: "Orange bearded dragon crest with beard details",
		motion: "Puffs out a dark spiky beard and nods twice",
		gear: [
			[10, 6, "..kkkkkkkk/.ktyyyyyytk/kyyyyttyyyyk/.kkttttttkk/..kytytytk/...kkkkkk"],
			[4, 12, ".k.kk/kyktyk/kaytyk/.kayyk/.kayk/..kyk/...k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, Math.round(Math.sin(f * 0.32)));
			for (let i = 0; i < 4; i++) put(10 - pulse + i, 10 + (i % 2), "td/dd/.s", true);
		},
	}),
	character({
		name: "Snips",
		trait: "Snapping turtle",
		personality: "Spirited",
		signature: "Ambush bite",
		colors: "6eaa64 415b4a fff27c",
		face: 1,
		actions: "proud shake inspect",
		tap: "excited",
		badge: "pp.p/p.pp",
		design: "Moss snapping turtle crest with hook details",
		motion: "Bursts from reeds and snaps a hooked beak shut",
		gear: [
			[10, 5, "..kkkkkkk/.kgttgttgk/ktgtggtggtk/.kttyyyttk/..kkyykkk/...kttk/....kk"],
			[3, 13, ".k.k.k/kwkwkwk/kwkwkwk/kwwwwk/.kkaaak/.kdddk/..kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			const x = Math.max(0, 5 - Math.abs(f - 14));
			part(x, beat);
			put(16 + x, 9 + beat, "yyyy/...t");
			put(23, 5, "g.g/g.g/.gg/.g/.g/.gg/.g");
			put(24 + beat, 9 + (f % 4), "u.u");
		},
	}),
	character({
		name: "Bandy",
		trait: "Banded krait",
		personality: "Analytical",
		signature: "Banded ripple",
		colors: "545976 343153 f8faff",
		face: 4,
		actions: "debug nod sit",
		tap: "wink",
		badge: "pp../ppp.",
		design: "Ink banded krait crest with stripe details",
		motion: "Undulates in alternating black and ivory bands under a crescent",
		gear: [
			[10, 6, "....kk..kk/..kkwwkkwwk/.kkwwkkwwkk/..kwwkkwwk/..kyykkyyk/...kk..kk"],
			[5, 9, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(-beat, 0);
			for (let i = 0; i < 15; i++)
				put(8 + i, 9 + Math.round(2 * Math.sin(f * 0.23 + i * 0.7)), i % 4 < 2 ? "ww" : "kk");
			put(22 - pulse, 2, "ww/w/ww");
		},
	}),
	character({
		name: "Briny",
		trait: "Marine iguana",
		personality: "Resourceful",
		signature: "Marine iguana sneeze",
		colors: "7792ac 464e6f 89fff2",
		face: 4,
		actions: "type debug nod",
		tap: "wink",
		badge: ".ppp/..pp",
		design: "Slate marine iguana crest with crest details",
		motion: "Puffs out two salt shapes",
		gear: [
			[10, 6, "....k..k/..kktkktk/.kbtbtbtbkk/kbbssbbssbbk/.kakkbbkkak/..k..kk..k"],
			[4, 11, "...k/..kak/.kaak/kaak/kyaak/.kyaak/..kdak/...kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			put(11 - pulse * 2, 11 - pulse + beat, "h..w/.h", true);
			put(6 - pulse, 7 - pulse - beat, "h.h/.h", true);
		},
	}),
	character({
		name: "Slider",
		trait: "Red-eared slider",
		personality: "Acrobatic",
		signature: "Lily pad slide",
		colors: "67bf52 3e6541 89fff2",
		face: 1,
		actions: "hop stretch inspect",
		tap: "dance",
		badge: "ppp./p.p.",
		design: "Grass red-eared slider crest with shell details",
		motion: "Slips off a split lily pad with a small splash",
		gear: [
			[11, 6, "..kkkkkk/.kggttggk/kgggyygggk/krgkggkgrk/krrggggrrk/.kkkkkkkk"],
			[3, 10, "...kkk/..kaaak/.kayak/kaydak/kaddk/.kddk/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(pulse, Math.floor(pulse / 2));
			put(7, 11, ".gggg.g/gggggggg/.gggggg");
			put(21 + beat, 11 - (f % 7), "u..u/.mm");
		},
	}),
	character({
		name: "Matty",
		trait: "Mata mata turtle",
		personality: "Friendly",
		signature: "Leaf litter camouflage",
		colors: "c97848 70413c ffdca1",
		face: 5,
		actions: "love dance stretch",
		tap: "love",
		badge: ".p.p/.ppp",
		design: "Sienna mata mata turtle crest with beard details",
		motion: "Hides a fringed snout behind overlapping leaves",
		gear: [
			[9, 5, ".k..k..k..k/ktkktkktkktk/.kttttttttkk/ktttyyttyyttk/.kkttkkttkkk/...kttttk/....kkkk"],
			[4, 13, ".k.kk/kyktyk/kaytyk/.kayyk/.kayk/..kyk/...k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(3 + 2 * pulse, 6 + beat, "t/ttl/tlytt/.tttt/..tt", true);
			put(12, 10 + (f % 3), "gg..ll/.ggll");
		},
	}),
];
