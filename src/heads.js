import { layeredSignature } from "./signatures.js";

const layeredShell = [
	7,
	10,
	"..k14/.kh14k/kha14dk/ka15dk/kak14dk/kaks12kdk/kak14dk/kak14dk/kak14dk/kak14dk/kak14dk/kak14dk/kda14dk/.kd14k/..k14",
];

const roundShell = [
	7,
	10,
	".5k4/...kkh4/..kha5/.kha6/.kak6/kaks6/kak7/kak7/kak7/kak7/.kak6/.kak6/..kda5/...kd5/.4k5",
	true,
];

const layeredHeads = Object.create(null);

export function registerLayeredHead(name, head) {
	layeredHeads[name] = head;
}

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
			o: "#ff7335",
			v: "#b49aff",
			m: "#68f6e2",
			g: "#59b976",
			t: "#995b46",
			l: "#ffd69d",
			u: "#70baff",
		};
		const faces = [
			layered.neutral,
			"......../cc....cc/......../...cc...",
			".c....c./c.c..c.c/......../..c..c../...cc...",
			layered.neutral,
		];
		function put(x, y, pattern, mirror = false) {
			let col = x;
			for (let i = 0; i < pattern.length; i++) {
				const key = pattern[i];
				if (key === "/") {
					y++;
					col = x;
					continue;
				}
				let count = 1;
				if (pattern[i + 1] >= "0" && pattern[i + 1] <= "9") {
					count = 0;
					while (pattern[i + 1] >= "0" && pattern[i + 1] <= "9") {
						count = count * 10 + Number(pattern[++i]);
					}
				}
				if (key !== ".") {
					ctx.fillStyle = palette[key];
					ctx.fillRect(col, y, count, 1);
					if (mirror) ctx.fillRect(32 - col - count, y, count, 1);
				}
				col += count;
			}
		}
		const active = frame === 3 && time > 0 && time < 39;
		const shellSpec =
			layered.shell === "round" || layered.shell === 1 || layered.shell === roundShell
				? roundShell
				: layeredShell;
		put(...shellSpec);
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
