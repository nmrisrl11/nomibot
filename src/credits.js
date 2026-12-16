import { between, durations } from "./timing.js";

export function creditContent(credit) {
	return credit.querySelector('slot[name="credit"]')?.assignedElements()[0] ?? credit;
}
export function letterCenters(credit) {
	const content = creditContent(credit);
	const walker = document.createTreeWalker(content, NodeFilter.SHOW_TEXT);
	const range = document.createRange();
	const centers = [];
	let firstLine;
	const box = credit.getBoundingClientRect();
	for (let node = walker.nextNode(); node; node = walker.nextNode()) {
		let offset = 0;
		for (const char of node.data) {
			range.setStart(node, offset);
			offset += char.length;
			if (!char.trim()) continue;
			range.setEnd(node, offset);
			const rect = range.getBoundingClientRect();
			if (!rect.width || !box.width) continue;
			// Walk the top line of wrapped credits. Sort physical positions for mixed scripts.
			firstLine ??= rect.top + rect.height / 2;
			if (rect.top <= firstLine && rect.bottom >= firstLine)
				centers.push(Math.max(0, Math.min(1, (rect.left + rect.width / 2 - box.left) / box.width)));
		}
	}
	return centers.length ? centers.sort((a, b) => a - b) : [0.5];
}

export function planVisit(state, credit, start) {
	const letters = letterCenters(credit);
	const last = letters.length - 1;
	const pick = (previous) => {
		const options = letters.filter((x) => Math.abs(x - previous) > 0.24);
		return options.length ? options[between(0, options.length - 1)] : letters[between(0, last)];
	};
	const action = state.action;
	const edge = letters[last];
	const from = start ?? edge;
	const spot = action === "cross" ? letters[0] : pick(state.lastSpot ?? -1);
	const end = action === "peek" ? pick(spot) : spot;
	if (action !== "lean") state.lastSpot = end;
	const width = credit.getBoundingClientRect().width;
	const steps = (distance) => Math.ceil((distance * width) / 16) * 8;
	const out = steps(Math.abs(from - spot));
	const back = steps(edge - end);
	const hold =
		action === "sit" ? between(44, 76) : action === "cross" ? between(8, 18) : durations[action];
	state.duration = action === "lean" ? durations.lean : 32 + out + hold + back;
	return { edge, from, spot, end, out, back, hold };
}

export function visitPose(state, box, name, still) {
	const { edge, from, spot, end, out, back } = state.route;
	const scale = box.width / 64;
	const home = box.left + state.x * scale;
	const ground = box.top + 33 * scale;
	const top = name.top + 3;
	const at = (letter) => name.left + name.width * letter;
	const mix = (a, b, t) => a + (b - a) * t;
	const ease = (t) => t * t * (3 - 2 * t);
	const f = state.elapsed;
	const remaining = state.duration - f;
	const pose = state.action;
	if (pose === "lean") {
		const t = still ? 1 : Math.min(1, f / 14, remaining / 14);
		const resting = t === 1;
		return {
			action: resting ? "lean" : "walk",
			left: true,
			time: Math.min(f, remaining),
			x: mix(home, name.right + 12 * scale, ease(t)),
			y: mix(ground, name.bottom, ease(t)),
			crouch: !resting && t > 0.7,
		};
	}
	// Crouch, jump onto the final letter, then walk in complete step cycles.
	if (!still && (f < 16 || remaining <= 16)) {
		const enter = f < 16;
		const age = enter ? f : remaining;
		const t = Math.max(0, Math.min(1, (age - 3) / 10));
		return {
			action: "look",
			left: true,
			time: age,
			x: mix(home, at(edge), t),
			y: mix(ground, top, t) - 4 * t * (1 - t) * 15 * scale,
			crouch: age === 2 || age === 14,
		};
	}
	if (!still && (f < 16 + out || remaining <= 16 + back)) {
		const outbound = f < 16 + out;
		const time = outbound ? f - 16 : 16 + back - remaining;
		const letter = outbound ? mix(from, spot, time / out) : mix(end, edge, time / back);
		return { action: "walk", time, left: outbound && from > spot, x: at(letter), y: top };
	}
	const time = still ? 14 : f - 16 - out;
	const hold = state.route.hold;
	if (pose === "peek") {
		// Duck below the letter tops before shifting to the second hiding spot.
		const slide = ease(Math.max(0, Math.min(1, (time - 24) / 20)));
		const depth =
			Math.min(1, time / 8, (hold - time) / 8) * 10 +
			Math.min(1, Math.max(0, (16 - Math.abs(time - 34)) / 7)) * 16;
		return {
			action: "peek",
			time: time % 34,
			x: at(mix(spot, end, slide)),
			y: top + scale * depth,
			clip: top,
		};
	}
	const ready = time >= 3 && time < hold - 3;
	return {
		action: pose === "sit" && ready ? "sit" : "look",
		time,
		x: at(spot),
		y: top,
		crouch: !ready,
	};
}
export function spriteX(mode, frame, state) {
	const stride = frame % 64;
	return mode === "auto" ? state.x : mode === "walk" ? 16 + Math.min(stride, 64 - stride) : 32;
}
