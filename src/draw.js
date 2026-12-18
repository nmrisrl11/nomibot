import { boot, glove, sprout, shell, smile, heart, arc } from "./sprites.js";
import { durations } from "./timing.js";
import { spriteX } from "./credits.js";
import { signatureEffect } from "./signatures.js";
import { headFor } from "./heads.js";

export function drawCharacter(ctx, frame, mode, reaction, age, pointer, state, pose) {
	const { character } = state;
	const { palette, heads: art, name } = character;
	const { trust, mood } = state.preview === undefined ? character.memory : { trust: 0 };
	function stamp(x, y, rows) {
		rows.forEach((row, i) => {
			for (let j = 0; j < row.length; j++) {
				if (row[j] === ".") continue;
				ctx.fillStyle = palette[row[j]];
				ctx.fillRect(x + j, y + i, 1, 1);
			}
		});
	}
	const auto = mode === "auto";
	const selected = reaction || pose?.action || (auto ? state.action : mode);
	const action =
		selected === "signature" && !art
			? "scarf"
			: selected === "scarf" && art
				? "signature"
				: selected;
	const signature = action === "signature";
	const looping = signature || selected === "signature";
	const f = reaction
		? age
		: (pose?.time ??
			(auto ? state.elapsed : frame % (durations[looping ? "signature" : action] ?? 960)));
	const walking = action === "walk" || (action === "idle" && state.tracking?.moving);
	const held = action === "held";
	const dancing = action === "dance";
	const sitting = action === "sit";
	const peeking = action === "peek";
	const leaning = action === "lean";
	const sleepy = action === "nap";
	const waving = action === "wave";
	const excited = action === "excited" && f < 25;
	const shy = action === "shy" && f < 26;
	const dizzy = action === "dizzy" && f < 34;
	const beat = Math.floor(f / 4) % 2;
	const stride = frame % 64;
	const x = spriteX(mode, frame, state);
	const left = pose?.left ?? (auto ? state.direction < 0 : stride >= 32);
	const step = walking
		? [0, 1, 2, 1, 0, -1, -2, -1][(action === "idle" ? frame : f) % 8]
		: dancing
			? beat
				? 2
				: -2
			: 0;
	const jump = excited ? f % 13 : action === "hop" ? f % 24 : action === "love" ? f % 32 : -1;
	const drift =
		(name === "Sprite" || name === "Orbit") &&
		!pose &&
		!reaction &&
		!sleepy &&
		!walking &&
		action !== "hop" &&
		action !== "love"
			? 1 + Number((signature ? f : frame) % 32 < 16)
			: 0;
	const lift =
		pose?.crouch && !reaction
			? -1
			: signature && character.lift
				? character.lift(f)
				: (arc[jump] ?? 0);
	const bob = sleepy
		? -2 + Number(f % 48 > 35)
		: Number(Math.abs(step) === 2 || (!walking && !reaction && !looping && frame % 48 >= 36));
	const blink = (sitting ? f : frame) % 60 >= 58 || (action === "nod" && f >= 6 && f < 11);
	ctx.clearRect(0, 0, 64, 36);
	ctx.save();
	ctx.translate(x, 33);
	if (waving && pose?.left) ctx.scale(-1, 1);
	ctx.fillStyle = "#84789055";
	if (!pose) ctx.fillRect(-8 + Math.max(0, lift), 0, 16 - 2 * Math.max(0, lift), 1);
	ctx.translate(0, -Math.max(0, lift) - drift);
	if (signature && f > 0 && f < 39) {
		const wave = Math.sin((f * Math.PI) / 20);
		const dx =
			name === "Glitch"
				? [0, -2, 1, 0, 2, 0, -1, 0][f % 8]
				: name === "Dash"
					? Math.round(2.5 * wave - 1.5)
					: name === "Echo"
						? beat * 2 - 1
						: 0;
		const dy =
			name === "Bug" && f < 32
				? -(arc[f % 16] ?? 0)
				: name === "Cache"
					? beat
					: name === "Echo"
						? -beat
						: 0;
		ctx.translate(dx, dy);
	}
	if (leaning) {
		// Seated in profile, with the rigid monitor resting against the last letter.
		stamp(-7, -8, [
			".kkkkkkkkkkkk.",
			"kbbbbbbbbbbbbk",
			"kssssssssssssk",
			"kbwwbbbbbbbbbk",
			"kbbssssssssssk",
			"kssssssssssssk",
			".kbbbbbbbbbbbk",
			"..kkkkkkkkkkk.",
		]);
		stamp(1, -5, [".kkk..kkk.", "kookkkoook", "ksskkksssk", "kbbkkkbbbk", "kkkkkkkkkk"]);
		if (!art) stamp(4, -10, [".kkkkkk...", "kyyooorkkk", "kroooooork", ".kkkkkkkkk"]);
		const breath = Number(state.resting ? frame % 48 > 32 : f > 31);
		if (art) ctx.drawImage(headFor(character, 4), -18, -31 - breath);
		else {
			stamp(-8, -23 - breath, sprout);
			stamp(-12, -18 - breath, shell.slice(0, 14));
		}
		stamp(-10, -6, glove);
		stamp(0, -7, glove);
		stamp(-8, -12 - breath, f < 19 ? ["cc......cc", "....yy...."] : ["ccc....ccc", "....bb...."]);
		if (f >= 20) stamp(7, -20 - (Math.floor(frame / 8) % 4), ["vvvv", "..v.", ".v..", "vvvv"]);
		if (f >= 24 && frame % 32 > 14) stamp(4, -25, ["bbb", ".b.", "bbb"]);
		ctx.restore();
		return;
	}
	if (held) {
		const kick = [0, 1, 2, 1, 0, -1, -2, -1][(pose.fast ? 2 * f : f) % 8];
		for (const side of [-1, 1]) {
			const leg = side * kick;
			stamp(side * 3 - 1, -4, ["ksk", "ksk", "ksk", "ksk"]);
			stamp(side * 3 - 2 + Math.sign(leg), -2 + Math.sign(leg), boot);
		}
	} else if (!sitting) {
		stamp(-5 - Math.sign(step), -3 - Math.max(0, step), boot);
		stamp(1 + Math.sign(step), -3 - Math.max(0, -step) - Number(lift > 0), boot);
	}
	const reaching = action === "stretch" && f > 4 && f < 27;
	const fixing = action === "debug" && f >= 14 && f < 34;
	const sneezing = action === "sneeze" && f >= 10 && f < 16;
	const adjusting = action === "scarf" && f >= 5 && f < 26;
	ctx.translate(0, sneezing ? 2 : reaching ? -1 : 0);
	const shake = action === "shake" && f < 16;
	const sway =
		action === "pet"
			? [0, 1, 1, 0, -1, -1, 0, 0, 0][Math.floor(f / 4)]
			: shake
				? [0, -2, 2, -2, 1, -1, 1, 0][Math.floor(f / 2)]
				: dizzy
					? [0, 1, 2, 1, 0, -1, -2, -1][Math.floor(f / 2) % 8]
					: 0;
	ctx.translate(dancing ? (beat ? 1 : -1) : sway, (shy && f > 3 ? 1 : 0) - bob - Math.min(0, lift));

	if (!art) {
		// Keep the collar fixed and let the tip trail behind the walk.
		const breeze = Math.floor((sitting || looping ? f : frame) / (walking || dancing ? 3 : 9)) % 8;
		const flutter = adjusting ? -2 + beat : [0, 0, -1, -1, 0, 1, 0, 0][breeze];
		ctx.save();
		if ((walking && left) || (pose?.left && !waving)) ctx.scale(-1, 1);
		stamp(-11, -8, ["kkkkkkk", "kyoorok", "korrkkk", "kkk...."]);
		stamp(-14, -8 + flutter - Number(walking || lift > 0), [".kkk", "kkyoo", "koorr", "kkkk."]);
		ctx.restore();
	}
	if (action === "nod") ctx.translate(0, [0, 1, 2, 1, 0][Math.floor(f / 4)]);
	const portrait =
		art &&
		(state.preview < 3 ||
			(action === "idle" && !state.tracking && pointer === null && !trust) ||
			action === "walk");
	if (art) {
		stamp(-4, -9, [
			"kkkkkkkk",
			"koooorrk",
			"kbssssbk",
			"kssssssk",
			"kbbssbbk",
			"kssssssk",
			"kkkkkkkk",
		]);
		stamp(-2, -6, character.badge);
		const face = state.preview ?? (signature ? 3 : portrait ? (blink ? 1 : 0) : 4);
		ctx.drawImage(headFor(character, face, f), -16, -33);
	} else {
		stamp(
			-5 + Number(dancing && beat) + (action === "nod" ? [0, -1, 0, 1, 0][Math.floor(f / 4)] : 0),
			-25,
			sprout,
		);
		stamp(-9, -20, shell);
	}
	if (state.month === 12) stamp(4, -23, ["c...c", "cc.cc", ".prp."]);
	if (state.month === 10) stamp(4, -24, ["..k..", ".ooo.", "oyoyo", ".rrr."]);
	if (sitting) {
		const kick = [0, 1, 2, 1, 0, 0, -1, -2, -1, 0][Math.floor(f / 3) % 10];
		const sole = [".kkk.", "koook", "ksssk", "kbbbk", ".kkk."];
		stamp(-6, -5 - Math.max(0, kick), sole);
		stamp(1, -5 - Math.max(0, -kick), sole);
	}
	if (held) {
		stamp(-10, -9 + beat, glove);
		stamp(6, -8 - beat, glove);
	} else if (action === "pet") {
		stamp(-5, -9 + beat, glove);
		stamp(1, -9 + beat, glove);
	} else if (action === "grumpy") {
		if (f < 4) {
			stamp(-8 + f, -7 - f, glove);
			stamp(4 - f, -7 - f, glove);
		} else {
			stamp(-6, -10, [
				".kkk....kkk.",
				"kbwkkkkkkwbk",
				"kbbwwwwwbbbk",
				".kkbbbbbkkk.",
				"...kkkkk....",
			]);
			stamp(1, -10, glove);
		}
	} else if (reaching) {
		const height = Math.min(10, f - 4, 27 - f);
		for (const side of [-1, 1]) stamp(side * 10 - 2, -8 - height, glove);
	} else if (adjusting || action === "yawn") {
		stamp(-7, adjusting ? -10 + beat : -7, glove);
		stamp(adjusting ? 1 : -2, adjusting ? -9 - beat : -10, glove);
	} else if (fixing || action === "inspect") {
		stamp(-8, -7, glove);
		stamp(7, fixing ? -19 + beat : -12 - Math.min(9, Math.floor(f / 2), 39 - f), glove);
	} else if (action === "proud" && f >= 6 && f < 30) {
		stamp(-8, -8, glove);
		stamp(7, -14 + beat, ["..kk..", "..kwk.", ".kwwk.", "kwwwwk", "kwwwbk", ".kbbk.", "..kk.."]);
	} else if (action === "catch") {
		stamp(-8, -7, glove);
		stamp(7, -10 + Number(f >= 28 && f <= 31), glove);
	} else if (!excited && !shy) {
		stamp(-8, dancing && beat ? -11 : -7 + Math.sign(step), glove);
		if (waving) stamp(4, -12, [".....kk", "....ksk", "...ksk.", "..ksk..", ".ksk...", "kkk...."]);
		stamp(
			waving ? 9 + beat : 4,
			waving ? -14 + beat : dancing && !beat ? -11 : -7 - Math.sign(step),
			glove,
		);
	}

	if (signature) signatureEffect(name, f, stamp);
	else if (portrait) {
		/* The cached portrait includes the resting expression. */
	} else if (held) {
		stamp(-5, -16, [".hc....hc.", ".cc....cc.", ".cc.yy.cc.", "...y..y...", "....yy...."]);
		stamp(10, -24 - beat, ["yy", "yy", "yy", "..", "oo"]);
	} else if (action === "pet") {
		stamp(-6, -16, [
			"..cc....cc..",
			".c..c..c..c.",
			"pp........pp",
			"....c..c....",
			".....cc.....",
		]);
		if (state.milestone && trust === 3 && f > 6) stamp(-4, -31 + beat, heart);
		if (trust < 0 && f > 14) stamp(9, -21 - beat, [".c.", "ccc", ".c."]);
		if (trust >= 0 && f < 31) stamp(8 + beat, -22 - Math.floor(f / 5), ["p.p", "ppp", ".p."]);
		if (trust > 0 && f >= 9 && f < 29)
			stamp(-12, -20 - Math.floor((f - 9) / 4), ["p.p", "ppp", ".p."]);
	} else if (action === "grumpy") {
		stamp(-5, -16, ["oo......oo", "..oo..oo..", ".cc....cc.", "....yy....", "...y..y..."]);
		if (f > 6 && f < 21) {
			const puff = Math.floor((f - 7) / 4);
			stamp(9 + puff, -14 - puff, [".b.", "bhb", ".b."]);
		}
	} else if (action === "settled") {
		stamp(-5, -16, smile);
	} else if (action === "startled") {
		const side = left ? -1 : 1;
		stamp(-5 + side, -16, [".cc....cc.", ".cc....cc.", "....yy....", "...y..y...", "....yy...."]);
		stamp(side * 10 - 1, -23, ["yy", "yy", "yy", "..", "oo"]);
	} else if (action === "shake") {
		stamp(-5, -16, shake ? ["cc......cc", "..c....c..", "cc......cc", "....yy...."] : smile);
		if (shake) stamp(beat ? 9 : -12, -20, [".c.", "ccc", ".c."]);
	} else if (action === "land") {
		stamp(-5, -16, f < 2 ? ["..........", "ccc....ccc", "....yy...."] : smile);
	} else if (excited) {
		for (const side of [-1, 1]) {
			stamp(side * 10 - 2, -13 - beat, glove);
			stamp(side * 11 - 1, -21 + beat, [".y.", "yoy", ".y."]);
			stamp(side * 3 - 1, -16, [".y.", "yhy", ".y."]);
		}
		stamp(-1, -13, ["pp", "rr"]);
	} else if (shy) {
		const glance = f < 13 ? -1 : 1;
		for (const side of [-1, 1]) {
			stamp(side * 3 - 1 + glance, -15, f > 8 && f < 18 ? ["..", "cc"] : ["cc", "cc"]);
			stamp(side * 5 - 1, -13, ["pp"]);
			stamp(side * 2 - 2, -12 + beat, glove);
		}
		stamp(-1, -13, ["yy"]);
	} else if (dizzy) {
		for (const side of [-1, 1]) {
			stamp(
				side < 0 ? -6 : 1,
				-16,
				beat
					? [".cccc", "c....", "c.ccc", "c.c.c", ".ccc."]
					: [".ccc.", "c.c.c", "ccc.c", "....c", "cccc."],
			);
			stamp(side * 8 - 1 + sway, -24 + side * beat, [".y.", "yyy", ".y."]);
		}
		stamp(-1, -13, ["pp"]);
	} else if (reaction && ["excited", "shy", "dizzy"].includes(action)) {
		stamp(
			-5,
			-16,
			action === "dizzy" && f < 39 ? ["..........", "ccc....ccc", "....yy...."] : smile,
		);
	} else if (peeking) {
		const glance = f < 10 ? -2 : f < 20 ? 2 : 0;
		for (const eye of [-4, 2]) stamp(eye + glance, -16, blink ? ["..", "cc"] : ["hc", "cc", "cc"]);
		for (const hand of [-9, 5]) stamp(hand, -12, glove);
	} else if (sitting) {
		stamp(
			-5,
			-16,
			blink ? ["..........", "ccc....ccc", "..........", "...c..c...", "....cc...."] : smile,
		);
	} else if (action === "idle" && state.tracking) {
		const gaze = state.tracking.gaze;
		if (mood() === "Affectionate") {
			stamp(-5 + gaze, -16, smile);
			stamp(9, -22 - beat, ["p.p", "ppp", ".p."]);
		} else {
			stamp(-5 + gaze, -15, ["cc......cc", "cc......cc", "....yy...."]);
			stamp(10, -23, ["yyy", "..y", ".y.", "...", ".y."]);
		}
	} else if (action === "idle" && trust !== 0 && pointer === null && !blink) {
		if (trust > 0) {
			stamp(-5, -16, smile);
			if (trust >= 3) stamp(-6, -13, ["pp........pp"]);
		} else stamp(-5 + Number(left), -15, ["cc......cc", "cc......cc", "....yy...."]);
	} else if (action === "credit") {
		if (f < 12) {
			stamp(-6, -16, ["cc....cc", "cc....cc", "cc....cc", "...yy..."]);
		} else {
			stamp(-6, -16, smile);
			stamp(-12, -12, [".kkk.", "kwwkk", "kbbks", ".kkkk"]);
		}
	} else if (action === "debug") {
		if (f < 14)
			stamp(-5, -16, ["rrr.rr..rr.", "r...r.r.r.r", "rr..rr..rr.", "r...r.r.r.r", "rrr.r.r.r.r"]);
		else if (fixing) {
			stamp(-5, -16, [".cc....cc.", "..c....c..", "....yy...."]);
			stamp(-13, -24, ["yyy", "..y", ".y.", "...", ".y."]);
		} else if (f < 49) {
			stamp(-5, -16, ["cc...", ".cc..", "..cc.", ".cc..", "cc..."]);
			stamp(1, -13, ["c".repeat(1 + Math.floor((f - 34) / 3))]);
		} else {
			stamp(-5, -16, smile);
			stamp(8, -24 - beat, ["....c", "...c.", "c.c..", ".c..."]);
		}
	} else if (action === "inspect") {
		stamp(-4, -17, [".hc....hc.", ".cc....cc.", "..........", "....yy...."]);
		if (f > 12 && f < 31) stamp(6, -26 - beat, [".y.", "yhy", ".y."]);
	} else if (action === "yawn") {
		stamp(-5, -16, ["ccc....ccc"]);
		stamp(-2, -14, f > 6 && f < 29 ? [".yy.", "y..y", "y..y", ".yy."] : [".yy."]);
	} else if (action === "sneeze") {
		stamp(
			-5,
			-16,
			sneezing
				? ["cc......cc", "..c....c..", "cc......cc", "....yy...."]
				: f < 10
					? [".cc....cc.", ".cc....cc.", "....yy...."]
					: smile,
		);
		if (f >= 10 && f < 20) stamp(8 + Math.floor((f - 10) / 2), -14, ["..c", "c..", "...", "..c"]);
	} else if (action === "catch") {
		if (f < 28) stamp(-3, -17, ["hc....hc", "cc....cc", "...yy..."]);
		else stamp(-5, -16, smile);
		if (f < 40)
			stamp(8, f < 28 ? -31 + Math.floor(18 * (f / 28) ** 2) : -13 + Number(f <= 31), [
				"yyy",
				"yho",
				"oor",
			]);
		else stamp(8, -15 - beat, ["y...y", "..h..", "y...y"]);
	} else if (["scarf", "stretch", "proud"].includes(action)) {
		stamp(-5, -16, smile);
		if (action === "proud" && f >= 6 && f < 30) stamp(10, -20 - beat, [".y.", "yhy", ".y."]);
	} else if (action === "type") {
		stamp(-5, -16, ["cc...", ".cc..", "..cc.", ".cc..", "cc..."]);
		for (let i = 0; i < 3; i++) if (f > 5 + i * 5 && f < 29) stamp(0 + i * 2, -13, ["y", "y"]);
	} else if (action === "coffee") {
		const coffeeFrame = f % 56;
		const sip = coffeeFrame >= 20 && coffeeFrame < 38;
		const y = sip ? -13 : -8;
		stamp(5, y, ["kkkkkk..", "krrrrkkk", "kwhhwkwk", "kwhhwkkk", "kbbbwk..", ".kkkk..."]);
		stamp(6 + beat, y - 4, [".b.", "b..", ".b."]);
		stamp(
			-5,
			-15,
			sip
				? ["..........", "ccc....ccc", "....yy...."]
				: [".cc....cc.", ".cc....cc.", "..........", "....yy...."],
		);
	} else if (sleepy) {
		stamp(-5, -14, ["ccc....ccc", "....bb...."]);
		stamp(10, -22 - (Math.floor(f / 8) % 4), ["vvvv", "..v.", ".v..", "vvvv"]);
		if (f % 32 > 14) stamp(7, -26, ["bbb", ".b.", "bbb"]);
	} else if (action === "send") {
		if (f < 10) stamp(-4, -17, heart);
		else stamp(-5, -16, smile);
	} else if (action === "love") {
		stamp(-4, -17, heart);
		stamp(9, -21 - (Math.floor(f / 4) % 6), ["p.p", "ppp", ".p."]);
	} else if (dancing || waving || action === "hop") {
		stamp(-5, -16, smile);
		if (dancing) stamp(10, -23 + beat * 2, ["..vvv", "..v.v", "..v..", "vvv..", "vv..."]);
		if (waving && beat) stamp(10, -20, [".y.", "yoy", ".y."]);
	} else if (action === "wink") {
		stamp(-5, -16, [".cc.......", ".cc.......", ".cc.......", "...c..c...", "....cc...."]);
		if (f % 32 >= 5 && f % 32 < 17) {
			stamp(2, -15, ["yyy"]);
			stamp(9, -21 - beat, [".y.", "yoy", ".y."]);
		} else stamp(2, -16, ["cc", "cc", "cc"]);
	} else if (pointer !== null || action === "look" || action === "nod") {
		const gaze =
			pointer === null
				? [0, 2, 0, -2][Math.floor(f / 12) % 4]
				: Math.max(-2, Math.min(2, Math.round((pointer - x) / 5)));
		for (const side of [-3, 3])
			stamp(side - 1 + gaze, -16, blink ? ["..", "cc"] : ["hc", "cc", "cc"]);
		stamp(-1, -12, ["yy"]);
	} else {
		stamp(-5, -16, ["cc...", ".cc..", "..cc.", ".cc..", "cc..."]);
		if (frame % 16 < 11) stamp(0, -12, ["yyyyy"]);
	}
	ctx.restore();
	if (pose?.rotation) {
		// Rotate the finished sprite as one pixel grid to avoid seams between pixels.
		ctx.save();
		ctx.imageSmoothingEnabled = false;
		ctx.globalCompositeOperation = "copy";
		ctx.translate(x, 21);
		ctx.rotate(pose.rotation);
		ctx.drawImage(ctx.canvas, -x, -21);
		ctx.restore();
	}
	if (pose?.impact) {
		stamp(x + pose.impact * 13 - 2, 16, ["y...y", ".o.o.", "..h..", ".o.o.", "y...y"]);
	}
}
