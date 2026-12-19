import { character } from "../shared/character.js";
export const insects = [
	character({
		name: "Dotty",
		trait: "Ladybird",
		personality: "Regal",
		signature: "Spotted wing cases",
		colors: "ef5050 832d40 ffdca1",
		face: 14,
		actions: "proud wave walk",
		tap: "wave",
		badge: "v..v/ovvo",
		design: "Red ladybird crest with antenna details",
		motion: "Opens red spotted wing cases to reveal beating ivory wings",
		gear: [
			[11, 5, "/..kkkkkk/.kaakkaak/kakakaakak/kaaakaaak/kakakkakak/.k.k..k.k"],
			[3, 10, ".k/kyk/kttk/.ktk/..ktk/...ktk/....ktk/.....k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -beat);
			put(9 - pulse, 6 + beat, ".rrr/rkrr/rrkr/.rr", true);
			if (pulse > 1) put(8 - pulse, 2 + (f % 3), "ww/.ww/..w", true);
		},
	}),
	character({
		name: "Buzz",
		trait: "Bumblebee",
		personality: "Investigative",
		signature: "Pollen baskets",
		colors: "ffc745 8b693a ffdca1",
		face: 3,
		actions: "inspect look sit",
		tap: "wink",
		badge: ".vv./vvvo",
		design: "Gold bumblebee crest with wing details",
		motion: "Collects golden pollen in two baskets while hovering",
		gear: [
			[11, 5, "/.kkkkkkkk/kyykyykyyk/kaakaakaak/.kkkyykkk/..kyyyyk/...kkkk"],
			[4, 8, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(beat, -Math.floor(pulse / 2));
			put(4, 8 + beat, ".ww/wyww/.ww/..g", true);
			put(8, 6 + (f % 4), f < 16 ? "y" : "yy/oy", true);
		},
	}),
	character({
		name: "Morpho",
		trait: "Blue morpho",
		personality: "Lightfooted",
		signature: "Iridescent flash",
		colors: "428de2 2b4c8a f8faff",
		face: 7,
		actions: "hop stretch love",
		tap: "dance",
		badge: "vovo/ovov",
		design: "Azure blue morpho crest with butterfly details",
		motion: "Folds and reopens blue wings to reveal mint eyespots",
		gear: [
			[11, 5, ".kk....kk/kuuk..kuuk/kummkkmmuk/kuuukkuuuk/.kuukkuuk/..kakkak/...k..k"],
			[2, 6, "..kkk/.kaaak/kauuaak/kauwaaak/.kauuaak/..kaaak/.kuaak/.kuuak/..kak/...k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, -beat);
			const d = Math.round(5 * Math.abs(Math.sin(f * 0.23)));
			put(3 + d, 4 + beat, d < 3 ? "uuu/ummu/ukum/ummu/.uu" : "uu/um/um/uu", true);
		},
	}),
	character({
		name: "Atlasia",
		trait: "Luna moth",
		personality: "Imaginative",
		signature: "Luna moth drift",
		colors: "61dabe 3a7378 f8faff",
		face: 3,
		actions: "nap stretch look",
		tap: "shy",
		badge: "vvv./..vv",
		design: "Mint luna moth crest with tail details",
		motion: "Glides under a floating moon",
		gear: [
			[12, 5, ".k....k/kmk..kmk/.kgkkgk/..kggk/..kyyk/..kggk/...kk"],
			[5, 8, "...k/..kak/.kaak/kaaak/kawak/kawwk/kadk/.kdk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.17)), Math.round(Math.sin(f * 0.38)));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".y/y/y/.y");
			put(8 + Math.floor(x / 2), 9 - beat, "yy..y", true);
		},
	}),
	character({
		name: "Libby",
		trait: "Dragonfly",
		personality: "Fleet",
		signature: "Dragonfly zip",
		colors: "34b9be 246278 c3ff92",
		face: 12,
		actions: "walk hop wave",
		tap: "excited",
		badge: "v..v/.vv.",
		design: "Teal dragonfly crest with blade details",
		motion: "Dashes through streaks of ripple pixels",
		gear: [
			[10, 6, "...kkkkkk/..kuummuuk/.kmkkmmkkmk/..kguggugk/...kggggk/....kkkk"],
			[3, 11, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(1 * Math.sin(f * 0.24)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(22 - ((f * (i + 1) + 4 * i) % 22), 2 + i * 4 + beat, i ? "mm..m" : "m...m/.mmm");
		},
	}),
	character({
		name: "Chirp",
		trait: "Field cricket",
		personality: "Sociable",
		signature: "Field cricket trill",
		colors: "67bf52 3e6541 ffdca1",
		face: 2,
		actions: "love dance shake",
		tap: "love",
		badge: "vvvv/v..v",
		design: "Grass field cricket crest with hook details",
		motion: "Sends up a sequence of note shapes",
		gear: [
			[11, 5, ".k......k/kgk....kgk/.kgk..kgk/..kgkkgk/.kggggggk/kgggwwgggk/.kkkkkkkk"],
			[3, 13, ".k.k.k/kwkwkwk/kwkwkwk/kwwwwk/.kkaaak/.kdddk/..kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) put(5 + 7 * i + beat, 10 - ((f + i * 6) % 11), ".yy/.y/yy");
		},
	}),
	character({
		name: "Ringo",
		trait: "Cicada",
		personality: "Alert",
		signature: "Cicada pulse",
		colors: "6eaa64 415b4a 89fff2",
		face: 15,
		actions: "look nod type",
		tap: "shy",
		badge: ".vv./v..v",
		design: "Moss cicada crest with glass details",
		motion: "Sends a wave of thump shapes across the crest",
		gear: [
			[10, 6, "..kkkkkkkk/.koottttook/kokogaagokok/.kkllggllkk/..kggggggk/...kkkkkk"],
			[3, 6, "...kk/..kwwk/.kwhbwk/kwbbwbk/kwwbbwk/.kwwwk/..kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 8; i++)
				put(
					4 + 3 * i,
					6 + Math.round(4 * Math.sin(f * 0.25 + i * 0.8)),
					i % 3 ? "y/y" : "y..y/.hh/y..y",
				);
		},
	}),
	character({
		name: "Luxy",
		trait: "Firefly",
		personality: "Softhearted",
		signature: "Firefly glow",
		colors: "ffc745 8b693a f8faff",
		face: 10,
		actions: "love wave catch",
		tap: "love",
		badge: "vv../..vv",
		design: "Gold firefly crest with wing details",
		motion: "Lights four spark shapes in sequence",
		gear: [
			[11, 5, "...kkkk/..kssssk/.ksskkssk/kssttttssk/.kyyyyyyk/..kwhhwk/...kkkk"],
			[4, 6, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "h.h/.y" : t < 23 ? "h..h/.h" : "h");
			}
		},
	}),
	character({
		name: "Staggy",
		trait: "Stag beetle",
		personality: "Generous",
		signature: "Mandible lift",
		colors: "af7752 624141 c3ff92",
		face: 9,
		actions: "wave catch proud",
		tap: "wave",
		badge: "v.v./.v.v",
		design: "Cocoa stag beetle crest with scale details",
		motion: "Closes curved pincers on a twig and lifts it",
		gear: [
			[11, 4, ".k......k/ktkk..kktk/ktktkktktk/.kttkkttk/..ktkktk/..kaaaak/.kattttak/..kkkkkk"],
			[5, 11, "..k/.kak/kayak/.kdak/kayak/.kdak/kayak/.kddk/..kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			const d = Math.min(3, Math.floor(f / 4));
			part(0, -beat);
			put(7 + d, 5 - beat, "tt/t/t.t/.tt", true);
			put(11, 8 - pulse, "tttttttttt/tllttlttlt");
		},
	}),
	character({
		name: "Manny",
		trait: "Praying mantis",
		personality: "Brave",
		signature: "Foreleg ambush",
		colors: "a4d744 5d723a fff27c",
		face: 5,
		actions: "proud shake stretch",
		tap: "excited",
		badge: "vvv./.vvv",
		design: "Lime praying mantis crest with sickle details",
		motion: "Snaps two folded forelegs around a hovering fly",
		gear: [
			[11, 5, ".k......k/kgk....kgk/.kgkkkkgk/kyggggggyk/kggkkkkggk/.kggggggk/..kkkkkk"],
			[4, 7, "..k/.kak/kaaak/kakak/kakak/.kkak/..kdak/...kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			const d = Math.max(0, 6 - Math.abs(18 - f));
			part(0, beat);
			put(5 + d, 4 + beat, "..g/.gg/gg/.gg/..gg", true);
			put(14, 2 + Math.floor(pulse), "b.b/ksk");
		},
	}),
	character({
		name: "Leafy",
		trait: "Walking leaf",
		personality: "Steady",
		signature: "Walking leaf hide",
		colors: "67bf52 3e6541 ffdca1",
		face: 11,
		actions: "look inspect hop",
		tap: "shy",
		badge: ".v../vvv.",
		design: "Grass walking leaf crest with leaf details",
		motion: "Closes in from both sides with leaf marks",
		gear: [
			[11, 4, "....kk/...kggk/...kgygk/..kggygk/.kgggyggk/kggggyyggk/.kggggggk/..kkkkkk"],
			[4, 7, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(3 + pulse, 3 + beat, ".gg/gyg/gg", true);
			for (let i = 0; i < pulse; i++) put(4 + i * 2, 8 + beat, "gg/gg/gg", true);
		},
	}),
	character({
		name: "Twiglet",
		trait: "Stick insect",
		personality: "Reflective",
		signature: "Stick insect sway",
		colors: "e7ba72 7f6351 c3ff92",
		face: 10,
		actions: "sit look catch",
		tap: "love",
		badge: ".v.v/v.v.",
		design: "Sand stick insect crest with branch details",
		motion: "Sways beneath a drifting twig",
		gear: [
			[11, 4, ".k.....k/ktk...ktk/.ktk.ktk/..ktktk/...ktk/..ktttk/..ktytk/...kkk"],
			[4, 11, ".k..k/ktkktk/ktktk/.kttk/..ktk/.ktttk/..kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.24)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.3 + i)),
					1 + i * 3 + beat,
					i === 0 ? "t.t/.t/.t" : "y/y",
				);
		},
	}),
	character({
		name: "Weevil",
		trait: "Acorn weevil",
		personality: "Cheerful",
		signature: "Acorn bore",
		colors: "cc9150 714e40 fff27c",
		face: 2,
		actions: "dance wave shake",
		tap: "dance",
		badge: ".vv./.vv.",
		design: "Bronze acorn weevil crest with round details",
		motion: "Taps its snout into an acorn and lifts out crumbs",
		gear: [
			[10, 6, "..kkkkk/.kgggggkkk/.kgaaattttk/.kgaaakkkttk/..kaaak..ktk/...kkk....k"],
			[3, 12, "..kkk/.kaaak/kaappak/kapppak/kaappak/.kaaak/..kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(pulse, beat);
			put(23, 8, ".tttt/tttttt/.llll/.lyyl/..ll");
			put(22 - (f % 5), 5 + (f % 4), "l.t/.l");
		},
	}),
	character({
		name: "Skater",
		trait: "Pond skater",
		personality: "Cautious",
		signature: "Pond skater skate",
		colors: "81d6ec 4b718f c3ff92",
		face: 8,
		actions: "inspect type dance",
		tap: "shy",
		badge: "v.v./vvvv",
		design: "Ice pond skater crest with leg details",
		motion: "Sweeps a ripple along the rim",
		gear: [
			[11, 6, "...kkkk/..kbbbbk/.kybkkbyk/..kssssk/.kuuuuuuk/..kkkkkk"],
			[3, 7, "...k/..kak/..kak/.kakak/.kakkak/kak.kak/kak.kak/.k...k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(1 * Math.sin(f * 0.14)), Math.floor(pulse / 2));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "m...m/.mmm");
			put(12 + x, 11, "mm.m..m");
		},
	}),
	character({
		name: "Cutter",
		trait: "Leafcutter ant",
		personality: "Intrepid",
		signature: "Leafcutter ant carry",
		colors: "d85b43 773239 89fff2",
		face: 15,
		actions: "shake hop wink",
		tap: "excited",
		badge: "v..v/vvvv",
		design: "Brick leafcutter ant crest with antenna details",
		motion: "Tosses a leaf over the crest",
		gear: [
			[11, 5, "..k...k/.kgk.kgk/.kggkggk/kgggygggk/.kgggggk/..ktttk/...kkk"],
			[3, 7, ".k/kyk/kttk/.ktk/..ktk/...ktk/....ktk/.....k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, -beat);
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), ".gg/gyg/gg");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "gg");
		},
	}),
	character({
		name: "Hornet",
		trait: "Paper wasp",
		personality: "Creative",
		signature: "Paper wasp build",
		colors: "ffa626 8b592a f8faff",
		face: 2,
		actions: "type debug shake",
		tap: "wink",
		badge: "vv.v/v.vv",
		design: "Amber paper wasp crest with wing details",
		motion: "Stacks hex shapes in two rows",
		gear: [
			[11, 5, "...kkkk/..kyyyyk/.kykyykyk/.kykkkkyk/..kyttyyk/.kytyytyk/..kkkkkk"],
			[4, 11, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, ".y/y.y/.y");
		},
	}),
	character({
		name: "Dungy",
		trait: "Dung beetle",
		personality: "Persistent",
		signature: "Uphill roll",
		colors: "525ba8 33326d f8faff",
		face: 15,
		actions: "walk proud type",
		tap: "excited",
		badge: "vv../vvv.",
		design: "Navy dung beetle crest with horn details",
		motion: "Pushes a rotating ball of earth up a slope",
		gear: [
			[11, 6, "...kkkk/..kbbbbk/.kbaaaabk/kbbaaaabbk/.kbttttbk/..kkkkkk"],
			[4, 12, ".k..k/kakkak/kakkak/kaaaak/.kaak/.kaak/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			const x = Math.floor(f / 4);
			part(x - 5, -Math.floor(x / 4));
			put(14 + x, 8 - Math.floor(x / 2), beat ? ".ttt/tllt/tttt/.tt" : ".ttt/tttt/tllt/.tt");
			for (let i = 0; i < 14; i++) put(13 + i, 13 - Math.floor(i / 2), "t");
		},
	}),
	character({
		name: "Silka",
		trait: "Silkworm",
		personality: "Mischievous",
		signature: "Silkworm spin",
		colors: "f3cd95 856d63 fff27c",
		face: 12,
		actions: "dance hop wave",
		tap: "dance",
		badge: ".vvv/..vv",
		design: "Cream silkworm crest with curl details",
		motion: "Traces a spiral with a thread at its tip",
		gear: [
			[11, 6, "...kkkkk/..kwwwwwk/.kwlwwlwwk/kwwwwwwwwk/.kwllwwwk/..kkkkkk"],
			[4, 7, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.12)), beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.25 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "v" : "v.w/.v/w.v",
				);
			}
		},
	}),
	character({
		name: "Glint",
		trait: "Jewel beetle",
		personality: "Outgoing",
		signature: "Jewel beetle shine",
		colors: "36b68c 25615e fff27c",
		face: 10,
		actions: "hop walk catch",
		tap: "wave",
		badge: "vvv./v.v.",
		design: "Jade jewel beetle crest with shell details",
		motion: "Lights four gem shapes in sequence",
		gear: [
			[11, 5, "...kkkk/..kmmmmk/.kmuggumk/kmguvvugmk/.kkgmmgkk/..kguugk/...kkkk"],
			[3, 9, "...kkk/..kaaak/.kayak/kaydak/kaddk/.kddk/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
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
		name: "Skippy",
		trait: "Grasshopper",
		personality: "Thorough",
		signature: "Grass leap",
		colors: "a4d744 5d723a fff27c",
		face: 8,
		actions: "debug nod dance",
		tap: "wink",
		badge: ".v.v/.vvv",
		design: "Lime grasshopper crest with leg details",
		motion: "Springs between two bending grass stems",
		gear: [
			[11, 5, ".....k/..kkkgk/.kgggkkkk/.kggggggyk/kgggkkgyyk/.kggggaak/..kkkkkk"],
			[3, 12, "...k/..kak/..kak/.kakak/.kakkak/kak.kak/kak.kak/.k...k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			const h = Math.round(4 * Math.sin(f * 0.08));
			part(Math.round(f * 0.32) - 6, -h);
			put(3, 8 + beat, "g..g/.ggg/..gg/..g/..g", true);
			put(6 + Math.floor(f * 0.32), 10 - h, ".g/g/.gg", true);
		},
	}),
];
