import { character } from "../shared/character.js";
export const traditions = [
	character({
		name: "Henna",
		trait: "Henna art",
		personality: "Outgoing",
		signature: "Henna art trail",
		colors: "a76c47 5e3b3b fff27c",
		face: 4,
		actions: "hop walk nod",
		tap: "wave",
		badge: "v..v/ovvo",
		design: "Umber hand crest with flower details",
		motion: "Leaves a winding curl trail",
		gear: [
			[12, 4, "...k.k/..kykyk/.kyyyyyk/.kyyyyyk/kyytyyyk/.kyyyyyk/..kyyyk/...kkk"],
			[5, 7, "..k/.kpk/kpypk/.kpk/.kgk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.2)), beat);
			for (let i = 0; i < 4; i++)
				put(
					2 + ((f + 6 * i) % 25),
					3 + Math.round(2 * Math.sin(f * 0.29 + i)) + 2 * i,
					i === 0 ? "gg/g./gg" : "gg",
				);
		},
	}),
	character({
		name: "Koin",
		trait: "Koinobori streamers",
		personality: "Lightfooted",
		signature: "Koin’s wind flutter",
		colors: "537be8 33438d 89fff2",
		face: 9,
		actions: "hop stretch proud",
		tap: "dance",
		badge: ".vv./vvvo",
		design: "Blue fish crest with thread details",
		motion: "Flutters between two wind shapes",
		gear: [
			[10, 5, "......kkk/..k..kaaak/.kakkaakaak/kaaaaaaaaaak/.kakkaaaaak/..k..kaaak/......kkk"],
			[6, 12, ".k/kyk/.kyk/kyk/.kyk/kyk/.k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, -beat);
			put(1 + beat, 4 + Math.round(3 * Math.sin(f * 0.28)), "mm/.mm", true);
			put(4 + beat, 11 + beat, "mm/.mm", true);
		},
	}),
	character({
		name: "Wrea",
		trait: "Flower lei",
		personality: "Mischievous",
		signature: "Flower lei spiral",
		colors: "ff8cae 8b4b70 f8faff",
		face: 7,
		actions: "dance hop love",
		tap: "dance",
		badge: "vovo/ovov",
		design: "Pink ring crest with flower details",
		motion: "Traces a spiral with a petal at its tip",
		gear: [
			[10, 5, "...kkkkkk/..kaaaaaak/.kaakkkkaak/kaak....kaak/.kaakkkkaak/..kaaaaaak/...kkkkkk"],
			[5, 9, "..k/.kpk/kpypk/.kpk/.kgk/..k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
			[21, 7, "..g/.kpk/kpypk/.kpk/.gg/..p", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.21)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.26 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "p" : "pp/.w",
				);
			}
		},
	}),
	character({
		name: "Rang",
		trait: "Rangoli",
		personality: "Creative",
		signature: "Rangoli build",
		colors: "ffc745 8b693a ffdca1",
		face: 8,
		actions: "type debug dance",
		tap: "wink",
		badge: "vvv./..vv",
		design: "Powder flower",
		motion: "Stacks grain shapes in two rows",
		gear: [
			[12, 3, "....k/..kkpkk/.kykpkyk/.kkpppkk/kgppwppgk/.kkpppkk/.kykpkyk/..kkpkk/....k"],
			[5, 8, "..k/.kpk/kppwk/.kppk/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, "y.h");
		},
	}),
	character({
		name: "Kints",
		trait: "Kintsugi",
		personality: "Softhearted",
		signature: "Gold repair",
		colors: "525ba8 33326d 89fff2",
		face: 15,
		actions: "love wave type",
		tap: "love",
		badge: "v..v/.vv.",
		design: "Gold seams",
		motion: "Fills a branching crack in the bowl with gold",
		gear: [
			[12, 5, ".k.....k/kykkkkkwk/kwywwwwwk/.kwywwyk/.kwwyywk/..kywwk/...kkk"],
			[4, 10, ".kk/kaak/.kaak/kakak/kakaak/kaakk/.kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i <= f / 5; i++) put(13 + Math.floor(i / 2), 11 - i, "yy");
			if (f > 14) put(15, 6, "...y/..y/.y/y");
		},
	}),
	character({
		name: "Tani",
		trait: "Tanabata wishes",
		personality: "Reflective",
		signature: "Tani’s letter sway",
		colors: "34b9be 246278 89fff2",
		face: 8,
		actions: "sit look proud",
		tap: "love",
		badge: "vvvv/v..v",
		design: "Teal bamboo crest with ribbon details",
		motion: "Sways beneath a drifting letter",
		gear: [
			[11, 4, ".k.k..k/kgkgkkgkk/kgygggyygk/.kgtygkgk/kgkgyykgk/.kkgtkgk/..kgtkk/...kk"],
			[5, 10, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.18)), -beat);
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.34 + i)),
					1 + i * 3 + beat,
					i === 0 ? "www/wrw" : "w/w",
				);
		},
	}),
	character({
		name: "Tala",
		trait: "Parol star lantern",
		personality: "Steady",
		signature: "Tala’s light glow",
		colors: "ffc745 8b693a 89fff2",
		face: 2,
		actions: "look inspect shake",
		tap: "shy",
		badge: ".vv./v..v",
		design: "Parol streamers",
		motion: "Lights four light shapes in sequence",
		gear: [
			[12, 3, "....k/...kyk/.kkkwkkk/kyywwyyyk/.kywwykk/..kykyk/.kyk.kyk/krk...krk/.k.....k"],
			[5, 9, ".kkk/kyyyk/kaaak/kayak/kakak/.kkak/...k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? ".h/yhy/.h" : t < 23 ? "h..h/.h" : "h");
			}
		},
	}),
	character({
		name: "Furo",
		trait: "Furoshiki wrapping",
		personality: "Alert",
		signature: "Furo’s ribbon close",
		colors: "9974da 573f86 ffdca1",
		face: 12,
		actions: "look nod wave",
		tap: "shy",
		badge: "vv../..vv",
		design: "Violet bag crest with bow details",
		motion: "Closes in from both sides with ribbon marks",
		gear: [
			[12, 4, "...kk/..kyyk/..kttk/.kaaaak/kahaaadk/kaaaaadk/.kddddk/..kkkk"],
			[4, 11, ".kk/kppkk/kpyppk/kppkk/.kkpk/...k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), -Math.floor(pulse / 2));
			put(3 + pulse, 3 + beat, "rr/.r/rr", true);
			for (let i = 0; i < pulse; i++) put(4 + i * 2, 8 + beat, "rr/rr/rr", true);
		},
	}),
	character({
		name: "Orig",
		trait: "Kirigami paper cuts",
		personality: "Regal",
		signature: "Orig’s star open",
		colors: "ef5050 832d40 89fff2",
		face: 1,
		actions: "proud wave inspect",
		tap: "wave",
		badge: "v.v./.v.v",
		design: "Red fold crest with blade details",
		motion: "Fans out paired star shapes",
		gear: [
			[11, 8, "...kk..kk/..kaakkaak/.kaaaaaaak/..kkkkkkk"],
			[3, 7, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? ".h/yhy/.h" : "h/h",
					true,
				);
		},
	}),
	character({
		name: "Batik",
		trait: "Wax resist dye",
		personality: "Cautious",
		signature: "Wax resist dye drip",
		colors: "7263d2 433682 89fff2",
		face: 7,
		actions: "inspect type love",
		tap: "shy",
		badge: "vvv./.vvv",
		design: "Indigo weave crest with leaf details",
		motion: "Ducks beneath a shower of wax shapes",
		gear: [
			[10, 5, ".kkkkkkkkk/kayayayayak/kyayayayayk/kayayayayak/kyayayayayk/kayayayayak/.kkkkkkkkk"],
			[4, 12, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 5) % 13, "y/wy");
		},
	}),
	character({
		name: "Tessi",
		trait: "Friendship bracelets",
		personality: "Sociable",
		signature: "Tessi’s heart weave",
		colors: "e65176 7e2d53 fff27c",
		face: 8,
		actions: "love dance catch",
		tap: "love",
		badge: ".v../vvv.",
		design: "Rose braid crest with bead details",
		motion: "Sends a wave of heart shapes across the crest",
		gear: [
			[12, 7, ".kk..kk/kaykkayk/kyaaykk/.kayayk/..kkkk"],
			[5, 13, "..k/.kyk/kayak/.kyk/.kak/..k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.32)), beat);
			for (let i = 0; i < 8; i++)
				put(
					4 + 3 * i,
					6 + Math.round(4 * Math.sin(f * 0.27 + i * 0.8)),
					i % 3 ? "p/p" : "p.p/ppp/.p",
				);
		},
	}),
	character({
		name: "Shibi",
		trait: "Shibori dyeing",
		personality: "Persistent",
		signature: "Shibori dyeing split",
		colors: "428de2 2b4c8a fff27c",
		face: 11,
		actions: "walk proud hop",
		tap: "excited",
		badge: ".v.v/v.v.",
		design: "Indigo folds",
		motion: "Breaks a dot into two halves",
		gear: [
			[12, 5, ".kkkkkkk/kuuuwwuuk/kuuwuuuwk/kuwuuuwuk/kwuuuwuuk/kuuuwuuuk/.kkkkkkk"],
			[6, 13, ".k/kyk/.kyk/kyk/.kyk/kyk/.k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(12 - pulse * 2, 8 - beat, "rr/rk", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "rr", true);
		},
	}),
	character({
		name: "Kolam",
		trait: "Kolam rice patterns",
		personality: "Cheerful",
		signature: "Kolam’s rice spiral",
		colors: "f3cd95 856d63 fff27c",
		face: 4,
		actions: "dance wave nod",
		tap: "dance",
		badge: ".vv./.vv.",
		design: "Rice flour lattice",
		motion: "Traces a spiral with a grain of rice at its tip",
		gear: [
			[12, 5, "..k.k.k/.kwkwkwk/kwkwkwkwk/.kwkwkwk/kwkwkwkwk/.kwkwkwk/..k.k.k"],
			[4, 11, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.12)), beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.26 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "w" : "w.w/.w",
				);
			}
		},
	}),
	character({
		name: "Dala",
		trait: "Painted wooden horse",
		personality: "Intrepid",
		signature: "Dala’s flower hop",
		colors: "ef5050 832d40 fff27c",
		face: 2,
		actions: "shake hop look",
		tap: "excited",
		badge: "v.v./vvvv",
		design: "Red horse crest with fringe details",
		motion: "Bounces alongside a hopping flower",
		gear: [
			[
				11,
				3,
				"...k.k/..kakakk/..kaaaaak/..kakaaaak/.kkaakkaak/kaaaaaakk/kaayaaak/kaakkaak/.kk..kk",
			],
			[5, 9, ".kkk/kyyyk/kaaak/kayak/kakak/.kkak/...k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), beat);
			put(3 + Math.floor(f * 0.6), 11 - Math.round(10 * Math.abs(Math.sin(f * 0.16))), ".p/pyp/.p");
			put(3 + (f % 6), 13 - beat, "p..p", true);
		},
	}),
	character({
		name: "Pinny",
		trait: "Piñata celebration",
		personality: "Fleet",
		signature: "Pinny’s candy spill",
		colors: "a4d744 5d723a 89fff2",
		face: 0,
		actions: "walk hop inspect",
		tap: "excited",
		badge: "v..v/vvvv",
		design: "Paper star",
		motion: "Sends candy shapes over two splashing arcs",
		gear: [
			[12, 3, "....k/.k.krk.k/kykkrkkyk/.kyppryk/.kggwggk/.kyppyk/..kukuk/.kuk.kuk/..k...k"],
			[5, 6, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), -beat);
			for (let i = 0; i < 3; i++) {
				const t = (f + 5 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "y.y/.p/y.y" : "y",
					true,
				);
			}
		},
	}),
	character({
		name: "Matri",
		trait: "Nesting dolls",
		personality: "Brave",
		signature: "Nested reveal",
		colors: "fb7460 893f48 f8faff",
		face: 7,
		actions: "proud shake love",
		tap: "excited",
		badge: "vv.v/v.vv",
		design: "Coral doll crest with flower details",
		motion: "Lifts the upper half of the doll to reveal a smaller painted figure",
		gear: [
			[11, 6, "....kkk/...kaaak/..kapppak/..kawwwak/.kaaayaak/..kkkkkk"],
			[5, 11, "..k/.kpk/kpypk/.kpk/.kgk/..k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ pulse, put, part }) {
			part(0, -Math.min(2, pulse));
			put(13, 11 - pulse, ".rr/.ww/rppr/rrrr");
		},
	}),
	character({
		name: "Bello",
		trait: "Wind chime ritual",
		personality: "Thorough",
		signature: "Bello’s note trill",
		colors: "81d6ec 4b718f f8faff",
		face: 12,
		actions: "debug nod wave",
		tap: "wink",
		badge: "vv../vvv.",
		design: "Ice bell crest with thread details",
		motion: "Sends up a sequence of note shapes",
		gear: [
			[12, 7, "....kk/...kaak/..kaaaak/.kahaaak/..kkkkk"],
			[6, 12, ".k/kyk/.kyk/kyk/.kyk/kyk/.k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++) put(5 + 7 * i + beat, 10 - ((f + i * 8) % 11), ".yy/.y/yy");
		},
	}),
	character({
		name: "May",
		trait: "Maypole weaving",
		personality: "Generous",
		signature: "Ribbon braid",
		colors: "67bf52 3e6541 fff27c",
		face: 5,
		actions: "wave catch stretch",
		tap: "wave",
		badge: ".vvv/..vv",
		design: "Grass pole crest with ribbon details",
		motion: "Twists two colored ribbons around a central pole",
		gear: [
			[12, 3, "....kk/...kyyk/...kttk/...kttk/...kttk/...kttk/...kttk/..kttttk/...kkkk"],
			[5, 11, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			for (let i = 0; i < 10; i++) {
				const x = Math.round(5 * Math.sin(i * 0.7 + f * 0.2));
				put(15 + x, 3 + i, "pp");
				put(15 - x, 3 + i, "uu");
			}
		},
	}),
	character({
		name: "Bibi",
		trait: "Rice terrace planting",
		personality: "Investigative",
		signature: "Bibi’s seed plant",
		colors: "91a85b 535a45 f8faff",
		face: 14,
		actions: "inspect look walk",
		tap: "wink",
		badge: "vvv./v.v.",
		design: "Olive stalk crest with wave details",
		motion: "Stacks seed shapes in two rows",
		gear: [
			[
				10,
				4,
				".kk..kk..kk/kggkkggkkggk/.kggkggkggk/..kggggggk/...kwwwwk/....kwwk/....kwwk/.....kk",
			],
			[5, 10, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, "y.y/.t");
		},
	}),
	character({
		name: "Ceri",
		trait: "Tea ceremony",
		personality: "Imaginative",
		signature: "Tea service",
		colors: "36b68c 25615e ffdca1",
		face: 9,
		actions: "nap stretch proud",
		tap: "shy",
		badge: ".v.v/.vvv",
		design: "Jade cup crest with leaf details",
		motion: "Pours a fine stream into a waiting cup",
		gear: [
			[11, 5, ".kkkkkk/kaaaaaakk/kwwwwwwbbk/kaaaaaakbk/kaaaaaabbk/.kddddkkk/..kkkk"],
			[4, 5, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(pulse, 0);
			put(22, 11, "wwwwwww/.ggggg");
			for (let i = 0; i <= pulse * 2; i++) put(18 + i, 6 + Math.floor((i * i) / 12), "g");
			put(23, 9 - (f % 6), "w/.w");
		},
	}),
];
