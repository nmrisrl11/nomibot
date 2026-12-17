import { layeredSignature } from "./signatures.js";

const layeredShell =
	"..kkkkkkkkkkkkkk../.khhhhhhhhhhhhhhk./khaaaaaaaaaaaaaadk/kaaaaaaaaaaaaaaadk/kakkkkkkkkkkkkkkdk/kaksssssssssssskdk/kakkkkkkkkkkkkkkdk/kakkkkkkkkkkkkkkdk/kakkkkkkkkkkkkkkdk/kakkkkkkkkkkkkkkdk/kakkkkkkkkkkkkkkdk/kakkkkkkkkkkkkkkdk/kdaaaaaaaaaaaaaadk/.kddddddddddddddk./..kkkkkkkkkkkkkk..";

const layeredHeads = {
	Crown: {
		neutral: "ccc..ccc/.c....c./.c....c./......../..cccc..",
		moving: 0,
		gear: [
			[
				6,
				3,
				".........kk/k.......kppk.......k/kyk.....kyyk.....kyk/khykk..kyyyyk..kkyyk/khyyykkyaaaaykkyyydk/.khyyyyyyyyyyyyyydk/.kyyyypyyppyypyyydk/.kdddddddddddddddk/.kkkkkkkkkkkkkkkkkk",
			],
			[5, 14, ".kkk/kyyk/kppk/kyyk/.kk/.k/.k/kpk/.k", true],
			[9, 22, "kyyykyyykyyyyk/.kddkppkdddk/..kkkkkkkkk"],
		],
	},
	Folio: {
		neutral: "ccc..ccc/c......c/cc....cc/......../...cc...",
		moving: 1,
		gear: [
			[3, 5, ".kkkk/khwwkkk/kwbbwwkkk/khwwbbwwkkk/kwbbwwbbwwkkk/kwwwwwwwwwwbk/kkkkkkkkkkkkk", true],
			[
				3,
				11,
				"kkkky/khadk/kyyyk/kaddk/kaddk/kaddk/kaddk/kaddk/kaddk/kyyyk/kaadk/kdddk/kkkkk",
				true,
			],
			[21, 20, "kpppk/kprrk/kprrk/kprrk/kpkrk/kk.kk"],
		],
	},
	Hex: {
		neutral: ".c....c./ccc..ccc/.c....c./......../...cc...",
		gear: [
			[
				5,
				3,
				"............kkkkkk/..........kkhaaaadk/.........khaaddkkk/........khaaadk/.......khaaaaadk/......khaaaaaaadk/.....khaaaaayaaadk/....kdddddyyydddddk/...kyyyyyyyyyyyyyyyk/.kkhaaaaaaaaaaaaaaddkk/khaaaaaaaaaaaaaaaaaaddk/kkkkkkkkkkkkkkkkkkkkkkk",
			],
			[
				25,
				12,
				"..k../.kck./kchck/.kck./kkykk/.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kyk./.ksk./.kkk.",
			],
			[22, 26, ".kkkk/kwwbbk/.kkkk"],
		],
	},
	Prism: {
		neutral: "..c..c../.c....c./c......c/......../...cc...",
		moving: 0,
		gear: [
			[12, 1, "...kk/..khck/.khccdk/khcccddk/.kacddk/..kadk/...kk"],
			[2, 8, ".k/kck/khak/khaak/khaadk/.kaaddk/.khaadk/..kaadk/..kaddk/..kddk/...kk", true],
			[5, 17, "kkkk/khak/kadk/kddk/.kdk/..kk", true],
			[12, 10, "kkkyykkk/.kyccyk/..kyyk/...kk"],
		],
	},
	Rune: {
		neutral: "c......c/ccc..ccc/.c....c./......../...cc...",
		gear: [
			[14, 3, "..kkkkkk/.kppppprk/kprrkkkrk/krrk...kk/kyyk/kkkk"],
			[7, 8, "......kkkkkk....../...kkkhhaaaakkk.../.kkhhaaaaaaaaaddkk/khhaaaaayyaaaaaaddk"],
			[6, 12, "kkkkkkkkkkkkkkkkkkkk/khhaaaaadyydaaaaaadk/kkkkkkkkkkkkkkkkkkkk"],
			[5, 15, ".kkk/kyak/kddk/.kak/.kak/.kkk"],
			[23, 15, "kkk./kayk/kddk/kak./kak./kkk."],
			[10, 22, "kaakakakakkd/.kddddddddk./..kkkkkkkk.."],
		],
	},
	Veil: {
		neutral: "cc....cc/c......c/......../...cc.../..c..c..",
		gear: [
			[
				6,
				5,
				".......kkkkkk/.....kkhaaaadkk/...kkhaaaaaaaadkk/..khaaaaaaadaaaadk/.khaaaaadddddaaadk/khhaaddkkkkkkddaadk/kaaddkk......kkdddk/kadkk..........kkdk",
			],
			[
				4,
				11,
				".kkkk/khaad/kadkk/kadk/kadk/kadk/kadk/kadk/kadk/kaadk/kaaadk/kadaadk/kdkkadk/kk..kdk/....kk",
				true,
			],
			[10, 22, "kaadkkddkkad/.kddkaadkdk/..kkkddkkk/.....kk"],
		],
	},
	Crema: {
		neutral: "cc....cc/cc....cc/......../.c....c./..cccc..",
		gear: [
			[
				9,
				4,
				".kkkkkkkkkk/khwwwwwwwwkkk/kwdddddddwk.wk/.kwwwwwwbkkk/..kbbbbbk/.kkkkkkkkkk/khhhhhhhhhhk",
			],
			[5, 12, "kkkk/kwbk/kssk/kyyk/kkkk"],
			[24, 13, "kkkkk/kbbbk/kkksk/...kbk/...kbk/...ksk/...ksk/...ksk/...kbk/...kkk"],
			[3, 20, "kkkkkkkk/kssssssk/kkkkkkkk"],
			[10, 22, "kbbbbbbbbbbk/.kskskskskk/..kkkkkkkk"],
		],
	},
	Dial: {
		neutral: "cc.....c/cc....cc/cc.....c/......../..cccc..",
		gear: [
			[4, 1, "kk/kbk/.kbk/..kbk/...kbk/....kbk/.....kbk/......kbk/.......kbk/........kk"],
			[15, 6, ".kkkkkkkkk/khbbbbbbbwk/kbk.....kbk/kbk.....kbk/kkk.....kkk"],
			[4, 13, "kkkkk/kbabk/ksssk/kaadk/ksssk/kaadk/ksssk/kbbbk/kkkkk", true],
			[10, 12, "kyyyyypyyyyk/kkkkkkkkkkkk"],
			[10, 22, "kyyksssskyyk"],
		],
	},
	Slot: {
		neutral: ".c...cc./ccc..cc./.c....../......../...cc...",
		moving: 0,
		gear: [
			[
				10,
				5,
				".kkkkkkkkkk./khhhhhhhhhhk/kwddddddddwk/kwdyyyyyydwk/kwddddddddwk/kbbbbbbbbbbk/kkkkkkkkkkkk",
			],
			[5, 12, "kkk/kak/kak/kak/kak/kak/kak/kak/kak/kdk/kkk"],
			[24, 12, "kkk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kdk/kkk"],
			[
				6,
				21,
				"kaakaaaaaaaaaaaaaadk/kakkkaassssaaaakaadk/kdakdddddddddkdddddk/.kkkkkkkkkkkkkkkkkk.",
			],
		],
	},
	Snap: {
		neutral: ".cc..cc./c..c.cc./.cc..cc./......../...cc...",
		gear: [
			[8, 7, "..........kkkkkk/..kkkkkk..kwhhwk/.khaaaadk.kbbbbk/kkkkkkkkkkkkkkkk"],
			[5, 12, ".kkk/kbbk/ksbk/ksbk/ksbk/ksbk/ksbk/kssk/.kkk"],
			[
				21,
				14,
				"..kkkkk../.khhbbbk./khbsssbak/kbskccsdk/kbskcksdk/kbskkksdk/kabsssbdk/.kaddddk./..kkkkk..",
			],
			[9, 12, "pp.kkkkkkk"],
		],
	},
	Spool: {
		neutral: ".c....c./c.c..c.c/.c....c./......../..cccc..",
		gear: [
			[6, 3, "..kkkkk/.khwwwbk/khakkwabk/kwkcykawk/kwbykkadk/.kawwbdk/..kdddk/..kkkkk", true],
			[8, 10, "kbyyyyyyyyyyyybk/kssskssssssksssk"],
			[5, 12, "kkk/kbk/kdk/kdk/kbk/kkk", true],
			[9, 21, ".kkkkkkkkkkkk/kwwksssssskwbk/kbbkkyyyykkbbk/.kkkkkkkkkkkk"],
		],
	},
	Toast: {
		neutral: ".c....c./c.c..c.c/......../c......c/.cccccc.",
		moving: 0,
		gear: [
			[7, 4, ".kkkkkk/kyaaaayk/kawwwwak/.kawwak/.kawwak/.kawwak/kkkkkkkk", true],
			[6, 10, "kkkkkkkkkkkkkkkkkkkk/khbbbbbbbbbbbbbbbbwk/kkkkkkkkkkkkkkkkkkkk"],
			[24, 14, "kkk/kbk/kbk/kbkkkk/kbaadk/kbkkkk/kbk/kkk"],
			[7, 21, "kwppkwyyyyyyyyywbk"],
		],
	},
	Flare: {
		neutral: "c......c/.c....c./..c..c../......../..cccc..",
		gear: [
			[11, 3, "....kk/...khak/..khaadk/.khaaaadk/khaaaaaadk/kwbbbbbbwk/kkkkkkkkkk"],
			[
				1,
				10,
				"...kk/..khak/.khaadk/.kwwwwk/.kwbbwk/.kwbbwk/.kwbbwk/.kwbbwk/.kwbbwk/.kaddak/khaddak/kaaddak/kaddddk/kkkkkkk/.ksssk/kyyyyyk/.kkykk/...k",
				true,
			],
			[10, 12, "kkppppppppkk"],
		],
	},
	Hatch: {
		neutral: "cc....cc/c......c/cc....cc/...cc.../...cc...",
		moving: 3,
		gear: [
			[
				5,
				5,
				".......kkkkkkkk/.....kkhhhhhhhwkk/....khwwwwwwwwwwbk/...khwwbbbbbbbbwwbk/..khwbbyyyyyyyybbwbk/.khwbyykkkkkkkkyybwbk/.kwbykk........kkybwk/kwbyk............kybwk",
			],
			[4, 12, ".kkkk/kwhbk/kwbk/kpbk/kpbk/kpbk/kwbk/kwbk/.kwbk/..kbk/..kkk", true],
			[7, 22, ".kwwbbbbbbbbbbwwk/..khwwwwwwwwwwbk/...kbbbbbbbbbbk/....kkkkkkkkkk"],
			[
				22,
				20,
				"....kkkk/...kyyyyk/...kyk.kyk/...kyk.kyk/...kyk.kyk/....k..kyk/.......kyk/kkkk..kyk/kyyykkyk/.kkyyyk/...kkk",
			],
		],
	},
	Lander: {
		neutral: "ccc..ccc/cc....cc/......../...cc.../..c..c..",
		moving: 3,
		gear: [
			[9, 2, "kk/kykkkkkk/kykpppppkk/kykwwwwwwk/kykpppppkk/kykkkkkk/kyk/kyk/kkk"],
			[
				6,
				8,
				"......kkkkkkkk/....kkhhaaaaadkk/..kkhhaaaaaaaaddkk/.khhaaaaaaaaaaaaddk/khhyyyyaaaayyyyyydk/kkkkkkkkkkkkkkkkkkkk",
			],
			[4, 17, ".kkkk/khadk/kaddk/kyyyk/kaddk/kdddk/kkkkk", true],
			[1, 23, "....kkk/...kyyk/...kbk/..kbk/..kyk/.kbk/.kyk/kkkkkk/kbbbbk/kkkkkk", true],
		],
	},
	Relay: {
		neutral: ".c....c./c.c..c.c/.c....c./......../...cc...",
		moving: 1,
		gear: [
			[8, 3, "k......kk/kwk...kyk/kwwk.ksk./.kbwksk../..kbbbk../...kkkkk./.....ksk./.....ksk."],
			[
				0,
				13,
				"kkkkkk/kahkak/kddkdk/kddkdk/kkkkkk/kadkak/kddkdk/kddkdk/kkkkkk/kadkak/kddkdk/kddkdk/kkkkkk",
				true,
			],
			[5, 18, "kkk/kyk/kkk", true],
		],
	},
	Scout: {
		neutral: "cc....cc/cc....cc/cc....cc/......../..cccc..",
		moving: 0,
		gear: [
			[
				15,
				2,
				".kkkkkkkkkk./kwhhhhhhhhwk/kwkcckkcckbk/kbkckkkckkbk/.kkkkkkkkkk./....ksk...../....kbk...../....ksk...../....kbk.....",
			],
			[6, 11, ".kkkkkkkkkkkkkkkkkk./khwwwwwwwwwwwwwwwwbk/kkkkkkkkkkkkkkkkkkkk"],
			[4, 16, "kkk/kak/kak/kdk/kkk", true],
			[
				5,
				28,
				".kkkkk........kkkkk./ksbsbsk......ksbsbsk/kbskbbk......kbskbbk/ksbsbsk......ksbsbsk/.kkkkk........kkkkk.",
			],
		],
	},
	Zenith: {
		neutral: "c.....c./cc...ccc/c.....c./......../...cc...",
		moving: 0,
		gear: [
			[
				4,
				3,
				"...............kkkkkk/...........kkkkkhhcck/.......kkkkhaadkcccck/...kkkkhaadkaaakcccdk/kkkhaadkaaakdddkddsdk/kbbkaaakdddkkkkkkkkkk/ksskdddkkkk/.kkkkkk...kbk/..........kbk",
			],
			[5, 14, ".kkk/kabk/kddk/kbbk/kddk/.kkk", true],
			[8, 22, "kdddyyskskyydddk"],
		],
	},
};

export function hasAnimatedHead(name) {
	return Boolean(layeredHeads[name]);
}

export function headFor(character, frame, time = 12) {
	const layered = layeredHeads[character.name];
	let canvas = character.heads[frame];
	if (canvas && !(layered && frame === 3)) return canvas;
	if (!canvas) {
		canvas = document.createElement("canvas");
		canvas.width = 32;
		canvas.height = 36;
	}
	const { name, accent: a, shade: d, eyes: e } = character;
	const ctx = canvas.getContext("2d");
	if (layered) {
		ctx.clearRect(0, 0, 32, 36);
		const palette = {
			k: "#202034",
			s: "#494761",
			b: "#9998b5",
			w: "#fff3d9",
			h: "#fffef2",
			y: "#ffcf57",
			p: "#ff6279",
			r: "#ac304d",
			a,
			d,
			c: e,
		};
		const faces = [
			layered.neutral,
			"......../cc....cc/......../...cc...",
			".c....c./c.c..c.c/......../..c..c../...cc...",
			layered.neutral,
		];
		function put(x, y, pattern, mirror = false) {
			let col = x;
			for (const key of pattern) {
				if (key === "/") {
					y++;
					col = x;
					continue;
				}
				if (key !== ".") {
					ctx.fillStyle = palette[key];
					ctx.fillRect(col, y, 1, 1);
					if (mirror) ctx.fillRect(31 - col, y, 1, 1);
				}
				col++;
			}
		}
		const active = frame === 3 && time > 0 && time < 39;
		put(7, 10, layeredShell);
		layered.gear.forEach((layer, index) => {
			if (!active || index !== layered.moving) put(...layer);
		});
		if (faces[frame]) put(12, 16, faces[frame]);
		if (active) {
			const part = (dx, dy) => {
				const [x, y, pattern, mirror] = layered.gear[layered.moving ?? 0];
				put(x + dx, y + dy, pattern, mirror);
			};
			layeredSignature(name, {
				f: time,
				pulse: Math.round(4 * Math.sin((time * Math.PI) / 39)),
				beat: Math.floor(time / 4) % 2,
				put,
				part,
			});
		}
		return (character.heads[frame] = canvas);
	}
	const ink = "#202034";
	const palette = {
		k: ink,
		s: "#494761",
		b: "#9998b5",
		w: "#fff3d9",
		h: "#fffef2",
		p: "#ff8ca6",
		y: "#ffcf57",
		r: "#ff453f",
		g: "#67f5bf",
		c: "#3debf6",
		v: "#e670ff",
		a,
		d,
		e,
	};
	ctx.clearRect(0, 0, 32, 36);
	// Stamp layers with a one-pixel contour, preserving holes in irregular silhouettes.
	function put(x, y, pattern, outline = false) {
		const rows = pattern.split("/");
		for (const border of outline ? [true, false] : [false]) {
			for (let i = 0; i < rows.length; i++)
				for (let j = 0; j < rows[i].length; j++) {
					const key = rows[i][j];
					if (key === ".") continue;
					ctx.fillStyle = border ? ink : palette[key];
					const u = 16 + x + j,
						t = 33 + y + i;
					if (border) {
						ctx.fillRect(u - 1, t, 3, 1);
						ctx.fillRect(u, t - 1, 1, 3);
					} else ctx.fillRect(u, t, 1, 1);
				}
		}
	}
	const tile = (x, y, pattern) => put(x, y, pattern, true);
	const pair = (x, y, pattern) => {
		tile(x, y, pattern);
		const flip = pattern
			.split("/")
			.map((row) => [...row].reverse().join(""))
			.join("/");
		tile(-x - pattern.split("/")[0].length, y, flip);
	};
	const round = (x, y, width, height, r, fill) => {
		for (let i = 0; i < height; i++) {
			const cut = Math.max(0, r - Math.min(i, height - 1 - i));
			put(x + cut, y + i, fill.repeat(width - cut * 2));
		}
	};
	const shell = (width, height, r, top = -21, base = "a") => {
		const x = -width / 2;
		round(x - 1, top - 1, width + 2, height + 2, r + 1, "k");
		round(x, top, width, height, r, "d");
		round(x, top, width - 1, height - 2, r, base);
		put(x + r, top, "h".repeat(Math.max(2, width - 2 * r - 3)));
		put(x + 1, top + r, "h/h");
	};
	const visor = (width = 14, top = -18, r = 2) => {
		round(-width / 2, top, width, 9, r, "k");
		put(-width / 2 + r, top, "s".repeat(width - 2 * r));
	};
	switch (name) {
		case "Pixel":
			tile(
				-9,
				-22,
				"..aaaaa....aaaaa../.ahhaaad..ahhaaad./ahaaaaaaddaaaaaaad/aaaaaaaaaaaaaaaaad/daaaaaaaaaaaaaaadd/.daaaaaaaaaaaaadd./..daaaaaaaaaaadd../...daaaaaaaaadd.../....daaaaaaadd..../.....daaaaadd...../......daaadd....../.......dadd......./........dd........",
			);
			put(
				-7,
				-19,
				".kkkkk..kkkkk./kkkkkkkkkkkkkk/kkkkkkkkkkkkkk/kkkkkkkkkkkkkk/.kkkkkkkkkkkk./..kkkkkkkkkk../...kkkkkkkk.../....kkkkkk..../.....kkkk.....",
			);
			tile(7, -25, "aa/ad");
			tile(10, -28, "a");
			break;
		case "Byte":
			shell(18, 15, 5, -23);
			visor(16, -19, 2);
			ctx.clearRect(19, 8, 8, 3);
			ctx.clearRect(22, 11, 5, 2);
			put(2, -23, "k..../dk.../.kkk./...kk");
			put(-5, -20, "c.c.c.c.c");
			put(5, -21, "aak");
			tile(-11, -17, ".wa/haa/waa/bad/.dd");
			put(-10, -16, "c/c");
			break;
		case "Sprite":
			pair(-12, -21, ".gg./ghhg/ghgg/.ggg/..gg/.ggg/ghgg/.ggg/..g.");
			shell(14, 13, 4, -22);
			visor(12, -19);
			tile(-6, -28, "haa......../ahaa...aah./.adaa.aaad./...dadad.../.....d...../.....d.....");
			break;
		case "Glitch":
			tile(
				-11,
				-26,
				"................aa/..............aad./............aaad../..........aaaad.../........aaaaad..aa/......ahaaaadaaad./....ahaaaaaaaadd../...aaaaaaaaaadd.../..daaakkkkkkkkkka./.daakkkkkkkkkkkkd./.dkkkkkkkkkkkkkkd./akkkkkkkkkkkkkkkd./.dkkkkkkkkkkkkkkd./..kkkkkkkkkkkkkd../.adkkkkkkkkkkkd.../da.dkkkdkkkdkd..../....dad.dad.d...../.....d...d........",
			);
			put(-6, -17, "kkkkkkkkkkk/kkkkkkkkkkk/kkkkkkkkkkk");
			put(5, -20, ".cccccc/.kkkk/aaaa..vvv/..pppppp/..kkk/cccccc/..vvv");
			put(-13, -14, "vvv/..c");
			break;
		case "Cache":
			shell(18, 14, 2);
			visor(18, -17, 1);
			tile(
				-9,
				-22,
				"..wwwwwwwwwwww../.haaaaaaaaaaaaaa./haaawwwwwwwwaaaaaa/aaaabaaaaaabaaaadd/daaaawwwwwwaaaaddd/.dddddddddddddddd.",
			);
			put(-8, -10, "aaaaaaaaaaaaaaad/.dddddddddddddd.");
			put(5, -10, "c");
			break;
		case "Patch":
			shell(16, 13, 3);
			visor();
			pair(-10, -17, ".a/ha/ad/ad/.d");
			tile(
				-5,
				-25,
				".ww.....wa/waaa...waa/.waaa.waa./..waaaaa../...waaad../..waaaadd./.waa..aadd/..d....dd.",
			);
			put(-4, -23, "d.....d/..d..d.");
			break;
		case "Voxel":
			pair(-11, -18, ".ww/wcc/wcc/wcc/wcc/bcc/.bb");
			shell(16, 13, 1);
			visor(14, -18, 1);
			put(-6, -22, "..wwwwwwwwwww/.whhhhhhhhhhwb/wwwbbbbbbbbbbb");
			put(5, -20, "bb/b./b.");
			break;
		case "Echo":
			shell(16, 14, 5, -22);
			visor(14, -19, 3);
			pair(-11, -18, ".aa/hda/ada/ada/ada/ada/.dd");
			put(-13, -18, ".y/y./y./y./.y");
			put(11, -18, "y./.y/.y/.y/y.");
			put(-1, -21, "ww");
			break;
		case "Kernel":
			for (const x of [-6, -2, 2, 5]) tile(x, -24, "ya/aa/dd");
			for (const y of [-19, -15, -11]) pair(-11, y, "yaa/add");
			shell(16, 14, 2, -21, "s");
			visor(14, -18, 2);
			tile(-2, -23, ".yyy./yhhaa/yhaaa/yaaad/.ddd.");
			break;
		case "Syntax":
			shell(16, 14, 4, -22, "s");
			visor(14, -18, 3);
			tile(-5, -23, "ssssssssss/skkkkkkkks/skkkkkkkks/skkkkkkkks/ssssssssss");
			put(-3, -22, "g...../.g..../g..ggg");
			pair(-10, -19, ".gaa/.ga./.ga./ga../.ga./.ga./.daa");
			break;
		case "Dash":
			tile(
				-10,
				-24,
				"..........aaaaaaa/.......ahhhhhha../.....aahhaaaa..../....ahhaaaad...../..ahaaaddddaaaaaa/.ahaaaaaaaaahhaa./.aaaaaaaaaahhaa../aaaaaawwwwwaaaad./aaawwwkkkkkkkkkd./awkkkkkkkkkkkkkd./kkkkkkkkkkkkkkkd./dkkkkkkkkkkkkkkd./.dkkkkkkkkkkkkdd./..dkkkkkkkkkkdd../...ddddddddddd.../....wwwwwww......",
			);
			tile(5, -17, ".www./waaaa/wayyd/wayyd/.aad.");
			put(8, -21, "..rrryy/......../.wwww/....../..ryyy/....../....../..rry");
			break;
		case "Orbit":
			shell(16, 15, 5, -24);
			visor(14, -20, 3);
			put(-5, -22, "dd....d/dd...../......dd");
			tile(
				-13,
				-18,
				"......................aaa/........................a/.......................ad/.....................aad./..................aaadd../..............aaaadd...../.........aaaaadd........./....aaaaadd............../.aaadd.................../aadd.....................",
			);
			tile(-12, -17, ".aa/a../a../a../.a./..a");
			put(-10, -11, "aa/dd");
			break;
		case "Proxy":
			pair(-10, -24, ".w../whw./wggw/wggg/wbgg/wbbg/bbbb");
			shell(16, 13, 4, -20, "b");
			visor(14, -18);
			pair(-10, -16, ".w/wg/bg/bd");
			put(-3, -20, "gkgkg");
			break;
		case "Vector":
			tile(
				-8,
				-24,
				"a/aaa/ahaad/ahkaaad/ahkkkaaad/ahkkkkkaaad/ahkkkkkkkaaad/ahkkkkkkkkkaaad/ahkkkkkkkkkkkaaad/ahkkkkkkkkkkkaaaaa/ahkkkkkkkkkaadd/ahkkkkkkkkad/ahkkkaakkkaa/ahkaaddaakkad/aaad....daaad/ad.......dad",
			);
			put(-6, -17, "kkkkkkkkk/kkkkkkkkkk/kkkkkkkkkk/kkkkkkkkk/kkkkkkkk");
			break;
		case "Bug":
			for (const x of [-6, 5]) {
				tile(x, -26, "aa/ad");
				put(x + (x < 0 ? 1 : 0), -24, "k/k/k");
			}
			shell(18, 14, 5, -22);
			visor(16, -18, 3);
			put(-1, -22, "k/k/k/k");
			put(-6, -21, ".kk......kk./.kk......kk.");
			put(-8, -18, "ak............ka/ak............ka");
			put(-7, -13, "a............a");
			put(-5, -19, "a........a");
			break;
		case "Flux":
			shell(16, 12, 4, -20);
			visor(12, -18, 3);
			pair(-10, -23, ".www/.www/.bbb/.aaa/aaad/aaad/aaad/daad/daad/.dad");
			put(-9, -22, "kk");
			put(7, -23, ".k./kkk/.k.");
			put(-5, -25, "s...s...../.c.c.c..s./..s...cc..");
			put(-4, -27, "..c.../.c.c.c/....c.");
			break;
	}
	const x = ["Dash", "Vector"].includes(name) ? -2 : 0;
	const y = name === "Orbit" ? -18 : name === "Dash" ? -15 : -16;
	const marks = {
		Pixel: "e.e..e.e/eee..eee/.e....e.",
		Byte: "eee...e./e.e..ee./e.e...e./eee..eee",
		Sprite: "ee....ee/eee..eee/.ee..ee.",
		Glitch: "p.p...c.c/.p.....c./c.c...p.p",
		Cache: "eee.eee.eee/..e...e...e/.e...e...e./eee.eee.eee",
		Patch: ".e....e./eee..eee/.e....e.",
		Voxel: ".eee..eee./e.e.ee.e.e/ee..eee..e/.eee..eee.",
		Echo: "....e..../..e.e.e../eeeeeeeee/..e.e.e../....e....",
		Kernel: "...e.../.e.e.e./e..e..e/e.....e/.eeeee.",
		Syntax: ".....e...../.e...e...e./e...e.....e/.e.e.....e./...e.......",
		Dash: "ee..ee../.ee..ee./..ee..ee/.ee..ee./ee..ee..",
		Orbit: "..e.....e../eeeee.eeeee/.eee...eee./.e.e...e.e.",
		Proxy: "..eee../.e...e./eeeeeee/eee.eee/eeeeeee",
		Vector: "eee..eee/.ee...ee/e.e..e.e",
		Bug: "ee....ee/ee....ee/......../ee....ee",
		Flux: "......e./eee..eee/......e.",
	};
	if (frame === 4) return (character.heads[frame] = canvas);
	if (frame === 3) {
		const mark = marks[name],
			width = mark.split("/")[0].length;
		put(x - Math.floor(width / 2), y, mark);
	} else {
		const eyes = frame === 1 ? ".../eee" : frame === 2 ? ".e./e.e" : null;
		for (const side of [-1, 1]) {
			const u = x + side * (name === "Vector" ? 2 : 3) - 1;
			if (eyes) put(u, y, eyes);
			else if (name === "Byte" && side === 1) put(u, y, ".e./e.e");
			else if (["Dash", "Glitch", "Vector"].includes(name))
				put(u, y, side < 0 ? "ee./.ee" : ".ee/ee.");
			else if (["Cache", "Syntax"].includes(name)) put(u, y, "e.e/.e.");
			else put(u, y, ["Voxel", "Byte", "Pixel"].includes(name) ? "he/ee/ee" : "he/ee");
		}
		if (!["Dash", "Vector"].includes(name)) {
			const mouth =
				frame === 2
					? "eeee/.ee."
					: frame === 1
						? "ee"
						: name === "Byte"
							? "hkhh/hkhh"
							: name === "Pixel" || name === "Voxel"
								? "eeee/.ee."
								: "e..e/.ee.";
			put(
				x - Math.floor(mouth.split("/")[0].length / 2),
				y + (frame === 0 && ["Byte", "Voxel", "Pixel"].includes(name) ? 4 : 3),
				mouth,
			);
		}
	}
	return (character.heads[frame] = canvas);
}
