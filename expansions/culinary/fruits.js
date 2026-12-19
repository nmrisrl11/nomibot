import { character } from "../shared/character.js";
export const fruits = [
	character({
		name: "Mang",
		trait: "Mango",
		personality: "Cheerful",
		signature: "Mango splash",
		colors: "ffc745 8b693a ffdca1",
		face: 13,
		actions: "dance wave coffee",
		tap: "dance",
		badge: "v..v/ovvo",
		design: "Gold oval crest with leaf details",
		motion: "Sends juice shapes over two splashing arcs",
		gear: [
			[
				10,
				4,
				"...kkkkkk/..kaaaaaak/.kahaaaaaak/kahaaaaaaadk/kaaaaaaaaadk/.kaaaaaaddk/..kdddddkk/...kkkkk",
			],
			[4, 6, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const t = (f + 6 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "o/yy" : "o",
					true,
				);
			}
		},
	}),
	character({
		name: "Lichi",
		trait: "Lychee",
		personality: "Persistent",
		signature: "Pearl peel",
		colors: "fb7460 893f48 f8faff",
		face: 7,
		actions: "walk proud dance",
		tap: "excited",
		badge: ".vv./vvvo",
		design: "Lychee pearls",
		motion: "Parts the red skin to reveal a white lychee",
		gear: [
			[11, 5, "...kkk/..kgggkk/.kprrkrrk/krprprprpk/kppprwwppk/.krrwwwrk/..kkkkkk"],
			[5, 12, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(13, 5, ".www/wwwww/wwwww/.www");
			put(12 - pulse, 4, ".pr/rr/pp/rr/.rp", true);
		},
	}),
	character({
		name: "Kiwee",
		trait: "Kiwifruit",
		personality: "Mischievous",
		signature: "Kiwifruit spin",
		colors: "67bf52 3e6541 89fff2",
		face: 9,
		actions: "dance hop proud",
		tap: "dance",
		badge: "vovo/ovov",
		design: "Grass slice crest with seed details",
		motion: "Traces a spiral with a seed at its tip",
		gear: [
			[11, 4, "...kkkk/..kggggk/.kgwawagk/kgwayaaagk/kgawyywagk/.kgawawgk/..kggggk/...kkkk"],
			[5, 11, "...k/.kkyk/.k.k/kyk/.k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), -beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.22 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "y" : "y.y/.t",
				);
			}
		},
	}),
	character({
		name: "Duri",
		trait: "Durian",
		personality: "Intrepid",
		signature: "Durian burst",
		colors: "91a85b 535a45 f8faff",
		face: 8,
		actions: "shake hop dance",
		tap: "excited",
		badge: "vvv./..vv",
		design: "Olive spike crest with shell details",
		motion: "Bursts into a rotating ring of haze shapes",
		gear: [
			[10, 4, "...k.k.k/..kakakak/.kayayayak/kyaayayaayk/kaaayyyaaak/.kaayaayak/..kakaakk/...k.kk"],
			[3, 8, "...kkk/..kaaak/.kayak/kaydak/kaddk/.kddk/..kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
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
					".bb/b..",
				);
			}
		},
	}),
	character({
		name: "Pomelo",
		trait: "Pomelo",
		personality: "Regal",
		signature: "Pomelo open",
		colors: "a4d744 5d723a fff27c",
		face: 10,
		actions: "proud wave catch",
		tap: "wave",
		badge: "v..v/.vv.",
		design: "Thick green rind",
		motion: "Fans out paired wedge shapes",
		gear: [
			[11, 4, "...kkkk/..kggggk/.kgwwwwgk/kgwpwppwgk/kgwppwpwgk/.kgwwwwgk/..kggggk/...kkkk"],
			[5, 12, "..kk/.kyyk/kyyk/kyk/kyyk/.kyyk/..kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++)
				put(11 - i * 3 - Math.floor(pulse / 2), 2 + i * 3 + beat, i === 1 ? ".l/yyy" : "y/y", true);
		},
	}),
	character({
		name: "Guava",
		trait: "Guava",
		personality: "Lightfooted",
		signature: "Guava scatter",
		colors: "ff8cae 8b4b70 fff27c",
		face: 14,
		actions: "hop stretch walk",
		tap: "dance",
		badge: "vvvv/v..v",
		design: "Pink seed core",
		motion: "Sends seed shapes over two splashing arcs",
		gear: [
			[11, 4, "...kkkk/..kggggk/.kgprppgk/kgppyyppgk/kgpyyyppgk/.kgppppgk/..kggggk/...kkkk"],
			[4, 8, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 3; i++) {
				const t = (f + 4 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "y.y/.t" : "y",
					true,
				);
			}
		},
	}),
	character({
		name: "Nana",
		trait: "Banana",
		personality: "Fleet",
		signature: "Three way peel",
		colors: "ffc745 8b693a ffdca1",
		face: 6,
		actions: "walk hop sit",
		tap: "excited",
		badge: ".vv./v..v",
		design: "Banana peel",
		motion: "Folds the skin down as the pale fruit rises",
		gear: [
			[11, 5, "........k/.k.....ktk/kyk....kyk/kyykkkkyyk/.kyyyyyyk/..kooook/...kkkk"],
			[4, 8, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(14, 7 - pulse, ".ww/ww/ww/ww/ww");
			put(11 - pulse, 6 + pulse, "yy/.yyy/..yy", true);
		},
	}),
	character({
		name: "Coco",
		trait: "Coconut",
		personality: "Steady",
		signature: "Coconut pour",
		colors: "a76c47 5e3b3b c3ff92",
		face: 8,
		actions: "look inspect dance",
		tap: "shy",
		badge: "vv../..vv",
		design: "Split coconut",
		motion: "Ducks beneath a shower of milk shapes",
		gear: [
			[11, 5, "...kkkk/..kwwwwk/.kwttttwk/ktwwwwwwtk/.kttttttk/..kttttk/...kkkk"],
			[4, 13, ".kkkk/kggggk/kgkgk/.ktk/.ktk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 7) % 13, "w/ww");
		},
	}),
	character({
		name: "Mel",
		trait: "Watermelon",
		personality: "Investigative",
		signature: "Watermelon spit",
		colors: "ef5050 832d40 89fff2",
		face: 4,
		actions: "inspect look stretch",
		tap: "wink",
		badge: "v.v./.v.v",
		design: "Red wedge crest with seed details",
		motion: "Follows a seed from side to side",
		gear: [
			[10, 4, ".....k/....krk/...krkrk/..krwrrrk/.krrkrwrrk/kwwwwwwwwwk/kgggggggggk/.kkkkkkkkk"],
			[5, 13, "...k/.kkyk/.k.k/kyk/.k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.24)), -beat);
			put(15 + Math.round(11 * Math.sin(f * 0.21)), 7 + beat, "y.y/.t");
			put(10, 10, "y".repeat(1 + pulse * 2));
		},
	}),
	character({
		name: "Peach",
		trait: "Peach",
		personality: "Reflective",
		signature: "Peach sway",
		colors: "ff8cae 8b4b70 89fff2",
		face: 1,
		actions: "sit look inspect",
		tap: "love",
		badge: "vvv./.vvv",
		design: "Peach seam",
		motion: "Sways beneath a drifting petal",
		gear: [
			[11, 3, ".....kk/...kkggk/..kppgppk/.kplpppppk/kpllppprpk/.kpppprpk/..kppprk/...kppk/....kk"],
			[4, 6, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.21)), -beat);
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.26 + i)),
					1 + i * 3 + beat,
					i === 0 ? "pp/.w" : "p/p",
				);
		},
	}),
	character({
		name: "Pina",
		trait: "Pineapple",
		personality: "Brave",
		signature: "Crown twist",
		colors: "ffa626 8b592a ffdca1",
		face: 12,
		actions: "proud shake coffee",
		tap: "excited",
		badge: ".v../vvv.",
		design: "Amber diamond crest with crown details",
		motion: "Tilts a spiked crown as the diamond scales catch the light",
		gear: [
			[11, 3, ".....k/....kak/...kayak/..kaawyak/.kaaaayyak/..kaddyak/...kadak/....kak/.....k"],
			[5, 12, ".k.k/kykyk/kyyyk/kywyk/ktaak/.kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(beat, 0);
			put(11 + Math.round(2 * Math.sin(f * 0.24)), 2, "g..g..g/.g.g.g/..ggg");
			put(13 + (f % 6), 7 + beat, ".w/ywy/.w");
		},
	}),
	character({
		name: "Grape",
		trait: "Grapes",
		personality: "Generous",
		signature: "Grapes gather",
		colors: "b24d8b 642b5e fff27c",
		face: 11,
		actions: "wave catch hop",
		tap: "wave",
		badge: ".v.v/v.v.",
		design: "Grape bunch",
		motion: "Pulls two grape shapes together",
		gear: [
			[12, 4, "...kk/..ktgkk/.kvvvvvk/kvvvuvvvk/.kuvvvvk/..kvvvk/...kvk/....k"],
			[5, 10, ".kk/kggk/.kggk/.kgk/kggk/.kgk/..k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, beat);
			put(2 + 2 * pulse, 6 + beat, ".v/vv", true);
			if (pulse > 2) put(12, 3 + (f % 3), "v.v.v.v");
		},
	}),
	character({
		name: "Lem",
		trait: "Lemon",
		personality: "Outgoing",
		signature: "Lemon spray",
		colors: "ffc745 8b693a 89fff2",
		face: 4,
		actions: "hop walk nod",
		tap: "wave",
		badge: ".vv./.vv.",
		design: "Lemon tips",
		motion: "Sends juice shapes over two splashing arcs",
		gear: [
			[11, 5, ".......k/...kkkkgk/..kyyyyyk/.kywwyyyyk/kyyyyyyyyyk/.kyyyyyykk/..kkkkkk"],
			[5, 13, "..kk/.kyyk/kyyk/kyk/kyyk/.kyyk/..kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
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
					i === 1 ? "o/yy" : "o",
					true,
				);
			}
		},
	}),
	character({
		name: "Avie",
		trait: "Avocado",
		personality: "Sociable",
		signature: "Pit escape",
		colors: "36b68c 25615e f8faff",
		face: 1,
		actions: "love dance inspect",
		tap: "love",
		badge: "v.v./vvvv",
		design: "Avocado pit",
		motion: "Pops the pit from its green cradle and rolls it away",
		gear: [
			[11, 3, "....kk/...kggk/..kglggk/.kglllygk/kgltttlygk/kgltttlygk/.kglttlgk/..kggggk/...kkkk"],
			[5, 7, "...k/.kkyk/.k.k/kyk/.k", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(
				14 + Math.floor(f / 3),
				9 - Math.round(6 * Math.abs(Math.sin(f * 0.13))),
				beat ? ".tt/tlt/.tt" : ".tt/ttl/.tt",
			);
		},
	}),
	character({
		name: "Pitaya",
		trait: "Dragon fruit",
		personality: "Softhearted",
		signature: "Dragon fruit burst",
		colors: "e65176 7e2d53 89fff2",
		face: 14,
		actions: "love wave type",
		tap: "love",
		badge: "v..v/vvvv",
		design: "Dragon scales",
		motion: "Bursts into a rotating ring of star shapes",
		gear: [
			[11, 4, "...kkk/..kgpgk/.kgpppgk/kppwwwwpk/kgwkwkwgpk/kpwwkwwpk/.kgpppgk/..kkkkk"],
			[5, 12, ".k/kyk/kyyk/.kttk/kyyk/.kttk/kyyk/.kttk/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), -beat);
			for (let i = 0; i < 5; i++) {
				const a = f * 0.07 + 1.257 * i;
				put(
					14 + Math.round((3 + 2 * pulse) * Math.cos(a)),
					6 + Math.round((1 + pulse) * Math.sin(a)),
					".h/yhy/.h",
				);
			}
		},
	}),
	character({
		name: "Figgy",
		trait: "Fig",
		personality: "Cautious",
		signature: "Fig open",
		colors: "9560cf 553581 ffdca1",
		face: 6,
		actions: "inspect type sit",
		tap: "shy",
		badge: "vv.v/v.vv",
		design: "Purple pear crest with leaf details",
		motion: "Fans out paired seed shapes",
		gear: [
			[11, 3, "....kk/...ktgk/...kaak/..kaaaak/..kaaaak/.kahaaadk/kaaaaaaddk/.kaaaaddk/..kkkkkk"],
			[4, 12, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.26)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(11 - i * 3 - Math.floor(pulse / 2), 2 + i * 3 + beat, i === 1 ? "y.y/.t" : "y/y", true);
		},
	}),
	character({
		name: "Guin",
		trait: "Mangosteen",
		personality: "Imaginative",
		signature: "Mangosteen split",
		colors: "b24d8b 642b5e c3ff92",
		face: 3,
		actions: "nap stretch look",
		tap: "shy",
		badge: "vv../vvv.",
		design: "Mangosteen flesh",
		motion: "Breaks a pearl into two halves",
		gear: [
			[12, 4, "...kkk/..kgggk/.kvgvgvk/kvvvvvvvk/kvwwwwvvk/.kvwwwvk/..kvvvk/...kkk"],
			[5, 8, ".k.k/kykyk/kyyyk/kywyk/ktaak/.kkk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.floor(pulse / 2));
			put(12 - pulse * 2, 8 - beat, ".h/whw/.w", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "hh", true);
		},
	}),
	character({
		name: "Cherri",
		trait: "Cherries",
		personality: "Alert",
		signature: "Twin pendulum",
		colors: "ef5050 832d40 fff27c",
		face: 9,
		actions: "look nod proud",
		tap: "shy",
		badge: ".vvv/..vv",
		design: "Red pair crest with leaf details",
		motion: "Swings two cherries from joined stems",
		gear: [
			[
				10,
				4,
				".....kk/....kggk/...kgkkgk/..kgk..kgk/.kaak.kaaak/kahaakkaahak/.kaak..kaak/..kk....kk",
			],
			[4, 11, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i < 2; i++) {
				const x = Math.round(4 * Math.sin(f * 0.2) + i * 8) - 4;
				for (let j = 0; j < 6; j++) put(15 + Math.round((j * x) / 6), 3 + j, "g");
				put(14 + x, 9 + beat, ".r/rpr/rrr");
			}
		},
	}),
	character({
		name: "Papaya",
		trait: "Papaya",
		personality: "Thorough",
		signature: "Papaya scoop",
		colors: "fe893c 8b4a36 f8faff",
		face: 10,
		actions: "debug nod catch",
		tap: "wink",
		badge: "vvv./v.v.",
		design: "Dark seed bed",
		motion: "Pulls two seed shapes together",
		gear: [
			[11, 3, "....kk/...kook/..kyooyk/.kyokkoyk/kyokkkkoyk/kyokkkkoyk/.kyooooyk/..kyyyyk/...kkkk"],
			[5, 8, "...k/.kkyk/.k.k/kyk/.k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.round(Math.sin(f * 0.38)));
			put(2 + 2 * pulse, 6 + beat, "y.y/.t", true);
			if (pulse > 2) put(12, 3 + (f % 3), "y.y.y.y");
		},
	}),
	character({
		name: "Persi",
		trait: "Persimmon",
		personality: "Creative",
		signature: "Persimmon drop",
		colors: "fe893c 8b4a36 fff27c",
		face: 3,
		actions: "type debug look",
		tap: "wink",
		badge: ".v.v/.vvv",
		design: "Green calyx",
		motion: "Ducks beneath a shower of leaf shapes",
		gear: [
			[12, 5, "...kkkk/.kkggggk/kogggggok/koolooook/koooooook/.koooook/..kkkkk"],
			[4, 5, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 4) % 13, ".gg/gyg/gg");
		},
	}),
];
