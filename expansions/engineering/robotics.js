import { character } from "../shared/character.js";
export const robotics = [
	character({
		name: "Grip",
		trait: "Robot gripper",
		personality: "Helpful",
		signature: "Pinch pickup",
		colors: "fe893c 8b4a36 ffdca1",
		face: 2,
		actions: "wave catch nod",
		tap: "wave",
		badge: "y..y/oyyo",
		design: "Orange claw crest with joint details",
		motion: "Pincers close on a crate before lifting it",
		gear: [
			[10, 5, "...kkkkkk/..kbbbbbbk/.kbkkaakkbk/kbk.kaak.kbk/kbkk.kk.kkbk/.kyyk..kyyk/..kk....kk"],
			[5, 11, "..kk/.kbbk/kbahk/.kbbk/..kbk/...k", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ pulse, put, part }) {
			const d = Math.min(pulse, 2);
			part(0, 2 - d);
			put(8 + d, 9 - pulse, "b/b/b/bbb", true);
			put(14, 10 - pulse, "tyyt/tyyt/tttt");
		},
	}),
	character({
		name: "Axis",
		trait: "Six-axis arm",
		personality: "Playful",
		signature: "Elbow pivot",
		colors: "537be8 33438d fff27c",
		face: 1,
		actions: "dance hop wink",
		tap: "dance",
		badge: ".yy./yyyo",
		design: "Blue elbow crest with joint details",
		motion: "Swings its articulated arm around a fixed base",
		gear: [
			[
				10,
				4,
				"....kkkk/...kbbbbkk/..kbaaaaabk/.kbakkkkbak/.kabk..kbak/.kaak..kbyk/.kaak...kk/..kk",
			],
			[5, 13, "..kk/.kbbk/kbahk/.kbbk/..kbk/...k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(0, 0);
			for (let i = 0; i < 9; i++)
				put(
					15 + Math.round(i * Math.cos(f * 0.13)),
					9 - Math.round(i * Math.sin(f * 0.08)),
					"by/yb",
				);
		},
	}),
	character({
		name: "Hexa",
		trait: "Hexapod",
		personality: "Determined",
		signature: "Hexapod climb",
		colors: "95aec3 555d7a fff27c",
		face: 6,
		actions: "walk proud nod",
		tap: "excited",
		badge: "yoyo/oyoy",
		design: "Walker legs",
		motion: "Climbs a staircase of stone marks",
		gear: [
			[
				11,
				4,
				"....kkk/...kmmmk/..ksbbbsk/.kssbybssk/kskskkksksk/ksksk.ksksk/kbkbk.kbkbk/.k.k...k.k",
			],
			[3, 8, "...k/..kak/..kak/.kakak/.kakkak/kak.kak/kak.kak/.k...k", true],
			[7, 11, "aaayaaaaa/ddddddddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			for (let i = 0; i <= Math.floor(f / 5); i++)
				put(6 + 2 * i, 11 - i, i === Math.floor(f / 5) ? "bb/bs" : "yy");
		},
	}),
	character({
		name: "Balancer",
		trait: "Balancing robot",
		personality: "Serene",
		signature: "Balancer’s ball balance",
		colors: "34b9be 246278 f8faff",
		face: 6,
		actions: "sit look love",
		tap: "love",
		badge: "yyy./..yy",
		design: "Balance wheel",
		motion: "Sways beneath a drifting ball",
		gear: [
			[12, 3, ".....k/...kkbkk/..kbbbbbk/...kkbkk/...ksssk/..ksbbbsk/..ksbsbsk/...ksssk/....kkk"],
			[5, 10, ".kkk/kbbbk/.kak/.kak/kbbbk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.24)), Math.round(Math.sin(f * 0.38)));
			for (let i = 0; i < 3; i++)
				put(
					8 + i * 6 + Math.round(5 * Math.sin(f * 0.28 + i)),
					1 + i * 3 + beat,
					i === 0 ? ".y/yhy/.y" : "y/y",
				);
		},
	}),
	character({
		name: "Delta",
		trait: "Delta picker",
		personality: "Patient",
		signature: "Package transfer",
		colors: "b5c6cc 65697f fff27c",
		face: 8,
		actions: "look inspect sit",
		tap: "shy",
		badge: "y..y/.yy.",
		design: "Delta linkage",
		motion: "Moves a suspended cube between two sorting bays",
		gear: [
			[11, 4, ".kkkkkkkkk/kbbbbbbbbbk/.kbkkskkbk/.kbkkskkbk/..kbkskbk/...kbbbk/....kyk/.....k"],
			[4, 12, "..kk/.kbbk/kykbk/kykbk/.kkbbk/...kk", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			const x = 7 + Math.floor(f * 0.4);
			part(0, -beat);
			put(x, 10 - pulse, "yyy/yty/yyy");
			for (let i = 0; i < 6; i++) put(15 + Math.round(((x - 15) * i) / 6), 4 + i, "b");
		},
	}),
	character({
		name: "Sona",
		trait: "Sonar robot",
		personality: "Warm",
		signature: "Sonar return",
		colors: "525ba8 33326d 89fff2",
		face: 15,
		actions: "love dance wave",
		tap: "love",
		badge: "yyyy/y..y",
		design: "Twin transducers",
		motion: "A pulse travels outward and returns from a wall",
		gear: [
			[12, 5, "....k/..kkukk/.kbbubbk/kbubububk/kbubububk/.kbbubbk/..kkkkk"],
			[3, 9, ".k/kyk/kttk/.ktk/..ktk/...ktk/....ktk/.....k", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, 0);
			const x = Math.round(11 * Math.abs(Math.sin(f * 0.081)));
			put(16 + x, 5, "u/.m/.m/u");
			put(29, 4, "b/b/b/b/b/b");
			put(11, 7 + beat, "mm/um");
		},
	}),
	character({
		name: "Rove",
		trait: "Warehouse carrier",
		personality: "Daring",
		signature: "Rove’s box carry",
		colors: "ffa626 8b592a ffdca1",
		face: 12,
		actions: "shake hop proud",
		tap: "excited",
		badge: ".yy./y..y",
		design: "Cargo platform",
		motion: "Tosses a box over the crest",
		gear: [
			[11, 4, "...kkkk/..kttttk/..ktlltk/.kkttttkk/kssssssssk/kyyssssyyk/.kbbkkbbk/..kk..kk"],
			[5, 14, "..kk/.kbbk/kbybk/.kbbk/..kk", true],
			[7, 11, "awwaaawwa/.ddaaadd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), -Math.floor(pulse / 2));
			put(2 + Math.floor(f * 0.64), 11 - Math.round(10 * Math.sin(f * 0.08)), "tyt/ttt/yyy");
			put(3 + Math.floor(f * 0.58), 12 - Math.round(9 * Math.sin(f * 0.08)), "yy");
		},
	}),
	character({
		name: "Vac",
		trait: "Vacuum robot",
		personality: "Careful",
		signature: "Clean pass",
		colors: "9974da 573f86 ffdca1",
		face: 8,
		actions: "inspect type look",
		tap: "shy",
		badge: "yy../..yy",
		design: "Brush disk",
		motion: "Sweeps across the floor and clears a trail of dust",
		gear: [
			[11, 5, "..kkkkkkk/.ksssssssk/ksbbbbbbsk/ksbbuubbsk/.ksssssssk/..kbkkbkkbk/...k..k..k"],
			[4, 9, "....k/...ktk/..ktk/.kbtk/kwwk/kwk/.k", true],
			[7, 11, "aayyyaaaa/..ddyyddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.floor(f * 0.4) - 7, 0);
			for (let i = Math.floor(f / 3); i < 13; i++) put(8 + i, 12 + (i % 2), "t");
			put(11 + Math.floor(f * 0.4), 10 + beat, "b.b.b");
		},
	}),
	character({
		name: "Gimbal",
		trait: "Stabilizer robot",
		personality: "Agile",
		signature: "Gimbal’s eye spin",
		colors: "7792ac 464e6f c3ff92",
		face: 2,
		actions: "hop stretch catch",
		tap: "dance",
		badge: "y.y./.y.y",
		design: "Camera gimbal",
		motion: "Traces a spiral with an eye at its tip",
		gear: [
			[
				11,
				4,
				"..kkkkkkk/.kbbbbbbbk/kbkkssskkbk/kbksuuuskbk/kbkkssskkbk/.kbbbbbbbk/..kksskkk/....kk",
			],
			[5, 8, "..kk/.kbbk/kbahk/.kbbk/..kbk/...k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.2)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) {
				const t = f * 0.3 - i * 0.62;
				put(
					14 + Math.round((4 + pulse) * Math.cos(t)),
					6 + Math.round(5 * Math.sin(t)),
					i ? "w" : "www/yky",
				);
			}
		},
	}),
	character({
		name: "Biped",
		trait: "Biped walker",
		personality: "Bold",
		signature: "Biped walker stomp",
		colors: "b5c6cc 65697f f8faff",
		face: 8,
		actions: "proud shake walk",
		tap: "excited",
		badge: "yyy./.yyy",
		design: "Servo feet",
		motion: "Strikes down with a print and sends out sparks",
		gear: [
			[11, 5, "..kk..kk/.kbbkkbbk/.ksbkksbk/.ksbkksbk/.kbbkkbbkk/kbbbkkbbbbk/.kkk..kkkk"],
			[3, 10, "...k/..kak/..kak/.kakak/.kakkak/kak.kak/kak.kak/.k...k", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.29)), Math.round(Math.sin(f * 0.38)));
			const y = Math.min(9, f % 17);
			put(14, y, "w.w/.w");
			if (y > 6) put(6 + beat, 10 - (f % 4), "w.w/..w", true);
		},
	}),
	character({
		name: "Pneu",
		trait: "Soft robot",
		personality: "Gentle",
		signature: "Soft robot swell",
		colors: "ff8cae 8b4b70 c3ff92",
		face: 14,
		actions: "love wave nod",
		tap: "love",
		badge: ".y../yyy.",
		design: "Flex bellows",
		motion: "Puffs out two bubble shapes",
		gear: [
			[13, 3, "..kk/.kmmk/..kuuk/..kmmk/.kuuk/..kmmk/..kuuk/.kmmk/..kk"],
			[4, 10, "..kkk/.kaaak/kakkak/kakaak/kaaak/.kaaak/..kaak/...kk", true],
			[7, 11, "ayayayaya/dddkkkddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(11 - pulse * 2, 11 - pulse + beat, ".uu/uh.u/.uu", true);
			put(6 - pulse, 7 - pulse - beat, "u.u/.u", true);
		},
	}),
	character({
		name: "Surg",
		trait: "Surgical robot",
		personality: "Curious",
		signature: "Surgical robot probe",
		colors: "61dabe 3a7378 ffdca1",
		face: 7,
		actions: "inspect look nod",
		tap: "wink",
		badge: ".y.y/y.y.",
		design: "Mint arms crest with pin details",
		motion: "Follows a cross from side to side",
		gear: [
			[
				10,
				5,
				".kk......kk/kahk....khak/.kaak..kaak/..kaakkaak/.kyak..kayk/kaak....kaak/.kk......kk",
			],
			[4, 5, "/.k.k/kwkk/.kbkk/.kbbk/..kbk/..kaak/...kk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.13)), -Math.floor(pulse / 2));
			put(15 + Math.round(11 * Math.sin(f * 0.35)), 7 + beat, ".r/rrr/.r");
			put(10, 10, "r".repeat(1 + pulse * 2));
		},
	}),
	character({
		name: "Crawler",
		trait: "Inspection crawler",
		personality: "Observant",
		signature: "Crawler’s bolt scan",
		colors: "7263d2 433682 89fff2",
		face: 4,
		actions: "look nod inspect",
		tap: "shy",
		badge: ".yy./.yy.",
		design: "Camera tracks",
		motion: "Sweeps a beam across a bolt",
		gear: [
			[11, 5, "...kkkk/..kbbbbk/.ksuubbsk/kssssssssk/kbbbyybbbk/.kssssssk/..kkkkkk"],
			[5, 9, ".kkk/kbbbk/kbkbk/kbbbk/kbkbk/kbbbk/.kkk", true],
			[7, 11, "aakkkkaaa/ddd...ddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.18)), -beat);
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "y/y/y/y/y/y/y/y");
			put(x - 2, 5 + beat, ".y/yy/y");
		},
	}),
	character({
		name: "Assist",
		trait: "Assistive exoskeleton",
		personality: "Methodical",
		signature: "Assist’s bar lift",
		colors: "537be8 33438d 89fff2",
		face: 9,
		actions: "debug nod type",
		tap: "wink",
		badge: "y.y./yyyy",
		design: "Jointed frame",
		motion: "Raises three bar shapes in staggered columns",
		gear: [
			[12, 4, ".k.....k/kbk...kbk/kbbkkkbbk/.ksbbbsk/.kbkkkbk/kbsk.ksbk/.kbk.kbk/..k...k"],
			[4, 7, "..kk/.kaak/kaaak/klaak/klalak/kaddak/.kddk/..kk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(Math.sin(f * 0.17)), -beat);
			for (let i = 0; i < 3; i++)
				put(6 + 7 * i + beat, 11 - ((f + i * 5) % 12), i === 1 ? "bbbb/wwww" : "w/w");
		},
	}),
	character({
		name: "Swarmy",
		trait: "Robot swarm",
		personality: "Inventive",
		signature: "Formation change",
		colors: "ffc745 8b693a c3ff92",
		face: 1,
		actions: "type debug inspect",
		tap: "wink",
		badge: "y..y/yyyy",
		design: "Microbots",
		motion: "Six robots fan out then close ranks",
		gear: [
			[10, 5, "...kk..kk/..kmmkkmmk/.kkbbkkbbkk/kmmkkmmkkmmk/kbbkkbbkkbbk/.kkmmkkmmkk/...kk..kk"],
			[3, 5, ".k/kyk/kttk/.ktk/..ktk/...ktk/....ktk/.....k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(beat, 0);
			for (let i = 0; i < 6; i++)
				put(15 + ((i % 3) - 1) * (pulse + 3), 4 + Math.floor(i / 3) * (pulse + 2), "mm/sb");
		},
	}),
	character({
		name: "Sorter",
		trait: "Sorting robot",
		personality: "Sprightly",
		signature: "Sorting robot split",
		colors: "67bf52 3e6541 f8faff",
		face: 11,
		actions: "dance wave hop",
		tap: "dance",
		badge: "yy.y/y.yy",
		design: "Grass chute crest with pipe details",
		motion: "Breaks a tile into two halves",
		gear: [
			[10, 5, ".kk......kk/kaak....kaak/.kaakkkkaak/..kaaaaaak/...kaaaak/...kddddk/....kkkk"],
			[5, 9, "..kk/.kbbk/kbbk/kbbk/kbaak/.kkk", true],
			[7, 11, "aaawwawww/.addaadd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, Math.round(Math.sin(f * 0.38)));
			put(12 - pulse * 2, 8 - beat, "ww/wu", true);
			for (let i = 0; i < 3; i++) put(13 - pulse * (i + 1), 9 + i + beat, "ww", true);
		},
	}),
	character({
		name: "Pathy",
		trait: "Line follower",
		personality: "Adventurous",
		signature: "Line follower trail",
		colors: "545976 343153 c3ff92",
		face: 4,
		actions: "hop walk look",
		tap: "wave",
		badge: "yy../yyy.",
		design: "Tracking sensors",
		motion: "Leaves a winding line trail",
		gear: [
			[11, 5, ".kkkkkkkkk/ksssssssssk/ksuusssuusk/ksuusssuusk/.kkkkwkkkk/....kwwwk/.....kkk"],
			[5, 10, "..kk/.kbbk/kbybk/.kbbk/..kk", true],
			[7, 11, "aakaaakaa/ddydddydd", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(Math.round(3 * Math.sin(f * 0.18)), Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++)
				put(
					2 + ((f + 6 * i) % 25),
					3 + Math.round(2 * Math.sin(f * 0.31 + i)) + 2 * i,
					i === 0 ? "mmm" : "mm",
				);
		},
	}),
	character({
		name: "Explo",
		trait: "Cave robot",
		personality: "Dreamy",
		signature: "Cave robot scan",
		colors: "cc9150 714e40 fff27c",
		face: 0,
		actions: "nap stretch yawn",
		tap: "shy",
		badge: ".yyy/..yy",
		design: "Headlamp tracks",
		motion: "Sweeps a beam across a gem",
		gear: [
			[12, 5, "...kk/..kyyk/.ksyyskk/kbsssssbk/kssmmmssk/.kbbkbbk/..kk.kk"],
			[5, 7, ".kkk/kbbbk/kbkbk/kbbbk/kbkbk/kbbbk/.kkk", true],
			[7, 11, "aaaaddaad/dddaaaddd", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.22)), beat);
			const x = 3 + Math.floor(f * 0.6);
			put(x, 2, "y/y/y/y/y/y/y/y");
			put(x - 2, 5 + beat, ".y/yhy/.y");
		},
	}),
	character({
		name: "Aqua",
		trait: "Underwater robot",
		personality: "Swift",
		signature: "Aqua’s bubble dive",
		colors: "34b9be 246278 ffdca1",
		face: 12,
		actions: "walk hop wink",
		tap: "excited",
		badge: "yyy./y.y.",
		design: "Teal tank crest with prop details",
		motion: "Ducks beneath a shower of bubble shapes",
		gear: [
			[10, 5, "...kkkkkk/..kbbbbbbk/.kaawwwaaak/kaaaawaaaaak/kaaaaaaaaaak/.kddddddddk/..kkkkkkkk"],
			[5, 10, "..k/.kak/kayak/.kak/..k", true],
			[7, 11, "aayayaaya/.dddddddd", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 4; i++) put(5 + 6 * i + beat, (f + i * 6) % 13, ".uu/uh.u/.uu");
		},
	}),
	character({
		name: "Sprayt",
		trait: "Paint robot",
		personality: "Proud",
		signature: "Paint robot spray",
		colors: "fe893c 8b4a36 c3ff92",
		face: 7,
		actions: "proud wave stretch",
		tap: "wave",
		badge: ".y.y/.yyy",
		design: "Orange arm crest with hose details",
		motion: "Sends paint shapes over two splashing arcs",
		gear: [
			[
				10,
				4,
				"........kk/...kkkkkaak/..kaaaaaayak/.kayyaakkaak/..kaakk..kk/.kkaakk/kaaaaaak/.kkkkkk",
			],
			[4, 12, "..kk/.kbbk/kbkkbk/kbkkbk/.kbkk/..k", true],
			[7, 11, "aaaaaakkk/yyyddd", true],
		],
		moving: 0,
		lift: (f) => Math.round(Math.sin((f * Math.PI) / 39)),
		animate({ f, pulse, put, part }) {
			part(Math.round(Math.sin(f * 0.14)), Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const t = (f + 7 * i) % 16;
				put(
					10 - Math.floor(t * 0.6),
					10 - Math.round((6 + i) * Math.sin(t * 0.2)),
					i === 1 ? "mr/yp" : "m",
					true,
				);
			}
		},
	}),
];
