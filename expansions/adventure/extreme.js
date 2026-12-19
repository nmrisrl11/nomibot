import { character } from "../shared/character.js";
export const extreme = [
	character({
		name: "Chute",
		trait: "Skydiving",
		personality: "Unhurried",
		signature: "Canopy descent",
		colors: "ffa626 8b592a fff27c",
		face: 1,
		actions: "look inspect stretch",
		tap: "shy",
		badge: "p..p/oppo",
		design: "Amber canopy crest with rope details",
		motion: "Drifts under a canopy as cloud banks rise past the lines",
		gear: [
			[11, 8, "....kkkkk/..kkaaaaak/.kaawayak/..kkkkkk"],
			[6, 10, ".kk/ktyk/kytk/ktyk/kytk/ktyk/.kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.16)), Math.floor(f / 10) - 1);
			put(2, 12 - (f % 11), ".ww/wwww", true);
		},
	}),
	character({
		name: "Bungee",
		trait: "Bungee leap",
		personality: "Perceptive",
		signature: "Cord recoil",
		colors: "9974da 573f86 c3ff92",
		face: 12,
		actions: "look nod wave",
		tap: "shy",
		badge: ".pp./pppo",
		design: "Violet bridge crest with rope details",
		motion: "Drops from the bridge before rebounding on a taut cord",
		gear: [
			[10, 8, ".k........k/kyk......kyk/kyk.......k/.k"],
			[6, 10, ".kk/ktyk/kytk/ktyk/kytk/ktyk/.kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			const h = Math.round(8 * Math.abs(Math.sin(f * 0.17)) * (1 - f * 0.015));
			put(15, 5, "w/".repeat(h + 1) + "oo/yy");
		},
	}),
	character({
		name: "Ridge",
		trait: "Wingsuit flight",
		personality: "Mellow",
		signature: "Ridge flight",
		colors: "525ba8 33326d 89fff2",
		face: 11,
		actions: "nap stretch hop",
		tap: "shy",
		badge: "popo/opop",
		design: "Wingsuit panels",
		motion: "Banks through two streams of rushing air",
		gear: [
			[11, 5, ".k...k...k/kmkkkskkkmk/kummmsmmmuk/.kuumsmuuk/..kumsmuk/...ksksk/....k.k"],
			[4, 9, "...k/..kwk/.kawak/kaaadk/.kkkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.17)), beat);
			for (let i = 0; i < 3; i++) put(1 + 2 * i, 2 + ((f + 4 * i) % 10), "m/u/w", true);
		},
	}),
	character({
		name: "Park",
		trait: "Parkour vault",
		personality: "Acrobatic",
		signature: "Wall vault",
		colors: "d85b43 773239 c3ff92",
		face: 10,
		actions: "hop stretch wave",
		tap: "dance",
		badge: "ppp./..pp",
		design: "Brick wall crest with step details",
		motion: "Clears a brick wall and tucks both feet on landing",
		gear: [
			[
				10,
				5,
				".kkkkkkkkkk/kaaabaaabaak/kbbbbbbbbbbk/kabaaaabaaak/kbbbbbbbbbbk/kaaabaaabaak/.kkkkkkkkkk",
			],
			[5, 7, "...k/..kbk/.kbbk/kbbbk/.kkk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.floor(f * 0.36) - 7, -Math.floor(pulse / 2));
			put(12, 9, "trttrttr/rrtrrtrr/trttrttr");
			put(6 + Math.floor(f * 0.44), 11 - 2 * pulse, "bb/sss");
		},
	}),
	character({
		name: "Bim",
		trait: "Freestyle BMX",
		personality: "Witty",
		signature: "Freestyle BMX spin",
		colors: "a4d744 5d723a fff27c",
		face: 6,
		actions: "dance hop sit",
		tap: "dance",
		badge: "p..p/.pp.",
		design: "Lime bike crest with wheel details",
		motion: "Traces a spiral with a star at its tip",
		gear: [
			[9, 5, "......kk/....kkaak/..kkakkak.k/.kbkaaaakkbk/kbkbakkakbkbk/.kbkk..k.kbk/..k.......k"],
			[5, 10, "..kk/.kbbk/kbybk/.kbbk/..kk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.22)), beat);
			for (let i = 0; i < 4; i++) {
				const t = f * 0.25 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "h" : ".h/yhy/.h",
				);
			}
		},
	}),
	character({
		name: "Dunes",
		trait: "Sandboarding",
		personality: "Energetic",
		signature: "Sandboarding rush",
		colors: "fe893c 8b4a36 89fff2",
		face: 11,
		actions: "walk hop coffee",
		tap: "excited",
		badge: "pppp/p..p",
		design: "Orange board crest with trail details",
		motion: "Dashes through streaks of sand pixels",
		gear: [
			[9, 7, "...........k/.kkkkkkkkkkyk/kyaaaaaaaayk/.kddddddddk/..kkkkkkkk"],
			[4, 12, ".k..k/kakkak/.kaak/kakk/.k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.21)), -beat);
			for (let i = 0; i < 3; i++)
				put(22 - ((f * (i + 1) + 4 * i) % 22), 2 + i * 4 + beat, i ? "yy..y" : "t.y/.l");
		},
	}),
	character({
		name: "Pow",
		trait: "Snowboarding",
		personality: "Mindful",
		signature: "Snowboarding slide",
		colors: "81d6ec 4b718f fff27c",
		face: 8,
		actions: "inspect type proud",
		tap: "shy",
		badge: ".pp./p..p",
		design: "Snowboard bindings",
		motion: "Sweeps a flake along the rim",
		gear: [
			[9, 7, "....kk..kk/.k.kbbkkbbk.k/kukkbbkkbbkkuk/.kuuuuuuuuuuk/..kkkkkkkkkk"],
			[4, 7, "...k/..kwk/.kawak/kaaadk/.kkkk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.22)), beat);
			const x = Math.round(12 * Math.sin(f * 0.15));
			put(14 + x, 5 + beat, ".h/whw/.w");
			put(12 + x, 11, "hh.h..h");
		},
	}),
	character({
		name: "Surf",
		trait: "Wave surfing",
		personality: "Lively",
		signature: "Wave break",
		colors: "34b9be 246278 89fff2",
		face: 6,
		actions: "dance wave sit",
		tap: "dance",
		badge: "pp../..pp",
		design: "Surf fin",
		motion: "Carves along the crest of a breaking wave",
		gear: [
			[9, 5, "............k/...kkkkkkkkkuk/.kkwwwwwwwwwk/kuuwuuuwwwwk/.kuuuuuukkk/..kkkukk/.....k"],
			[5, 7, "..kk/.kuuk/kumk/kuumk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(pulse * 2 - 4, beat);
			for (let i = 0; i < 19; i++)
				put(6 + i, 10 + Math.round(2 * Math.sin(f * 0.19 + i * 0.3)), "w/u/m");
			put(5 + pulse, 6 + (f % 4), "u.w/.m");
		},
	}),
	character({
		name: "Kitey",
		trait: "Kitesurfing",
		personality: "Analytical",
		signature: "Kitesurfing glide",
		colors: "fb7460 893f48 c3ff92",
		face: 10,
		actions: "debug nod catch",
		tap: "wink",
		badge: "p.p./.p.p",
		design: "Coral kite crest with rope details",
		motion: "Glides under a raindrop",
		gear: [
			[11, 3, ".....k/....kak/...kayak/..kaaywwk/.kaaaywwwk/..kkyaykk/....kyk/.....krk/......k"],
			[6, 13, ".kk/ktyk/kytk/ktyk/kytk/ktyk/.kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.16)), Math.floor(pulse / 2));
			const x = Math.round(10 * Math.cos(f * 0.16));
			put(13 + x, 4 + beat, ".u/mhm/.u");
			put(8 + Math.floor(x / 2), 9 - beat, "uu..u", true);
		},
	}),
	character({
		name: "Wake",
		trait: "Wakeboarding",
		personality: "Audacious",
		signature: "Wake crossing",
		colors: "428de2 2b4c8a ffdca1",
		face: 4,
		actions: "shake hop nod",
		tap: "excited",
		badge: "ppp./.ppp",
		design: "Wakeboard fins",
		motion: "Jumps from one white wake to the next",
		gear: [
			[10, 6, "...kk..kk/.kkrrkkrrkk/krkrrkkrrkrk/.krrrrrrrrk/..kykkkkyk/...k....k"],
			[6, 13, ".kk/ktyk/kytk/ktyk/kytk/ktyk/.kk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(pulse * 2 - 4, -Math.floor(pulse / 2));
			for (let i = 0; i < 7; i++) put(5 + i, 8 + i, "wm", true);
			put(5 + pulse, 8 - (f % 5), "u.m/.u");
		},
	}),
	character({
		name: "Rapid",
		trait: "Whitewater kayaking",
		personality: "Spirited",
		signature: "Rapid’s wave rush",
		colors: "ffc745 8b693a 89fff2",
		face: 12,
		actions: "proud shake wave",
		tap: "excited",
		badge: ".p../ppp.",
		design: "Gold kayak crest with paddle details",
		motion: "Dashes through streaks of wave pixels",
		gear: [
			[10, 5, "...k/..kwk..k/.kkkwkkakk/kaaaawaaaak/.kaaaawaak/..kkkkwkk/......k"],
			[2, 8, ".kk/kttkk/ktyttk/kttyttk/.kttyttk/..ktttk/..kddk/...kk", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.14)), -beat);
			for (let i = 0; i < 3; i++)
				put(22 - ((f * (i + 1) + 4 * i) % 22), 2 + i * 4 + beat, i ? "mm..m" : ".mm/uu");
		},
	}),
	character({
		name: "Spelunk",
		trait: "Vertical caving",
		personality: "Resourceful",
		signature: "Rope descent",
		colors: "7792ac 464e6f 89fff2",
		face: 14,
		actions: "type debug walk",
		tap: "wink",
		badge: ".p.p/p.p.",
		design: "Caving rope",
		motion: "Descends into a narrow shaft as the helmet beam pans sideways",
		gear: [
			[11, 5, ".kkk.k.kkk/kbbbktkbbbk/kbbkktkkbbk/kbk.ktk.kbk/kbk.kyk.kbk/kbk..k..kbk/.k.......k"],
			[6, 8, ".kk/ktyk/kytk/ktyk/kytk/ktyk/.kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, 0);
			const h = Math.floor(f / 4);
			put(15, 2, "l/".repeat(h + 1) + "yy/oo");
			for (let i = 0; i < pulse + 1; i++) put(17 + i, 3 + h, "w");
		},
	}),
	character({
		name: "Icey",
		trait: "Ice climbing",
		personality: "Tireless",
		signature: "Ice climbing hit",
		colors: "537be8 33438d f8faff",
		face: 14,
		actions: "walk proud type",
		tap: "excited",
		badge: ".pp./.pp.",
		design: "Blue pick crest with ice details",
		motion: "Strikes down with a shard and sends out sparks",
		gear: [
			[10, 5, "...kkkkkkk/..kbbbbbbbk/.kbbttkkkbbk/..kkttk..kk/..kttk/.kttk/..kk"],
			[5, 12, ".kkk/kwhwk/kmwmk/.kuk/..k", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.23)), Math.round(Math.sin(f * 0.38)));
			const y = Math.min(9, f % 17);
			put(14, y, ".m/mu/m");
			if (y > 6) put(6 + beat, 10 - (f % 4), "m.m/..m", true);
		},
	}),
	character({
		name: "High",
		trait: "Highlining",
		personality: "Easygoing",
		signature: "Slackline balance",
		colors: "61dabe 3a7378 f8faff",
		face: 2,
		actions: "sit look nod",
		tap: "love",
		badge: "p.p./pppp",
		design: "Mint rope crest with peak details",
		motion: "Balances a boot on a sagging line",
		gear: [
			[10, 6, ".k........k/ktk......ktk/kttkk..kkttk/.kkttkkttkk/...kkttkk/.....kk"],
			[4, 14, "...k/..kwk/.kawak/kaaadk/.kkkk", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(beat, 0);
			for (let i = -12; i < 13; i++) put(15 + i, 10 + Math.round(pulse * Math.cos(i * 0.13)), "y");
			put(10 + 2 * pulse, 7 + pulse, "tt/ttt/sss");
		},
	}),
	character({
		name: "Luge",
		trait: "Street luge",
		personality: "Exploratory",
		signature: "Street luge sprint",
		colors: "545976 343153 ffdca1",
		face: 7,
		actions: "hop walk love",
		tap: "wave",
		badge: "p..p/pppp",
		design: "Ink sled crest with wheel details",
		motion: "Dashes through streaks of streak pixels",
		gear: [
			[10, 6, "..kkk/.kaaakkkkkk/.kkaaaaaaaak/kbkkkkkkkkbk/.kbbbbbbbbbk/..kkkkkkkkk"],
			[5, 8, "..kk/.kbbk/kbybk/.kbbk/..kk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.13)), -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++)
				put(22 - ((f * (i + 1) + 4 * i) % 22), 2 + i * 4 + beat, i ? "yy..y" : "yy.y");
		},
	}),
	character({
		name: "Moto",
		trait: "Motocross",
		personality: "Commanding",
		signature: "Dirt jump",
		colors: "ef5050 832d40 fff27c",
		face: 13,
		actions: "proud wave coffee",
		tap: "wave",
		badge: "pp.p/p.pp",
		design: "Motorbike chassis",
		motion: "Clears a dirt mound and kicks dust off the rear wheel",
		gear: [
			[10, 5, "....kkk..k/...krrrkksk/..ktrrrrssk/.kssktttksk/kssbsskksbsk/.ksskk.kssk/..kk....kk"],
			[4, 13, ".k..k/kakkak/.kaak/kakk/.k", true],
			[7, 11, "aavvaavaa/ddaddadda", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.floor(f * 0.32) - 6, -Math.floor(pulse / 2));
			put(11, 11, "...ttt/.ttttttt/tttttttttt");
			put(3 + Math.floor(f * 0.31), 8 + (f % 6), "t.l/.l");
		},
	}),
	character({
		name: "Base",
		trait: "Cliff diving",
		personality: "Studious",
		signature: "Cliff diving dive",
		colors: "67bf52 3e6541 f8faff",
		face: 1,
		actions: "inspect look shake",
		tap: "wink",
		badge: "pp../ppp.",
		design: "Diving ledge",
		motion: "Ducks beneath a shower of foam shapes",
		gear: [
			[10, 5, ".kkkkkk/kggggggk/ktttttk/kbbbbk....k/kbbbkkkkkkuk/kbbuuuuuuuuk/.kkkkkkkkkk"],
			[4, 10, ".kk/kwwk/kwhwk/.kwwuk/..kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 8) % 13, ".w/mww");
		},
	}),
	character({
		name: "Rock",
		trait: "Boulder jumping",
		personality: "Supportive",
		signature: "Rock’s rock hop",
		colors: "e7ba72 7f6351 f8faff",
		face: 5,
		actions: "wave catch sit",
		tap: "wave",
		badge: ".ppp/..pp",
		design: "Stepping boulders",
		motion: "Bounces alongside a hopping rock",
		gear: [
			[11, 6, "......kk/..kk.kbbk/.ksskbbbbk/ksssbbbbbk/kbbbssssssk/.kkkkkkkkk"],
			[5, 13, "...k/..kbk/.kbbk/kbbbk/.kkk", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			put(3 + Math.floor(f * 0.6), 11 - Math.round(10 * Math.abs(Math.sin(f * 0.16))), "bs/bb");
			put(3 + (f % 6), 13 - beat, "y..y", true);
		},
	}),
	character({
		name: "Hang",
		trait: "Hang gliding",
		personality: "Thoughtful",
		signature: "Hang gliding hover",
		colors: "9560cf 553581 ffdca1",
		face: 2,
		actions: "love wave shake",
		tap: "love",
		badge: "ppp./p.p.",
		design: "Hang glider",
		motion: "Hovers under a circling cloud",
		gear: [
			[10, 5, "......k/....kkokk/..kkoooook/.kooyyyyookk/koookktkkoook/.kkkktttkkkk/.....kkk"],
			[4, 7, ".k/khk/kwhk/kwwhk/kawwwk/.kaaak/..kddk/...kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.29)), -Math.floor(pulse / 2));
			put(
				13 + Math.round(10 * Math.sin(f * 0.16)),
				5 + Math.round(3 * Math.sin(f * 0.25)),
				".ww/wwww",
			);
			put(2, 9 - beat, "w..w/.w", true);
		},
	}),
	character({
		name: "Free",
		trait: "Freediving",
		personality: "Friendly",
		signature: "Pressure bubbles",
		colors: "525ba8 33326d 89fff2",
		face: 12,
		actions: "love dance coffee",
		tap: "love",
		badge: ".p.p/.ppp",
		design: "Navy goggles crest with fin details",
		motion: "Dives below the waterline trailing an ascending stream of bubbles",
		gear: [
			[10, 6, "...kk..kk/..kaakkaak/.kammaammak/kamuuaauumak/.kaaakkaaak/..kkk..kkk"],
			[3, 8, "..k/.kak/kaak/kaaak/kaadak/.kaddak/..kkkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(beat, Math.floor(pulse / 2));
			put(6, 4, "uuummmuuummmuuummmuuu");
			for (let i = 0; i < 3; i++) put(21 + (i % 2), 12 - ((f + 4 * i) % 11), ".u/um");
		},
	}),
];
