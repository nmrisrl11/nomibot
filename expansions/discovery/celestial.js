import { character } from "../shared/character.js";

// Original miniature constellation charts. Null starts a disconnected stroke.
function chart(points, primary) {
	const pixels = Array.from({ length: 13 }, () => Array(32).fill("."));
	let previous;
	for (const point of points) {
		if (point && previous) {
			const [x, y] = previous,
				dx = point[0] - x,
				dy = point[1] - y;
			const distance = Math.max(Math.abs(dx), Math.abs(dy));
			for (let j = 1; j < distance; j++)
				pixels[Math.round(y + (dy * j) / distance)][Math.round(x + (dx * j) / distance)] = "b";
		}
		previous = point;
	}
	for (const point of points) {
		if (!point) continue;
		const [x, y] = point;
		pixels[y - 1][x] = pixels[y][x - 1] = "d";
		pixels[y][x] = "h";
		pixels[y][x + 1] = "c";
		pixels[y + 1][x] = "c";
	}
	const [x, y] = points[primary];
	pixels[y][x - 1] = pixels[y - 1][x] = pixels[y + 1][x] = pixels[y][x + 1] = "y";
	return [0, 0, pixels.map((row) => row.join("").replace(/\.+$/, "")).join("/")];
}
export const celestial = [
	character({
		name: "Lyric",
		trait: "Lyra",
		personality: "Lyrical",
		signature: "Vega arpeggio",
		colors: "9086ef 554688 fff495",
		face: 9,
		actions: "dance love nod",
		tap: "dance",
		badge: "y..y/vvvv",
		design: "A slanted star lyre with three fine strings",
		motion: "Three strings ring in succession beneath Vega",
		gear: [
			chart(
				[
					[10, 2],
					[14, 5],
					[21, 4],
					[22, 9],
					[15, 10],
					[14, 5],
				],
				0,
			),
			[9, 8, "y..y..y/y..y..y/y..y..y/yyyyyyy/ktktktk"],
		],
		animate({ f, beat, put }) {
			const x = 9 + 3 * (Math.floor(f / 6) % 3);
			put(x - 1, 6, ".h/hyh/.h");
			put(x + beat, 9, "h/h/h");
			put(x + 1, 5 - (f % 6), "yyy/y.y/..y/.yy");
		},
	}),
	character({
		name: "Cygnette",
		trait: "Cygnus",
		personality: "Graceful",
		signature: "Deneb glide",
		colors: "729fe4 384889 e7ffff",
		face: 11,
		actions: "stretch walk love",
		tap: "love",
		badge: "w..w/.ww.",
		design: "A stellar cross with white swan wings",
		motion: "The wings lift and trail white down",
		gear: [
			chart([[12, 2], [16, 6], [21, 10], null, [5, 9], [10, 8], [16, 6], [21, 4], [26, 2]], 0),
			[3, 13, "ww/.whw/..www/...ww", true],
		],
		animate({ f, pulse, beat, put }) {
			put(2, 12 - pulse, "hh/.ww/..www/...www", true);
			put(4 + beat, 16 + (f % 8), "w/.w", true);
		},
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
	}),
	character({
		name: "Cassia",
		trait: "Cassiopeia",
		personality: "Regal",
		signature: "Five jewel coronation",
		colors: "db83cf 84467a fff08c",
		face: 2,
		actions: "proud wave nod",
		tap: "wave",
		badge: "yppy/oooo",
		design: "A five-jewel W crown with a gold circlet",
		motion: "Five points light in order and the circlet glows",
		gear: [
			chart(
				[
					[5, 2],
					[10, 9],
					[15, 4],
					[21, 8],
					[26, 2],
				],
				2,
			),
			[8, 11, "yyyyyyyyyyyyyyyy/koookoookoookook"],
		],
		animate({ f, put }) {
			for (let i = 0; i <= Math.floor(f / 8); i++) {
				put([3, 8, 13, 19, 24][i], [0, 7, 2, 6, 0][i], "..y/.yhy/yhhhy/.yhy/..y");
				put(8 + i * 3, 11, "hhh/.y");
			}
		},
	}),
	character({
		name: "Hunter",
		trait: "Orion",
		personality: "Watchful",
		signature: "Belt alignment",
		colors: "5184cc 333c70 a6ffff",
		face: 4,
		actions: "look catch proud",
		tap: "wink",
		badge: ".yyy/v..v",
		design: "Hourglass star map with a three-star belt",
		motion: "Three drifting sparks align across the belt",
		gear: [
			chart(
				[
					[9, 2],
					[21, 3],
					[19, 6],
					[16, 6],
					[13, 7],
					[9, 2],
					null,
					[13, 7],
					[11, 11],
					[22, 10],
					[19, 6],
				],
				0,
			),
			[6, 14, "koyk/.kyk/.kk", true],
		],
		animate({ pulse, put }) {
			for (let i = -1; i <= 1; i++) put(15 + i * 4, 5 + i * (4 - pulse), ".y/chc/.y");
			if (pulse >= 3) put(9, 9, ".uu/uu", true);
		},
	}),
	character({
		name: "Dipper",
		trait: "Ursa Major",
		personality: "Dependable",
		signature: "Great scoop",
		colors: "568cb0 354465 ffeeb2",
		face: 0,
		actions: "catch stretch wave",
		tap: "wave",
		badge: "yy.y/.yyy",
		design: "A deep star bowl and bent handle with bear ears",
		motion: "Scoops up a falling star and tosses it back",
		gear: [
			chart(
				[
					[4, 3],
					[10, 4],
					[14, 7],
					[18, 6],
					[26, 5],
					[25, 10],
					[18, 10],
					[18, 6],
				],
				4,
			),
			[5, 9, ".kkk/ktttk/klttk/.kkk", true],
		],
		animate({ f, put }) {
			const t = f / 39;
			const x = 18 + Math.round(t * 7),
				y = Math.round(7 * Math.sin(t * Math.PI));
			put(x, y, "..y/.yhy/yyhyy/.yhy/..y");
			put(18, 10, ".uuuuuu/..uuuu");
			if (y >= 6) put(16, 7, "u..u.....u..u/.u........u");
		},
	}),
	character({
		name: "Polaris",
		trait: "Ursa Minor",
		personality: "Steadfast",
		signature: "True north",
		colors: "81c6c3 436680 fffacc",
		face: 13,
		actions: "look wave nod",
		tap: "love",
		badge: ".y../yyy.",
		design: "A small inverted dipper over a compass dial",
		motion: "A compass needle settles toward the pole star",
		gear: [
			chart(
				[
					[15, 2],
					[17, 5],
					[20, 7],
					[22, 8],
					[27, 7],
					[26, 4],
					[22, 5],
					[22, 8],
				],
				0,
			),
			[10, 10, "..yyyyyyyy/.y...hh...y/y....rr....y"],
		],
		animate({ f, put }) {
			const dx = Math.round(((39 - f) / 9) * Math.sin(f * 0.4));
			for (let i = 0; i < 6; i++) put(15 + Math.round((dx * i) / 5), 10 - i, "rh");
			put(13, 0, "..y/.yhy/yyhyy/.yhy/..y");
		},
	}),
	character({
		name: "Leo",
		trait: "Leo",
		personality: "Proudhearted",
		signature: "Sickle roar",
		colors: "efa952 915139 fffbaf",
		face: 1,
		actions: "proud shake wave",
		tap: "excited",
		badge: "oyyo/ryyr",
		design: "A backward stellar sickle with amber mane tufts",
		motion: "The mane bristles and waves spread from Regulus",
		gear: [
			chart(
				[
					[5, 9],
					[11, 5],
					[18, 8],
					[23, 10],
					[20, 6],
					[21, 3],
					[25, 2],
					[27, 4],
				],
				3,
			),
			[4, 12, ".oyk/oyyk/.tyyk/oyk/.tk", true],
		],
		animate({ pulse, beat, put }) {
			put(2, 11 + beat, "o/.yo/o/.yo", true);
			put(23 + pulse, 7, "y/.y/.y/y");
		},
	}),
	character({
		name: "Sting",
		trait: "Scorpius",
		personality: "Guarded",
		signature: "Antares sting",
		colors: "db606f 7d3558 ffb587",
		face: 12,
		actions: "shy catch shake",
		tap: "shy",
		badge: "r..r/.pp.",
		design: "Curled ruby tail with paired hooked pincers",
		motion: "A red pulse moves down the curl to its tip",
		gear: [
			chart(
				[
					[6, 3],
					[9, 5],
					[6, 8],
					null,
					[9, 5],
					[14, 5],
					[18, 8],
					[21, 10],
					[26, 9],
					[27, 5],
					[24, 4],
				],
				4,
			),
			[3, 14, "kk.kk/kp.kp/.ppp/..pp", true],
		],
		animate({ f, put }) {
			const i = Math.floor(f / 6);
			for (let j = Math.max(0, i - 2); j <= i; j++) {
				const x = [9, 14, 18, 21, 26, 27, 24][j],
					y = [5, 5, 8, 10, 9, 5, 4][j];
				put(x - 2, y - 2, j === i ? "..r/.rpr/rphpr/.rpr/..r" : "..p/.prp/..p");
			}
		},
	}),
	character({
		name: "Peggy",
		trait: "Pegasus",
		personality: "Adventurous",
		signature: "Great square leap",
		colors: "a99af5 605598 ffffc6",
		face: 15,
		actions: "hop walk love",
		tap: "love",
		badge: "wwvv/vvww",
		design: "The Great Square flanked by violet wing tips",
		motion: "A bright point leaps over the square",
		gear: [
			chart(
				[
					[10, 2],
					[21, 2],
					[21, 10],
					[10, 10],
					[10, 2],
					[6, 5],
					[3, 4],
				],
				1,
			),
			[3, 10, "vv/.wwv/..vvv/..wwv", true],
		],
		animate({ f, pulse, beat, put }) {
			put(4 + Math.floor(f * 0.57), 8 - pulse * 2, ".h/yhy/.h/y");
			put(2, 9 - beat, "w/.wv/..vv", true);
		},
	}),
	character({
		name: "Andra",
		trait: "Andromeda",
		personality: "Compassionate",
		signature: "Chain release",
		colors: "cd88d8 74528f ffe1aa",
		face: 3,
		actions: "love wave stretch",
		tap: "love",
		badge: "pvvv/vvvp",
		design: "Two diverging chains and rose-gold clasps",
		motion: "The clasps open as paired sparks drift apart",
		moving: 1,
		gear: [
			chart(
				[[5, 9], [10, 7], [16, 5], [22, 4], [27, 2], null, [10, 7], [14, 9], [21, 9], [26, 7]],
				2,
			),
			[4, 13, ".yy/y..y/.yy", true],
		],
		animate({ f, pulse, beat, put }) {
			put(5 - pulse, 11 - pulse, ".yy/y/y/.yy", true);
			put(15 - Math.floor(f / 3), 8 + beat, "p/php/.p", true);
		},
	}),
	character({
		name: "Arrow",
		trait: "Sagitta",
		personality: "Direct",
		signature: "Arrowflight",
		colors: "76b8b6 32586d fff991",
		face: 2,
		actions: "walk proud catch",
		tap: "wave",
		badge: "y.y./yyyy",
		design: "A slim arrow of stars with split fletching",
		motion: "A light arrow streaks along its axis",
		gear: [
			chart([[6, 4], [11, 7], [6, 10], null, [11, 7], [18, 6], [25, 4]], 5),
			[9, 10, "g.g.g.g.g.g.g/kkkkkkkkkkkkk"],
		],
		animate({ f, put }) {
			const t = f % 20;
			put(4 + t, 6 - Math.floor(t / 7), "v....y/.v....y/yyhhhhhy/.v....y/v....y");
		},
	}),
	character({
		name: "Scales",
		trait: "Libra",
		personality: "Fair",
		signature: "Equinox balance",
		colors: "89bcbe 496381 ffe4a2",
		face: 5,
		actions: "inspect nod wave",
		tap: "wink",
		badge: "y..y/yyyy",
		design: "A blue diamond star chart above two gold pans",
		motion: "The two pans seesaw and settle level",
		moving: 2,
		gear: [
			chart(
				[
					[6, 6],
					[15, 2],
					[25, 6],
					[18, 10],
					[6, 6],
				],
				1,
			),
			[5, 11, "yyyyyyyyyyyyyyyyyyyyyy"],
			[3, 12, "..t/..t/y...y/.yyy", true],
		],
		animate({ f, put }) {
			const d = Math.round((3 * Math.sin(f * 0.36) * (39 - f)) / 39);
			for (let j = 12; j < 14 + d; j++) put(5, j, "t");
			for (let j = 12; j < 14 - d; j++) put(26, j, "t");
			put(3, 14 + d, "y...y/.yyy/..o");
			put(24, 14 - d, "y...y/.yyy/..o");
		},
	}),
	character({
		name: "Cetus",
		trait: "Cetus",
		personality: "Introspective",
		signature: "Deep sky breach",
		colors: "4889a2 273e65 91f5ef",
		face: 10,
		actions: "look nap nod",
		tap: "shy",
		badge: "c.cc/.ccc",
		design: "A polygonal star head connected to a long angular tail",
		motion: "An arc of blue stardust breaches over the chart",
		gear: [
			chart(
				[
					[4, 7],
					[9, 9],
					[13, 6],
					[18, 9],
					[21, 6],
					[20, 3],
					[25, 2],
					[28, 5],
					[25, 7],
					[21, 6],
				],
				0,
			),
			[11, 11, "m..mm..mm/.mm..mm..m"],
		],
		animate({ f, put }) {
			for (let i = 0; i < 4; i++) {
				const x = (f + 25 - i * 2) % 25;
				put(3 + x, 10 - Math.round(9 * Math.sin(x * 0.13)), i ? "u/m" : ".hh/hmmh/.mu");
			}
		},
	}),
	character({
		name: "Ram",
		trait: "Aries",
		personality: "Tenacious",
		signature: "Hamal curl",
		colors: "cc8465 804457 ffdc90",
		face: 14,
		actions: "shake proud nod",
		tap: "excited",
		badge: "ryyr/y..y",
		design: "A bent line above two spiral horns",
		motion: "The horn tips draw inward loops",
		gear: [
			chart(
				[
					[5, 4],
					[18, 5],
					[24, 7],
					[25, 10],
				],
				1,
			),
			[2, 10, ".kkkk/kyyyyk/kykkyk/kykyyk/kykk/.kkk", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < 5; i++) {
				const a = (f - i) * 0.32,
					r = 3 - f / 20;
				put(
					4 + Math.round(r * Math.cos(a)),
					12 + Math.round(r * Math.sin(a)),
					i ? "yo" : "hh/hy",
					true,
				);
			}
		},
	}),
	character({
		name: "Lyne",
		trait: "Lynx",
		personality: "Keen",
		signature: "Faint star hunt",
		colors: "9b8fc9 4e4978 adfaff",
		face: 7,
		actions: "inspect look shy",
		tap: "wink",
		badge: ".cc./v..v",
		design: "A faint zigzag between tufted cat ears",
		motion: "A narrow search beam finds hidden stars",
		gear: [
			chart(
				[
					[4, 9],
					[9, 5],
					[13, 7],
					[17, 4],
					[21, 6],
					[27, 2],
				],
				3,
			),
			[6, 7, "k/kak/kvak/kvvak/kkkkk", true],
		],
		animate({ f, beat, put }) {
			const x = 4 + (f % 24);
			put(x, 3, "m/m/m/m/m/m/m");
			if (x % 4 < 2) put(x - 1, 4 + beat, ".h/yhy/.h");
		},
	}),
	character({
		name: "Gemma",
		trait: "Gemini constellation",
		personality: "Sociable",
		signature: "Twin greeting",
		colors: "e888b7 814775 ffffbc",
		face: 9,
		actions: "love wave dance",
		tap: "dance",
		badge: "y..c/yycc",
		design: "Twin stick figures with gold and blue stars",
		motion: "Two stars move inward for a high five",
		gear: [
			chart(
				[
					[5, 10],
					[9, 6],
					[10, 2],
					[9, 6],
					[14, 10],
					null,
					[9, 6],
					[21, 5],
					[22, 2],
					[21, 5],
					[18, 10],
					null,
					[21, 5],
					[26, 9],
				],
				2,
			),
			[9, 11, "yy..........mm"],
		],
		animate({ pulse, beat, put }) {
			put(8 + Math.round(1.5 * pulse), 4 - beat, ".y/yhy/.y");
			put(21 - Math.round(1.5 * pulse), 4 - beat, ".m/mhm/.m");
			if (pulse === 4) put(13, 1, "h..h/.yy/h..h");
		},
	}),
	character({
		name: "Aquil",
		trait: "Aquila",
		personality: "Dauntless",
		signature: "Altair dive",
		colors: "6088b9 374072 ffca7b",
		face: 4,
		actions: "catch walk hop",
		tap: "excited",
		badge: "yyyy/.yy.",
		design: "An eagle-shaped diamond with gold flight feathers",
		motion: "A bright chevron dives from Altair",
		gear: [
			chart([[6, 5], [15, 2], [25, 6], [16, 10], [6, 5], null, [13, 4], [15, 2], [17, 1]], 1),
			[4, 11, "yoyoy/.yoy/..y", true],
		],
		animate({ pulse, beat, put }) {
			put(13 + beat, 1 + pulse * 2, "y...y/.y.y/..h");
			put(3, 12 - pulse, "ooy/y", true);
		},
	}),
	character({
		name: "Delphi",
		trait: "Delphinus",
		personality: "Merry",
		signature: "Dolphin diamond",
		colors: "54bcd3 32538b aaffeb",
		face: 8,
		actions: "hop love wave",
		tap: "love",
		badge: ".cc./c..c",
		design: "A small diamond with a trailing blue star line",
		motion: "The diamond bobs and casts a reflection",
		moving: 0,
		gear: [
			chart(
				[
					[7, 9],
					[14, 6],
					[18, 2],
					[24, 4],
					[20, 8],
					[14, 6],
				],
				2,
			),
			[11, 12, ".m..m..m../m.mm.mm.mm"],
		],
		animate({ pulse, beat, put, part }) {
			part(0, 1 - Math.round(pulse / 2));
			put(12, 12 + beat, "m..mmm..m/.u..u..u/..mm.mm");
		},
	}),
	character({
		name: "Sextant",
		trait: "Sextans",
		personality: "Precise",
		signature: "Meridian measure",
		colors: "b89262 795458 fff293",
		face: 0,
		actions: "type inspect look",
		tap: "wink",
		badge: "yrrr/ryry",
		design: "A triangular star chart inside a brass measuring arc",
		motion: "A brass arm sweeps across the scale",
		gear: [
			chart(
				[
					[9, 9],
					[16, 2],
					[23, 7],
					[9, 9],
				],
				1,
			),
			[5, 9, "t.t.t.t.t.t.t.t.t.t.t/.ttyyyyyyyyyyyyyyytt"],
		],
		animate({ f, put }) {
			for (let i = 0; i < 8; i++)
				put(
					16 + Math.round(i * Math.sin(f * 0.05 - 1)),
					2 + Math.round(i * Math.cos(f * 0.05 - 1)),
					"oy",
				);
		},
	}),
	character({
		name: "Loppy",
		trait: "Lepus",
		personality: "Skittish",
		signature: "Hare hop",
		colors: "c6a6e7 835991 fff8cc",
		face: 11,
		actions: "hop shy look",
		tap: "shy",
		badge: "v..v/wvvw",
		design: "Angular hare outline and two purple ears",
		motion: "Ears twitch and a star skips between the feet",
		moving: 1,
		gear: [
			chart(
				[
					[5, 8],
					[10, 4],
					[16, 6],
					[22, 4],
					[26, 8],
					[19, 10],
					[16, 6],
					[9, 10],
					[5, 8],
				],
				2,
			),
			[8, 1, "kk/kvk/kvk/.kk", true],
		],
		animate({ f, beat, put, part }) {
			const t = f % 13;
			put(5 + Math.floor(f / 2), 9 - Math.round(4 * Math.sin(t * 0.26)), ".y/yhy/.y");
			part(-beat, beat);
		},
	}),
];
