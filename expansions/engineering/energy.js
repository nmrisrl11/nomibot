import { character } from "../shared/character.js";
export const energy = [
	character({
		name: "Sol",
		trait: "Solar array",
		personality: "Perceptive",
		signature: "Tracking array",
		colors: "537be8 33438d ffdca1",
		face: 0,
		actions: "look nod wink",
		tap: "shy",
		badge: "p..p/oppo",
		design: "Solar cells",
		motion: "Follows the sun and lights one column of cells at a time",
		gear: [
			[10, 5, "...kkkkkkkk/..kuuuuuuuuk/.kubbuubbuk/.kuuuuuuuuk/kbuubuubuk/.kkkbbkkk/....kk"],
			[5, 11, "...k/..kyk/.kyk/kyk/kyk/.kyk/..k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			const x = 4 + Math.floor(f * 0.6);
			part(beat, 0);
			put(x, 7 - pulse, ".y/ywy/.y");
			put(11 + Math.floor(f / 5), 7, "m/m/m");
		},
	}),
	character({
		name: "Rotor",
		trait: "Wind turbine",
		personality: "Witty",
		signature: "Wind sweep",
		colors: "dceaf4 797b93 f8faff",
		face: 10,
		actions: "dance hop catch",
		tap: "dance",
		badge: ".pp./pppo",
		design: "Snow prop crest with blade details",
		motion: "Three blades turn around a fixed nacelle",
		gear: [
			[10, 4, "......kkk/.....kaaak/.kk.kaakk/kaakayyak/.kaaayyaak/..kkkakkaak/...kaak.kk/....kk"],
			[3, 13, "..kkkk/.khhmmk/khmummk/.kmmmk/.kmhhhk/..kuuk/...kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			for (let i = 0; i < 3; i++) {
				const t = f * 0.2 + i * 2.094;
				for (let j = 1; j <= 6; j++)
					put(15 + Math.round(j * Math.cos(t)), 8 + Math.round(j * Math.sin(t)), "ww");
			}
		},
	}),
	character({
		name: "Hydro",
		trait: "Hydroelectric dam",
		personality: "Lively",
		signature: "Hydro’s drop splash",
		colors: "81d6ec 4b718f c3ff92",
		face: 0,
		actions: "dance wave wink",
		tap: "dance",
		badge: "popo/opop",
		design: "Spillway",
		motion: "Sends drop shapes over two splashing arcs",
		gear: [
			[11, 5, ".kkkkk/kuuuubk/kuuuuubk/kuuuuubbk/kuuuuubbuk/kuuuuubbuuk/.kkkkkkkkk"],
			[5, 10, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const t = (f + 7 * i) % 16;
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
		name: "Geo",
		trait: "Geothermal well",
		personality: "Supportive",
		signature: "Geo’s steam rise",
		colors: "ef5050 832d40 c3ff92",
		face: 1,
		actions: "wave catch shake",
		tap: "wave",
		badge: "ppp./..pp",
		design: "Thermal bore",
		motion: "Raises three steam shapes in staggered columns",
		gear: [
			[11, 5, "......kk/.....kssk/.kkkkskskk/kttttsstttk/kbbbbbsbbbk/kooooorrrok/.kkkkkkkkk"],
			[5, 10, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 7) % 12), i === 1 ? "w/.w/w" : "w/w");
		},
	}),
	character({
		name: "Tidal",
		trait: "Tidal power",
		personality: "Easygoing",
		signature: "Tidal power sway",
		colors: "34b9be 246278 f8faff",
		face: 10,
		actions: "sit look catch",
		tap: "love",
		badge: "p..p/.pp.",
		design: "Submerged rotor",
		motion: "Sways beneath a drifting wave",
		gear: [
			[12, 4, ".k..k..k/kukkmkkuk/.kmukumk/..kbbbk/..kbsbk/.kmbbbmk/kukkmkkuk/.k..k..k"],
			[3, 9, "..k/.kak/kaak/kaaak/kaadak/.kaddak/..kkkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.16)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.25 + i)),
					1 + i * 3 + beat,
					i === 0 ? ".mm/uu" : "m/m",
				);
		},
	}),
	character({
		name: "Watt",
		trait: "Electric pylon",
		personality: "Friendly",
		signature: "Line transmission",
		colors: "95aec3 555d7a 89fff2",
		face: 10,
		actions: "love dance catch",
		tap: "love",
		badge: "pppp/p..p",
		design: "Lattice pylon",
		motion: "Lights successive pylons as a spark crosses the cable",
		gear: [
			[11, 4, ".....k/...kkskk/..ksssssk/..kkskskk/.ksssssssk/..ksksksk/.ksk.k.ksk/..k.....k"],
			[5, 9, ".k/kbk/.kyk/..kbk/.kyk/..k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 22; i++) put(5 + i, 4 + Math.round(3 * Math.sin(i * 0.15)), "s");
			put(5 + (f % 22), 3 + Math.round(3 * Math.sin((f % 22) * 0.15)), ".y/yy/y");
		},
	}),
	character({
		name: "Anode",
		trait: "Battery storage",
		personality: "Resourceful",
		signature: "Charge cycle",
		colors: "a4d744 5d723a ffdca1",
		face: 3,
		actions: "type debug nod",
		tap: "wink",
		badge: ".pp./p..p",
		design: "Lime battery crest with pin details",
		motion: "Fills the battery cell by cell and flashes at full charge",
		gear: [
			[10, 5, ".kkkkkkkkk/kaaaaaaaaak/kammkmmkadk/kammkmmkadyk/kammkmmkadk/kaaaaaaaaak/.kkkkkkkkk"],
			[4, 12, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			for (let i = 0; i <= f / 8; i++) put(11 + i * 2, 6, "m/m/m/m");
			put(21 + beat, 3, ".y/yy/y");
		},
	}),
	character({
		name: "Farmer",
		trait: "Biomass fuel",
		personality: "Thoughtful",
		signature: "Biomass fuel glow",
		colors: "91a85b 535a45 fff27c",
		face: 3,
		actions: "love wave stretch",
		tap: "love",
		badge: "pp../..pp",
		design: "Biomass pellets",
		motion: "Lights four flame shapes in sequence",
		gear: [
			[11, 5, "..k.kkk.k/.kgkgggkgk/.kgggggggk/.kktggttk/kttllttttk/kttttttttk/.kkkkkkkk"],
			[5, 12, "..k/.kgk/kgggk/.kgk/kgk/.k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? ".r/oyo/.y" : t < 23 ? "r..r/.r" : "r");
			}
		},
	}),
	character({
		name: "Fission",
		trait: "Nuclear fission",
		personality: "Tireless",
		signature: "Chain reaction",
		colors: "61dabe 3a7378 89fff2",
		face: 5,
		actions: "walk proud stretch",
		tap: "excited",
		badge: "p.p./.p.p",
		design: "Mint atom crest with ring details",
		motion: "One neutron splits a nucleus and releases three more",
		gear: [
			[11, 5, "...k..k/..kukkuk/.kukuukuk/kukyhhykuk/.kukuukuk/..kukkuk/...k..k"],
			[4, 8, "..kk/.kyyk/kykkyk/kykkyk/.kyyk/..kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			const x = Math.max(0, Math.floor((f - 14) / 2));
			put(Math.min(15, 2 + f), 7, "ww");
			put(13 - x, 6, ".g/ggg/.g", true);
			if (x) for (let i = -1; i <= 1; i++) put(15 + x, 7 + i * Math.floor(x / 2), "y");
		},
	}),
	character({
		name: "Tok",
		trait: "Fusion tokamak",
		personality: "Acrobatic",
		signature: "Fusion tokamak spin",
		colors: "9974da 573f86 ffdca1",
		face: 0,
		actions: "hop stretch wink",
		tap: "dance",
		badge: "ppp./.ppp",
		design: "Violet torus crest with coil details",
		motion: "Traces a spiral with a plasma flare at its tip",
		gear: [
			[10, 5, "..kkkkkkk/.kvvvvvvvk/kvvuuuuuvvk/kvukkkkkuvk/kvvuuuuuvvk/.kvvvvvvvk/..kkkkkkk"],
			[4, 11, ".kkkk/ktytyk/kytytk/ktytyk/.kkkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.18)), -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.27 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "v" : "vp/.v",
				);
			}
		},
	}),
	character({
		name: "Waver",
		trait: "Wave generator",
		personality: "Commanding",
		signature: "Wave generator bob",
		colors: "428de2 2b4c8a ffdca1",
		face: 9,
		actions: "proud wave catch",
		tap: "wave",
		badge: ".p../ppp.",
		design: "Azure float crest with wave details",
		motion: "Bobs to the beat of paired drop marks",
		gear: [
			[10, 6, "..kkkkkkkk/.kwwwaaawwk/kwwakkkaawwk/kwaakkkaaawk/.kwwwaaawwk/..kkkkkkkk"],
			[5, 8, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), -Math.floor(pulse / 2));
			put(2 + beat, 3 + (Math.floor(f / 6) % 5), ".u/mhm/.u", true);
			put(9, 3 + beat, "u.u/u.u", true);
		},
	}),
	character({
		name: "Gas",
		trait: "Turbine generator",
		personality: "Energetic",
		signature: "Gas’s steam rush",
		colors: "7792ac 464e6f c3ff92",
		face: 9,
		actions: "walk hop proud",
		tap: "excited",
		badge: ".p.p/p.p.",
		design: "Turbine vanes",
		motion: "Dashes through streaks of steam pixels",
		gear: [
			[12, 5, "..kk..kk/.ksskkbbk/kssbsbbbk/.kksybkk/.kbbbsbsk/.kbbkkssk/..kk..kk"],
			[5, 8, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.21)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(22 - ((f * (i + 1) + 4 * i) % 22), 2 + i * 4 + beat, i ? "ww..w" : "w/.w/w");
		},
	}),
	character({
		name: "Crude",
		trait: "Oil pumpjack",
		personality: "Audacious",
		signature: "Pumpjack stroke",
		colors: "cc9150 714e40 f8faff",
		face: 7,
		actions: "shake hop love",
		tap: "excited",
		badge: ".pp./.pp.",
		design: "Bronze beam crest with joint details",
		motion: "Nods a walking beam over a rising drop of oil",
		gear: [
			[10, 5, "...kkkkkkkk/..kaaaaaaaak/...kkttkkak/...kttk.kak/.kkttk..kyk/ktttttk..k/.kkkkk"],
			[5, 9, "..kk/.kbbk/kbahk/.kbbk/..kbk/...k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, 0);
			for (let i = -6; i <= 6; i++)
				put(15 + i, 7 + Math.round(i * Math.sin(f * 0.16) * 0.6), "o/o");
			put(22, 11 - (f % 7), "s/ss");
			put(6 + beat, 9 + pulse, "tt/ss");
		},
	}),
	character({
		name: "Wynd",
		trait: "Power transformer",
		personality: "Unhurried",
		signature: "Wynd’s spark pulse",
		colors: "ffa626 8b592a c3ff92",
		face: 8,
		actions: "look inspect proud",
		tap: "shy",
		badge: "p.p./pppp",
		design: "Amber coil crest with wire details",
		motion: "Sends a wave of spark shapes across the crest",
		gear: [
			[
				10,
				5,
				"..kk....kk/.kbbkkkkbbk/ktytytytytyk/ktytytytytyk/ktytytytytyk/.kbbkkkkbbk/..kk....kk",
			],
			[5, 6, ".k/kbk/.kyk/..kbk/.kyk/..k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), Math.floor(pulse / 2));
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.24 + i * 0.8)), i % 3 ? "h/h" : "h.h/.y");
		},
	}),
	character({
		name: "Fuell",
		trait: "Hydrogen fuel cell",
		personality: "Mindful",
		signature: "Fuell’s drop in",
		colors: "81d6ec 4b718f f8faff",
		face: 6,
		actions: "inspect type sit",
		tap: "shy",
		badge: "p..p/pppp",
		design: "Electrode stack",
		motion: "Pulls two drop shapes together",
		gear: [
			[12, 5, ".kkkkkkk/kuuuuuuuk/ksssysssk/kwwwwwwwk/ksssysssk/kgggggggk/.kkkkkkk"],
			[5, 11, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			put(2 + 2 * pulse, 6 + beat, ".u/mhm/.u", true);
			if (pulse > 2) put(12, 3 + (f % 3), "u.u.u.u");
		},
	}),
	character({
		name: "Lumen",
		trait: "Concentrated solar heat",
		personality: "Analytical",
		signature: "Lumen’s sun gather",
		colors: "ffc745 8b693a c3ff92",
		face: 13,
		actions: "debug nod walk",
		tap: "wink",
		badge: "pp.p/p.pp",
		design: "Gold dish crest with beam details",
		motion: "Pulls two sun shapes together",
		gear: [
			[11, 3, ".......k/.k....kak/kyk..kaak/.kykkaaak/..kyaaak/.kaaaak/..kkbbk/..kbbbbk/...kkkk"],
			[5, 12, "...k/..kyk/.kyk/kyk/kyk/.kyk/..k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(2 + 2 * pulse, 6 + beat, ".y/yhy/.y", true);
			if (pulse > 2) put(12, 3 + (f % 3), "y.y.y.y");
		},
	}),
	character({
		name: "Cap",
		trait: "Solar water heater",
		personality: "Studious",
		signature: "Cap’s heat rise",
		colors: "ef5050 832d40 89fff2",
		face: 2,
		actions: "inspect look shake",
		tap: "wink",
		badge: "pp../ppp.",
		design: "Collector tubes",
		motion: "Raises three heat shapes in staggered columns",
		gear: [
			[11, 5, "..kkkkkkk/.krurururk/.krurururk/krurururk/krurururk/ktttttttk/.kkkkkkk"],
			[6, 12, "..k/.kwk/kwk/.kwk/kwk/.k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, -beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 5) % 12), i === 1 ? "o/.y/o" : "o/o");
		},
	}),
	character({
		name: "Gridi",
		trait: "Microgrid",
		personality: "Mellow",
		signature: "Microgrid wave",
		colors: "36b68c 25615e fff27c",
		face: 3,
		actions: "nap stretch look",
		tap: "shy",
		badge: ".ppp/..pp",
		design: "Jade network crest with wire details",
		motion: "Sends a wave of bolt shapes across the crest",
		gear: [
			[10, 5, "...kk...kk/..kmmkkkaak/..kmkkbbbak/..kkbbkkkk/.kuukkbbrrk/.kuuk.kkrrk/..kk....kk"],
			[5, 13, ".k/kbk/.kyk/..kbk/.kyk/..k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i < 8; i++)
				put(4 + 3 * i, 6 + Math.round(4 * Math.sin(f * 0.32 + i * 0.8)), i % 3 ? "y/y" : ".y/yy/y");
		},
	}),
	character({
		name: "Ohmie",
		trait: "Resistor bands",
		personality: "Spirited",
		signature: "Resistor bands glow",
		colors: "e7ba72 7f6351 c3ff92",
		face: 0,
		actions: "proud shake wink",
		tap: "excited",
		badge: "ppp./p.p.",
		design: "Sand resistor crest with wire details",
		motion: "Lights four heat shapes in sequence",
		gear: [
			[9, 7, "....kkkkkk/.kkkyyyyyykkk/kwwwarkygaawwk/.kkkyyyyyykkk/....kkkkkk"],
			[5, 12, ".k/kbk/.kyk/..kbk/.kyk/..k", true],
			[7, 11, "awwwwaaaa/.dddddyy", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = (f + 9 * i) % 39;
				put(4 + i * 6, 1 + (i % 2) * 6, t < 15 ? "o/.y/o" : t < 23 ? "o..o/.o" : "o");
			}
		},
	}),
	character({
		name: "Sparky",
		trait: "Lightning rod",
		personality: "Exploratory",
		signature: "Lightning rod strike",
		colors: "9560cf 553581 f8faff",
		face: 12,
		actions: "hop walk wave",
		tap: "wave",
		badge: ".p.p/.ppp",
		design: "Ground rod",
		motion: "Strikes down with a bolt and sends out sparks",
		gear: [
			[12, 4, ".....k/....kbk/....kwk/....kbk/....kbk/...kbbbk/..kbkbkbk/...k.k.k"],
			[5, 11, ".kk/kyyk/.kyk/kyyyk/kykk/.k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), Math.round(Math.sin(f * 0.38)));
			const y = Math.min(9, f % 17);
			put(14, y, ".y/yy/y");
			if (y > 6) put(6 + beat, 10 - (f % 4), "y.y/..y", true);
		},
	}),
];
