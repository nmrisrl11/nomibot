import { character } from "../shared/character.js";
export const productivity = [
	character({
		name: "Notey",
		trait: "Notion",
		personality: "Resourceful",
		signature: "Notion build",
		colors: "545976 343153 ffdca1",
		face: 7,
		actions: "type debug love",
		tap: "wink",
		badge: "p..p/oppo",
		design: "Letter block",
		motion: "Stacks page shapes in two rows",
		gear: [
			[11, 4, "..kkkkkkk/.ksssssssk/kswsswwsk/kswswswsk/kswwsswsk/kswwwswsk/ksssssssk/.kkkkkkk"],
			[5, 8, ".kkk/ktwwk/ktwbk/ktwbk/ktwwk/.kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, "ww/wb/ww");
		},
	}),
	character({
		name: "Obby",
		trait: "Obsidian notes",
		personality: "Thoughtful",
		signature: "Obsidian notes shine",
		colors: "9560cf 553581 89fff2",
		face: 10,
		actions: "love wave catch",
		tap: "love",
		badge: ".pp./pppo",
		design: "Faceted note",
		motion: "Lights four link shapes in sequence",
		gear: [
			[12, 4, "....k/...kvk/..kuvvk/.kuuvvvk/kvuuvvvvk/.kuvvvvk/..kvvkk/...kk"],
			[5, 12, "..k/.kyk/kyhyk/.kyk/.kdk/..k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "mm/mm" : t < 23 ? "m..m/.m" : "m");
			}
		},
	}),
	character({
		name: "Trello",
		trait: "Trello",
		personality: "Mindful",
		signature: "Card transfer",
		colors: "537be8 33438d 89fff2",
		face: 8,
		actions: "inspect type dance",
		tap: "shy",
		badge: "popo/opop",
		design: "Blue columns crest with tile details",
		motion: "Picks up a card and deposits it in the next column",
		gear: [
			[
				10,
				5,
				".kkkk..kkkk/kaabbkkaabbk/kaabbkkaabbk/kaakk.kaabbk/kaak..kaakk/kaak..kaak/.kk....kk",
			],
			[5, 7, ".kk/kwwk/kwak/.kaak/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, 0);
			const x = 9 + Math.min(10, Math.floor(f * 0.4));
			put(x, 9 - pulse, "wwww/wuuw/wwww");
			put(x + 2, 10 - pulse, "s/ss");
		},
	}),
	character({
		name: "Asa",
		trait: "Asana",
		personality: "Witty",
		signature: "Asana spin",
		colors: "fb7460 893f48 ffdca1",
		face: 15,
		actions: "dance hop type",
		tap: "dance",
		badge: "ppp./..pp",
		design: "Coral trio crest with bead details",
		motion: "Traces a spiral with a dot at its tip",
		gear: [
			[11, 6, "....kkk/...kaaak/..kkaaakk/.kaakkkaak/.kaak.kaak/..kk...kk"],
			[5, 7, "..k/.kyk/kayak/.kyk/.kak/..k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.17)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.27 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "r" : "rr/rk",
				);
			}
		},
	}),
	character({
		name: "Todo",
		trait: "Todoist",
		personality: "Spirited",
		signature: "Task complete",
		colors: "ef5050 832d40 89fff2",
		face: 6,
		actions: "proud shake sit",
		tap: "excited",
		badge: "p..p/.pp.",
		design: "Red checks crest with stripe details",
		motion: "Draws a growing check and strikes out the task",
		gear: [
			[11, 5, "....k..k/..kkwkkwk/.kwwkkwkk/.kkwkkkwwk/kaaaaawaak/.kkkkwkkk/.....k"],
			[5, 7, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			for (let i = 0; i < Math.min(9, Math.floor(f / 2)); i++)
				put(7 + i, 10 - Math.abs(3 - i), "gg/gg");
			put(17, 8, "w".repeat(1 + Math.floor(f * 0.28)));
		},
	}),
	character({
		name: "Miro",
		trait: "Miro",
		personality: "Commanding",
		signature: "Miro fan",
		colors: "ffc745 8b693a ffdca1",
		face: 9,
		actions: "proud wave catch",
		tap: "wave",
		badge: "pppp/p..p",
		design: "Gold bars crest with fold details",
		motion: "Fans out paired card shapes",
		gear: [
			[
				10,
				4,
				".........kk/.......kkaak/.....kkakaak/...kkakakaak/.kkakakakaak/kakakakakaak/kaaaaaaaaaak/.kkkkkkkkkk",
			],
			[5, 9, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(
					11 - i * 3 - Math.floor(pulse / 2),
					2 + i * 3 + beat,
					i === 1 ? "ww/wy/ww" : "w/w",
					true,
				);
		},
	}),
	character({
		name: "Figma",
		trait: "Figma editor",
		personality: "Audacious",
		signature: "Bezier handles",
		colors: "b24d8b 642b5e f8faff",
		face: 8,
		actions: "shake hop catch",
		tap: "excited",
		badge: ".pp./p..p",
		design: "Plum cells crest with button details",
		motion: "Drags a control handle to bend a line into a curve",
		gear: [
			[11, 4, "...kkkk/..krrggk/.krrrgggk/..kyyuuk/.kyyyuuuk/..kvvkkk/.kvvvk/..kkk"],
			[5, 7, "..k/.kak/kayak/.kak/.kbk/..k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ pulse, put, part }) {
			part(0, 0);
			for (let i = 0; i < 20; i++)
				put(6 + i, 10 - Math.round(pulse * 1.6 * Math.sin(i * 0.166)), "m");
			put(14, 9 - 2 * pulse, "pp/pp");
			put(5, 9, "ww/ww", true);
		},
	}),
	character({
		name: "Canva",
		trait: "Canva",
		personality: "Unhurried",
		signature: "Canva sweep",
		colors: "34b9be 246278 f8faff",
		face: 11,
		actions: "look inspect hop",
		tap: "shy",
		badge: "pp../..pp",
		design: "Teal stroke crest with ribbon details",
		motion: "Sweeps a brushstroke along the rim",
		gear: [
			[11, 4, ".....kkk/...kkmmmk/..kmmkkkmk/.kmkkkmmk/kmkmmmkkmk/.kmkkkkmk/..kmmmmk/...kkkk"],
			[5, 7, ".kk/kaak/.kaak/kaak/kak/kaak/.kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.21)), Math.round(Math.sin(f * 0.38)));
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, "mr/yp");
			put(12 + x, 11, "mm.m..m");
		},
	}),
	character({
		name: "Sheets",
		trait: "Google Sheets",
		personality: "Perceptive",
		signature: "Google Sheets build",
		colors: "36b68c 25615e fff27c",
		face: 4,
		actions: "look nod stretch",
		tap: "shy",
		badge: "p.p./.p.p",
		design: "Jade table crest with tile details",
		motion: "Stacks cell shapes in two rows",
		gear: [
			[
				10,
				5,
				".kkkkkkkkkk/kaaaaaaaaaak/kawwaaawwwak/kaaaaaaaaaak/kawwaaawwwak/kaaaaaaaaaak/.kkkkkkkkkk",
			],
			[5, 11, ".kk/kwwk/kwak/.kaak/..kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(5 + (i % 4) * 6, 10 - Math.floor(i / 4) * 5, "mm/um");
		},
	}),
	character({
		name: "Docs",
		trait: "Google Docs",
		personality: "Exploratory",
		signature: "Google Docs trail",
		colors: "537be8 33438d c3ff92",
		face: 11,
		actions: "hop walk coffee",
		tap: "wave",
		badge: "ppp./.ppp",
		design: "Blue page crest with fold details",
		motion: "Leaves a winding line trail",
		gear: [
			[
				11,
				4,
				".kkkkkkk/kwwwwwwak/kwbbbbwaak/kwwwwwwwwk/kwbbbbbbwk/kwwwwwwwwk/kwbbbbwwwk/.kkkkkkkk",
			],
			[5, 7, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.25)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++)
				put(
					2 + ((f + 6 * i) % 25),
					3 + Math.round(2 * Math.sin(f * 0.25 + i)) + 2 * i,
					i === 0 ? "mmm" : "mm",
				);
		},
	}),
	character({
		name: "Slides",
		trait: "Google Slides",
		personality: "Acrobatic",
		signature: "Google Slides flip",
		colors: "ffc745 8b693a ffdca1",
		face: 2,
		actions: "hop stretch shake",
		tap: "dance",
		badge: ".p../ppp.",
		design: "Gold frame crest with tile details",
		motion: "Tosses a page over the crest",
		gear: [
			[
				10,
				4,
				".kkkkkkkkkk/kbbbbbbbbbbk/kbaaaaaaaabk/kbawwwwwwabk/kbawwwwwwabk/kbaaaaaaaabk/kbbbbbbbbbbk/.kkkkkkkkkk",
			],
			[5, 11, ".kk/kwwk/kwak/.kaak/..kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), "ww/wb/ww");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "ww");
		},
	}),
	character({
		name: "Airy",
		trait: "Airtable",
		personality: "Tireless",
		signature: "Airtable split",
		colors: "fe893c 8b4a36 fff27c",
		face: 15,
		actions: "walk proud type",
		tap: "excited",
		badge: ".p.p/p.p.",
		design: "Three panel cube",
		motion: "Breaks a cell into two halves",
		gear: [
			[11, 5, "....kk/..kkyykk/.kyyyyyyk/kuukkkrrrk/kuuurrrrk/.kuukrrk/..kk.kk"],
			[5, 9, ".kk/kwwk/kwak/.kaak/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, beat);
			put(12 - pulse * 2, 8 - beat, "mm/um", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "mm", true);
		},
	}),
	character({
		name: "Lina",
		trait: "Linear",
		personality: "Analytical",
		signature: "Linear scan",
		colors: "7263d2 433682 c3ff92",
		face: 0,
		actions: "debug nod wink",
		tap: "wink",
		badge: ".pp./.pp.",
		design: "Striped disk",
		motion: "Sweeps a beam across a line",
		gear: [
			[12, 4, "....kkk/..kkuuuk/.kussuuuk/kususuuuk/kssusuuuk/.kssusuk/..kssuk/...kkk"],
			[5, 6, ".kkk/kyayk/kadak/kyayk/kadak/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.2)), Math.floor(pulse / 2));
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "m/m/m/m/m/m/m/m");
			put(x - 2, 5 + beat, "mmm");
		},
	}),
	character({
		name: "Jiri",
		trait: "Jira",
		personality: "Supportive",
		signature: "Jira rise",
		colors: "537be8 33438d c3ff92",
		face: 6,
		actions: "wave catch love",
		tap: "wave",
		badge: "p.p./pppp",
		design: "Ticket stack",
		motion: "Raises three card shapes in staggered columns",
		gear: [
			[12, 4, "...kkkk/..kuuuuk/..kuuuuk/.kuuuuuk/kukuuuk/.k.kuuk/...kuk/....k"],
			[5, 13, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 7) % 12), i === 1 ? "ww/wy/ww" : "w/w");
		},
	}),
	character({
		name: "Ever",
		trait: "Evernote",
		personality: "Studious",
		signature: "Evernote stash",
		colors: "67bf52 3e6541 ffdca1",
		face: 14,
		actions: "inspect look type",
		tap: "wink",
		badge: "p..p/pppp",
		design: "Elephant ear",
		motion: "Pulls two page shapes together",
		gear: [
			[12, 4, "...kkkkk/..kgggggk/.kgwwgggk/kgggggkgk/kgggggkgk/kgkgggkgk/kggkkggk/.kk..kk"],
			[4, 9, "...k/..kgk/.kgggk/kggygk/kgyggk/.kggk/..ktk/...k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(2 + 2 * pulse, 6 + beat, "ww/wb/ww", true);
			if (pulse > 2) put(12, 3 + (f % 3), "w.w.w.w");
		},
	}),
	character({
		name: "Wordy",
		trait: "Microsoft Word",
		personality: "Easygoing",
		signature: "Typing cursor",
		colors: "525ba8 33326d c3ff92",
		face: 15,
		actions: "sit look type",
		tap: "love",
		badge: "pp.p/p.pp",
		design: "Blue text page",
		motion: "Types across a page and wraps to the next line",
		gear: [
			[12, 5, ".kkkkkkk/kwwwuuuuk/kuwuwuwuk/kuwuwuwuk/kuuuwuuuk/kwwwwwwwk/.kkkkkkk"],
			[5, 8, ".kkk/ktwwk/ktwbk/ktwbk/ktwwk/.kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			for (let i = 0; i <= f; i++) put(9 + (i % 14), 5 + Math.floor(i / 14) * 3, i % 5 ? "w" : "u");
			put(10 + (f % 14), 4 + Math.floor(f / 14) * 3, "b/b/b");
		},
	}),
	character({
		name: "Exel",
		trait: "Excel",
		personality: "Mellow",
		signature: "Fill handle",
		colors: "67bf52 3e6541 c3ff92",
		face: 10,
		actions: "nap stretch hop",
		tap: "shy",
		badge: "pp../ppp.",
		design: "Formula grid",
		motion: "Drags a green selection frame down the spreadsheet",
		gear: [
			[11, 5, ".kkkkkkkk/kggggwwwwk/kgwgwggggk/kggwgwgggk/kgwgwggggk/kggggwwwwk/.kkkkkkkk"],
			[5, 8, ".k/kwk/kwwk/kwawk/klaak/.kaak/..kk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			const h = Math.floor(f / 6);
			put(12, 5, "gggggg");
			for (let i = 0; i <= h; i++) put(12, 6 + i, "g....g");
			put(12, 7 + h, "ggggggg/.....gg");
		},
	}),
	character({
		name: "Point",
		trait: "PowerPoint",
		personality: "Lively",
		signature: "PowerPoint spin",
		colors: "ef5050 832d40 ffdca1",
		face: 0,
		actions: "dance wave wink",
		tap: "dance",
		badge: ".ppp/..pp",
		design: "Red pie crest with tile details",
		motion: "Traces a spiral with a pie at its tip",
		gear: [
			[10, 5, "...kk.kk/..kyykrrk/.kyyykrrrk/kyyyykrrrrk/kaaaaaaaak/.kaaaaaak/..kkkkkk"],
			[5, 12, ".kk/kwwk/kwak/.kaak/..kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.16)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.2 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "o" : "oo/oy",
				);
			}
		},
	}),
	character({
		name: "Cal",
		trait: "Calendar scheduling",
		personality: "Energetic",
		signature: "Cal’s day flip",
		colors: "537be8 33438d ffdca1",
		face: 14,
		actions: "walk hop inspect",
		tap: "excited",
		badge: "ppp./p.p.",
		design: "Blue calendar crest with pin details",
		motion: "Tosses a day over the crest",
		gear: [
			[11, 4, "..k....k/.kykkkkyk/kaaaaaaaak/.kwwwwwwk/.kwrwrwwk/.kwwwwrwk/.kaaaaaak/..kkkkkk"],
			[4, 11, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), "rr/ww");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "rr");
		},
	}),
	character({
		name: "Clock",
		trait: "Time tracking",
		personality: "Friendly",
		signature: "Minute sweep",
		colors: "ffa626 8b592a ffdca1",
		face: 14,
		actions: "love dance type",
		tap: "love",
		badge: ".p.p/.ppp",
		design: "Amber dial crest with clock details",
		motion: "A long minute hand races ahead of a short hour hand",
		gear: [
			[11, 6, "...kkkk/..kaaaak/.kabbbbak/kabbbybbak/kabbkkkkk/.kkk"],
			[4, 13, "..kk/.kaak/kaywak/kaaayk/.kaak/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			for (let i = 1; i <= 6; i++) {
				put(15 + Math.round(i * Math.sin(f * 0.16)), 7 - Math.round(i * Math.cos(f * 0.16)), "yy");
				if (i < 5)
					put(
						15 + Math.round(i * Math.sin(f * 0.022)),
						7 - Math.round(i * Math.cos(f * 0.022)),
						"ww/ww",
					);
			}
		},
	}),
];
