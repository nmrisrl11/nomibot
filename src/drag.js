import { letterCenters } from "./credits.js";

const softBounce = [0, 1, -1, -2, -1, 0, 0];
const highBounce = [0, 1, -2, -4, -5, -4, -2, 0, -1, -2, -1, 0];
export const tossSpeed = 0.9;

// Estimate release velocity from the last part of the gesture, in CSS pixels/ms.
export function samplePointer(press, event) {
	const samples = press.samples;
	const now = event.timeStamp;
	samples.push({ x: event.clientX, y: event.clientY, time: now });
	while (samples.length > 1 && samples[0].time < now - 100) samples.shift();
	const first = samples[0];
	const elapsed = Math.max(32, now - first.time);
	return { vx: (event.clientX - first.x) / elapsed, vy: (event.clientY - first.y) / elapsed };
}

export function setLanding(drag, x, box, bounds, name) {
	const scale = box.width / 64;
	const margin = 15 * scale;
	const left = bounds.left - box.left;
	const right = bounds.right - box.left;
	const nLeft = name ? name.left - box.left : undefined;
	const nRight = name ? name.right - box.left : undefined;
	drag.x = Math.max(left + margin, Math.min(right - margin, x));
	drag.onText = !!name && drag.x >= nLeft - margin && drag.x <= nRight + margin;
	drag.textTop = name ? name.top - box.top + 3 : undefined;
	drag.leftEdge = nLeft;
	drag.rightEdge = nRight;
	drag.ledge = name ? nRight + 8 * scale : undefined;
	drag.floor = drag.onText ? drag.textTop : 33 * scale;
	drag.ceiling = bounds.top - box.top + 27 * scale;
}

export function releaseDrag(drag, velocity, box, bounds, credit, streak) {
	const scale = box.width / 64;
	const { vx, vy } = velocity;
	const speed = Math.hypot(vx, vy);
	const toss = speed >= tossSpeed;
	const flick = Math.abs(vx) > 0.16;
	const distance = flick
		? Math.sign(vx) * Math.min(Math.abs(vx), 1.8) * (toss ? 48 : 17) * scale
		: 0;
	drag.startX = drag.x;
	const wasOnText = drag.onText;
	const name = credit?.getBoundingClientRect();
	// Only the horizontal component hits a side. Reflect the unused travel
	// before choosing Twig's landing surface and the letter he can sit on.
	const side = Math.sign(distance);
	const wall =
		side < 0 ? bounds.left - box.left + 15 * scale : bounds.right - box.left - 15 * scale;
	const reach = drag.startX + distance;
	const overshoot = side * (reach - wall);
	if (side && overshoot >= 0) {
		const remaining = Math.min(1, overshoot / Math.abs(distance));
		const impact = Math.abs(vx) * (toss ? 1 : Math.sqrt(remaining));
		const rebound = Math.min(
			(bounds.width - 30 * scale) * 0.8,
			Math.max(2 * scale, overshoot * (impact >= 1.2 ? 0.56 : 0.38)),
		);
		drag.hit = {
			side,
			wall,
			hard: impact >= 1.2,
			ratio: toss ? 1 - remaining : 1 - Math.sqrt(remaining),
		};
		setLanding(drag, wall - side * rebound, box, bounds, name);
	} else setLanding(drag, reach, box, bounds, name);
	if (drag.onText) {
		const nLeft = name.left - box.left;
		const centers = letterCenters(credit).map((center) => nLeft + center * name.width);
		drag.x = centers.reduce((a, b) => (Math.abs(a - drag.x) < Math.abs(b - drag.x) ? a : b));
	}
	const height = Math.max(0, drag.floor - drag.y);
	const threshold = Math.max(6 * scale, Math.min(12 * scale, (drag.floor - drag.ceiling) * 0.7));
	const high = toss || height >= threshold;
	drag.id = null;
	drag.release = 0;
	drag.spin = toss ? Math.sign(vx || vy) : 0;
	drag.fall = toss
		? Math.round(11 - Math.max(-2, Math.min(2, vy)) * 1.5)
		: Math.ceil(Math.sqrt(height / scale) * 1.5);
	drag.arc = toss ? Math.min(22, Math.max(2, 11 - 6 * vy)) * scale : 0;
	if (wasOnText !== drag.onText) {
		drag.arc = Math.max(drag.arc, 12 * scale);
		drag.fall = Math.max(9, drag.fall);
	}
	if (drag.hit) {
		const span = toss ? drag.fall : drag.fall + 6;
		drag.hit.frame = Math.min(span - 1, Math.round(span * drag.hit.ratio));
	}
	drag.bounce = high ? highBounce : softBounce;
	drag.grumpy = streak >= 2;
	drag.dizzy = drag.grumpy ? 6 : high ? (drag.hit ? 12 : 26) : 0;
	drag.reactionFrames = drag.grumpy ? 32 : drag.hit ? (drag.hit.hard ? 24 : 12) : 0;
	drag.sit = drag.onText && !drag.grumpy ? 48 : 0;
	if (streak >= 3 && name) {
		const inset = Math.min(name.width / 2, 12 * scale);
		const nLeft = name.left - box.left;
		const nRight = name.right - box.left;
		const spot = Math.min(nRight - inset, Math.max(nLeft + inset, drag.x));
		const direction = Math.sign(spot - drag.x);
		const run = Math.max(0, Math.abs(spot - drag.x) - 30 * scale);
		drag.retreat = {
			spot,
			takeoff: drag.x + direction * run,
			runFrames: Math.ceil(run / (2 * scale)),
			hopFrames: drag.onText ? 0 : 12,
		};
	}
	const retreat = drag.retreat;
	const breakFrames = retreat ? retreat.runFrames + retreat.hopFrames + 104 : 0;
	drag.returnAt =
		drag.fall + drag.bounce.length + drag.dizzy + drag.reactionFrames + drag.sit + breakFrames;
}

function retreatPose(drag, scale, time) {
	const { spot, takeoff, runFrames, hopFrames } = drag.retreat;
	if (time < runFrames) {
		return {
			action: "walk",
			time,
			left: spot < drag.x,
			x: drag.x + ((takeoff - drag.x) * time) / runFrames,
			y: drag.floor,
		};
	}
	const t = time - runFrames;
	if (t < hopFrames) {
		const p = t / hopFrames;
		return {
			action: "look",
			time: t,
			x: takeoff + (spot - takeoff) * p,
			y: drag.floor + (drag.textTop - drag.floor) * p - 52 * scale * p * (1 - p),
		};
	}
	// Duck quickly, leave the sprout showing, then cautiously look both ways.
	const f = t - hopFrames;
	const rise = Math.max(0, Math.min(1, (f - 36) / 28));
	const depth =
		Math.min(1, f / 9) * 22 - 12 * rise * rise * (3 - 2 * rise) - 10 * Math.max(0, (f - 86) / 12);
	return {
		action: f >= 98 ? "settled" : "peek",
		time: Math.max(0, f - 63),
		x: spot,
		y: drag.textTop + Math.max(0, depth) * scale,
		clip: drag.textTop,
	};
}
// Keep the interrupted activity frozen until Twig lands and gets back to his mark.
export function planReturn(drag, scale) {
	const originX = drag.retreat?.spot ?? drag.x;
	const distance = drag.homeX - originX;
	drag.steps = Math.max(8, Math.ceil(Math.abs(distance) / (scale || 1)));
	drag.climbFrames =
		drag.leftEdge !== undefined && originX < drag.leftEdge && drag.homeX >= drag.leftEdge
			? Math.min(16, drag.steps)
			: 0;
	drag.jumpFrames = Math.min(16, drag.steps);
	const edge = distance && drag.ledge !== undefined ? (drag.ledge - originX) / distance : 0.5;
	drag.jumpStart = Math.max(
		0,
		Math.min(drag.steps - drag.jumpFrames, Math.round(edge * drag.steps) - drag.jumpFrames / 2),
	);
}
export function carryPose(drag, home, scale) {
	const pose = { x: drag.x, y: drag.y, action: "held", time: drag.age };
	if (drag.id !== null) return { ...pose, fast: drag.age < drag.fastUntil };
	const t = drag.release;
	// Friction slows a slide. A toss keeps its horizontal speed until impact.
	const hit = drag.hit;
	const span = drag.spin ? drag.fall : drag.fall + 6;
	const flight = Math.min(1, t / span);
	const travel = drag.spin ? flight : 1 - (1 - flight) ** 2;
	pose.x = drag.startX + (drag.x - drag.startX) * travel;
	if (hit) {
		// Snap contact to a frame so Twig never appears to turn short of the wall.
		const elapsed = t - hit.frame;
		const contact = hit.frame / span;
		const limit = drag.spin ? contact : 1 - (1 - contact) ** 2;
		pose.x =
			elapsed < 0
				? drag.startX + ((hit.wall - drag.startX) * travel) / limit
				: hit.wall + ((drag.x - hit.wall) * (travel - limit)) / (1 - limit);
		if (elapsed >= 0 && elapsed < 3) pose.impact = hit.side;
	}
	if (t < drag.fall) {
		const p = t / drag.fall;
		pose.y += (drag.floor - drag.y) * p * p - 4 * p * (1 - p) * drag.arc;
		// Clear the lettering even if a fast toss crosses the entire credit.
		const aboveText =
			drag.leftEdge !== undefined &&
			pose.x > drag.leftEdge - 14 * scale &&
			pose.x < drag.rightEdge + 14 * scale;
		if (aboveText) pose.y = Math.min(pose.y, drag.textTop - 2 * scale);
		pose.y = Math.max(drag.ceiling, pose.y);
		// Reverse early tumbles. Finish a near-complete rotation on a late hit.
		let turn = p;
		if (hit && t >= hit.frame && hit.frame <= drag.fall / 2) {
			const contact = hit.frame / drag.fall;
			const rebound = (p - contact) / (1 - contact);
			turn = contact - (contact + (contact < 0.25 ? 1 : 0)) * rebound;
		}
		pose.rotation = drag.spin * turn * 2 * Math.PI;
		return pose;
	}
	const landed = t - drag.fall;
	const bounce = drag.bounce;
	if (landed < bounce.length) {
		return { ...pose, action: "land", y: drag.floor + bounce[landed] * scale, time: landed };
	}
	const recovery = landed - bounce.length;
	if (recovery < drag.dizzy) {
		return { ...pose, action: "dizzy", y: drag.floor, time: recovery };
	}
	const afterDizzy = recovery - drag.dizzy;
	if (afterDizzy < drag.reactionFrames) {
		return {
			...pose,
			action: drag.grumpy ? "grumpy" : hit.hard ? "shake" : "startled",
			left: hit?.side < 0,
			y: drag.floor,
			time: afterDizzy,
		};
	}
	if (afterDizzy < drag.reactionFrames + drag.sit) {
		return { ...pose, action: "sit", y: drag.floor, time: afterDizzy - drag.reactionFrames };
	}
	const step = t - drag.returnAt;
	if (step < 0) return retreatPose(drag, scale, afterDizzy - drag.reactionFrames);
	const originX = drag.retreat?.spot ?? drag.x;
	const originY = drag.retreat ? drag.textTop : drag.floor;
	const p = Math.min(1, step / drag.steps);
	// Walk the flat part first or last, with a short hop at the credit's edge.
	const x = originX + (home.x - originX) * p;
	const destination = home.clip ?? home.y;
	// From the far left, hop onto the first letter before walking back across.
	const climb = drag.climbFrames && step < drag.climbFrames;
	const start = drag.climbFrames ? drag.textTop : originY;
	const height = destination - start;
	const crossing = drag.ledge !== undefined && Math.abs(height) > scale * 3;
	const progress = crossing
		? Math.min(1, Math.max(0, (step - drag.jumpStart) / drag.jumpFrames))
		: p;
	const jump = crossing && progress > 0 && progress < 1;
	const dip = home.clip ? Math.max(0, 1 - (drag.steps - step) / 6) * (home.y - home.clip) : 0;
	return {
		action: jump || climb ? "look" : "walk",
		left: home.x < originX,
		time: step,
		x,
		y: climb
			? drag.floor +
				((start - drag.floor) * step) / drag.climbFrames -
				Math.sin((Math.PI * step) / drag.climbFrames) * scale * 13
			: start + height * progress - (jump ? 4 * progress * (1 - progress) * scale * 13 : 0) + dip,
		clip: dip ? home.clip : undefined,
	};
}
