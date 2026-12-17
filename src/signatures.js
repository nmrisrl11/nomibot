export function signatureEffect(name, f, stamp) {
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
			for (let i = 0; i < 3; i++) stamp(-15, -17 + i * 4, [(i + beat) % 2 ? "yyy.rr" : "..ooo"]);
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
			if (f > 24) stamp(-2, -30, ["....g", "...g.", "g.g..", ".g..."]);
			break;
		case "Flux":
			for (let i = 0; i < 3; i++) {
				const n = (f + 12 * i) % 36;
				side(13 - Math.floor(n / 3), -27 + Math.floor(n / 10), n > 27 ? spark : ["bb", "bh"]);
			}
			break;
	}
}

export function layeredSignature(name, { f, pulse, beat, put, part }) {
	switch (name) {
		case "Crown": {
			const rise = Math.floor(pulse / 2);
			part(0, -rise);
			put(8 + 6 * Math.floor(f / 13), 5 - rise, ".y./yhy/.y.");
			break;
		}
		case "Folio":
			part(-Math.min(3, pulse), 0);
			put(20 - pulse * 3, 21, "..y./.yyy/yyyy/.yyy/..y.");
			put(14 - pulse, 6, beat ? "hw/hw/hw/hw" : "wh/wh/wh/wh");
			break;
		case "Hex":
			if (f < 11) put(26, 25 - f, ".c./chc/.c.");
			else
				for (let i = 0; i < 3; i++)
					put(
						26 - i * Math.min(6, 3 + Math.floor((f - 11) / 3)),
						Math.max(1, 10 - Math.floor((f - 11) / 2)) + i,
						beat ? ".c./c.c/.c." : ".y./yhy/.y.",
					);
			break;
		case "Prism":
			if (beat) put(14, 1, ".kk./.ck./khck/khck/kcdk/.dk./.kk.");
			else part(0, 0);
			for (let i = 1; i <= pulse * 2; i++) {
				put(15 - i, 6 + Math.floor(i / 2), "c", true);
				put(15, 6 + i, "yy");
			}
			put(14 + (f % 3), 3, "h");
			break;
		case "Rune": {
			const depth = Math.min(6, pulse * 2);
			for (let i = 0; i < depth; i++) put(10, 16 + i, i % 2 ? "dddddddddddd" : "aaaaaaaaaaaa");
			if (depth === 6)
				put(
					13,
					16,
					beat ? "..hh../.h..h./h.hh.h/.h..h./..hh.." : "..yy../.y..y./y.yy.y/.y..y./..yy..",
				);
			break;
		}
		case "Veil":
			put(10, 16 + (f % 5), beat ? "s.s..bs..s.s" : "..bss..bss..");
			if (f > 7 && f < 33) put(12 + beat, 12, "cc...cc/cc...cc");
			break;
		case "Crema":
			put(12 + beat, 1, beat ? "w./.w/w." : ".w/w./.w");
			if (f > 9 && f < 35) put(15, 1, "p.p/ppp/.p.");
			break;
		case "Dial":
			put(11, 12, "yyyyyyyyyy");
			put(11 + pulse * 2, 11, "p/p/p");
			if (f > 10) put(24, 9 - Math.floor(f / 5), "..ccc/..c.c/..c../ccc../ccc..");
			break;
		case "Slot":
			part(0, f < 16 ? -Math.round(4 * Math.sin((f * Math.PI) / 16)) : 0);
			if (f >= 14 && f < 35) {
				put(11, 16, "kkkkkkkkkk/kkkkkkkkkk/kkkkkkkkkk/kkkkkkkkkk/kkkkkkkkkk");
				put(
					14,
					16,
					["ccc/..c/ccc/..c/ccc", "ccc/..c/ccc/c../ccc", ".c./cc./.c./.c./ccc"][
						Math.floor((f - 14) / 7)
					],
				);
			}
			break;
		case "Snap":
			if (f < 14) put(23, 17, "ssss/kkkk/ssss");
			if (f > 7)
				put(
					9 - Math.min(pulse * 2, 8),
					8 - Math.floor(pulse / 2),
					"kkkkkk/kwwwwk/kwyawk/kwaawk/kwwwwk/kkkkkk",
				);
			if (f === 8 || f === 9) put(20, 4, "..h../.hhh./hhhhh/.hhh./..h..");
			break;
		case "Spool":
			put(
				9,
				5,
				["h../.h./..h", ".h./.h./.h.", "..h/.h./h..", ".../hhh/..."][Math.floor(f / 2) % 4],
				true,
			);
			for (let i = 0; i < 9; i++)
				put(11 + i, 8 + Math.round(Math.sin((i * Math.PI) / 8) * pulse), "y");
			break;
		case "Toast": {
			const lift = Math.min(3, Math.floor(Math.min(f, 39 - f) / 3));
			part(0, -lift);
			if (lift > 1) put(9, 6 - lift, "k..k/.kk.", true);
			break;
		}
		case "Flare":
			put(beat ? 3 : 26, 27, "yyy/.p./.y.");
			if (pulse > 1) put(3, 28, ".h./.y./.p.", true);
			break;
		case "Hatch":
			part(0, -pulse);
			for (let i = 0; i < pulse * 3; i++) put(29, 23 - pulse - i, "y");
			put(27, f < 18 ? 2 + Math.floor(f / 4) : 17 - pulse * 3, ".bb./bkkb/.bb.");
			break;
		case "Lander":
			part(pulse > 2 ? -1 : 0, -Math.max(0, 3 - pulse));
			if (f > 9 && f < 32) put(11, 4, "ppppppp/wwwwwww/ppppppp");
			if (f > 14 && f < 26) put(0, 29, "b.b/.b.", true);
			break;
		case "Relay": {
			const fold = Math.max(0, 5 - Math.abs(10 - f));
			if (fold) {
				for (let i = 0; i < 13; i++)
					put(fold, 13 + i, (i % 4 ? "addddd" : "kkkkkk").slice(fold), true);
			} else part(0, 0);
			if (f >= 15 && f < 35) put(6 - Math.floor(((f - 15) % 10) / 2), 4, ".c/c./.c", true);
			break;
		}
		case "Scout":
			part(-pulse * 2, 0);
			for (let i = 0; i < 6; i++) put(13 - pulse * 2 - i, 5 + i, "c");
			put(6 - pulse, 12 + beat, "cc/c");
			break;
		case "Zenith":
			part(pulse, 0);
			put(24 + pulse, 2, ".y./yhy/.y.");
			if (f > 8) put(3, 3, ".c.../..s../...c./....s/....c");
			if (f > 16) put(1, 7, ".c./chc/.c.");
			break;
	}
}
