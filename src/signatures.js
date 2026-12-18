const layeredSignatures = Object.create(null);

export function registerLayeredSignature(name, animate) {
	layeredSignatures[name] = animate;
}

export function signatureEffect(name, f, stamp) {
	if (f === 0 || f === 39) return;
	const t = f / 39,
		beat = Math.floor(f / 4) % 2;
	const pulse = Math.round(4 * Math.sin(t * Math.PI));
	const spark = [".c.", "chc", ".c."];
	const star = [".y.", "yhy", ".y."];
	const side = (x, y, rows) => {
		stamp(-x - rows[0].length, y, rows);
		stamp(x, y, rows);
	};
	switch (name) {
		case "Pixel":
			for (let i = 0; i < 3; i++) {
				const n = (f + i * 13) % 40;
				stamp(
					(i === 1 ? -11 : 9) + Math.round(Math.sin(n / 4) * 2),
					-9 - Math.floor(n / 2),
					n < 22 ? ["p.p", "ppp", ".p."] : [".p.", "p.p", ".p."],
				);
			}
			break;
		case "Byte":
			for (let i = 0; i < 4; i++)
				stamp(
					[-14, -10, 8, 12][i],
					-30 + ((f + i * 5) % 18),
					((f >> 3) + i) % 2 ? [".c", "cc", ".c"] : ["ccc", "c.c", "ccc"],
				);
			break;
		case "Sprite":
			side(10 + beat, -24 + beat, ["gg.", "ghg", ".gg"]);
			for (let i = 0; i < 3; i++) {
				const n = (f + i * 12) % 36;
				stamp(Math.round(12 * Math.sin(n / 6 + i)), -29 + Math.floor(n / 1.6), ["cg", "g."]);
			}
			break;
		case "Glitch":
			for (let i = 0; i < 4; i++)
				stamp(((i + beat) % 2 ? -14 : 7) + ((f + i) % 3), -23 + ((i * 5 + f * 3) % 16), [
					i % 2 ? "ppp.p" : "ccc.cc",
				]);
			break;
		case "Cache":
			for (let i = 0; i < 3; i++) {
				const n = (f + i * 13) % 40;
				stamp(9 + Math.floor(n / 12), -15 - Math.floor(n / 3), ["ccc", "..c", ".c.", "ccc"]);
			}
			stamp(-6, -26, [
				"ssssssssssss",
				"s" + "c".repeat(1 + Math.floor(f / 4)) + "s".repeat(10 - Math.floor(f / 4)),
				"ssssssssssss",
			]);
			break;
		case "Patch":
			stamp(9, -23, ["kkk.kk", "kww.kk", "k.w.kk", "kkk.kk", "kkkkkk"]);
			if (f > 14) stamp(10, -22, ["oooo", "oyyo", "oooo"]);
			if (f < 25)
				stamp(7 + Math.min(3, Math.floor(f / 4)), -11 - Math.min(9, Math.floor(f / 2)), [
					".h.",
					"hhh",
					".h.",
				]);
			else stamp(11, -26 - beat, star);
			break;
		case "Voxel": {
			const w = 1 + Math.abs(4 - (Math.floor(f / 2) % 9));
			const edge = "c".repeat(w + 2);
			const mid = "c" + ".".repeat(w) + "c";
			stamp(-Math.floor(w / 2) - 1, -31 + beat, [edge, mid, mid, mid, edge]);
			stamp(1 - Math.floor(w / 2), -29 + beat, [edge, mid, mid, mid, edge]);
			break;
		}
		case "Echo":
			for (let i = 0; i < 3; i++) {
				const h = 2 + Math.round(6 * Math.abs(Math.sin(i + f / 4)));
				side(10 + i * 2, -10 - h, Array(h).fill(i === 0 ? "y" : "o"));
			}
			break;
		case "Kernel":
			for (let i = 0; i < 5; i++) if (f >= i * 5) side(12, -10 - i * 3, ["yy", beat ? "oo" : "hh"]);
			if (f > 24) stamp(-2, -29 - beat, ["..h..", ".hyh.", "hyoyh", "..y.."]);
			break;
		case "Syntax":
			stamp(-11, -29, [
				"ssssssssssssssssssssss",
				"skkkkkkkkkkkkkkkkkkkks",
				"skkkkkkkkkkkkkkkkkkkks",
				"skkkkkkkkkkkkkkkkkkkks",
				"ssssssssssssssssssssss",
			]);
			for (const [i, rows] of [
				["..c", ".c.", "..c"],
				["..c", ".c.", "c.."],
				["c..", ".c.", "c.."],
			].entries())
				if (f > 4 + i * 7) stamp(-9 + 5 * i, -28, rows);
			if (beat) stamp(6, -26, ["hhh"]);
			break;
		case "Dash":
			for (let i = 0; i < 3; i++) stamp(-12, -17 + i * 4, [(i + beat) % 2 ? "yyy.rr" : "..ooo"]);
			break;
		case "Orbit":
			for (let i = 0; i < 3; i++) {
				const a = t * Math.PI * 2 + (i * Math.PI * 2) / 3;
				stamp(
					Math.round(Math.cos(a) * 13) - 1,
					-19 + Math.round(Math.sin(a) * 10),
					i === 0 ? star : spark,
				);
			}
			break;
		case "Proxy":
			side(12 - pulse, -20, ["ccc", "c..", "c..", "c..", "c..", "ccc"]);
			if (f >= 14 && f < 32)
				stamp(-3, -30, [
					"..ccc..",
					".c...c.",
					".c...c.",
					"ccccccc",
					"ccckccc",
					"ccckccc",
					"ccccccc",
				]);
			break;
		case "Vector": {
			const i = Math.floor(f / 5) % 4;
			stamp(
				[-2, 10, -2, -15][i],
				[-31, -19, -6, -19][i],
				[
					["..c..", ".ccc.", "ccccc", "..c.."],
					["..c..", "...c.", "ccccc", "...c.", "..c.."],
					["..c..", "ccccc", ".ccc.", "..c.."],
					["..c..", ".c...", "ccccc", ".c...", "..c.."],
				][i],
			);
			break;
		}
		case "Bug":
			side(9 + beat, -24 - Math.min(4, Math.floor(f / 5)), ["yy", "yy", "oo", "..", "oo"]);
			if (f > 24) stamp(-2, -28, ["....g", "...g.", "g.g..", ".g..."]);
			break;
		case "Flux":
			for (let i = 0; i < 3; i++) {
				const n = (f + 12 * i) % 36;
				side(13 - Math.floor(n / 3), -27 + Math.floor(n / 10), n > 27 ? spark : ["bb", "bh"]);
			}
			break;
	}
}

export function layeredSignature(name, ctx) {
	layeredSignatures[name]?.(ctx);
}
