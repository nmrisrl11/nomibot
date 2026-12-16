import { planVisit } from "./credits.js";

import { between, durations } from "./timing.js";
export const visits = ["credit", "cross", "sit", "peek", "lean"];
export const tours = [
	["cross", "sit", "peek"],
	["cross", "sit"],
	["cross", "peek"],
	["sit", "peek"],
	["peek", "sit"],
];

export function startRoutine() {
	return {
		x: 32,
		action: "idle",
		elapsed: 0,
		duration: between(18, 42),
		direction: 1,
		visitIn: between(128, 240),
		visiting: false,
		stops: [],
		recent: [],
	};
}

export function continueVisit(state, credit, action, from) {
	state.action = action;
	state.lastVisit = action;
	state.route = planVisit(state, credit, from);
	// Start at the current letter, past the 16-frame jump onto the text.
	state.elapsed = 16;
}

function daily(hour) {
	if (hour >= 5 && hour < 12) return ["coffee", "stretch", "coffee"];
	if (hour >= 12 && hour < 18) return ["hop", "dance", "walk"];
	if (hour >= 18 && hour < 22) return ["yawn", "nap", "scarf"];
	return ["type", "type", "yawn", "coffee"];
}
export function play(state, action) {
	state.action = action;
	state.elapsed = 0;
	state.duration = durations[action];
}
export function advance(state, credit) {
	const { trust } = state.character.memory;
	if (
		state.resting &&
		(state.action === "nap" || (state.action === "lean" && state.elapsed === 40))
	) {
		if (state.action === "nap") state.elapsed = (state.elapsed + 1) % 96;
		return;
	}
	if (state.action === "walk" && trust <= -2 && state.slowStep === false) {
		state.slowStep = true;
		return;
	}
	state.slowStep = false;
	if (state.action === "walk") state.x += state.direction;
	state.visitIn--;
	state.elapsed++;
	// Decide before the first step home, even if the last stop was the edge letter.
	if (
		!state.requested &&
		state.stops.length &&
		state.route &&
		state.elapsed === 16 + state.route.out + state.route.hold
	) {
		continueVisit(state, credit, state.stops.shift(), state.route.end);
		return;
	}
	if (state.elapsed < state.duration) return;
	state.elapsed = 0;

	if (state.resting && state.action === "walk") {
		play(state, state.bed);
		return;
	}
	if (state.visiting) {
		state.visiting = false;
		if (!state.requested) {
			// Start with a walk, then mix longer outings with quick visits.
			const choices = state.lastVisit
				? [...tours, ["lean"], ["credit"], ["sit"], ["peek"]]
				: tours.slice(0, 3);
			if (state.character.hello) {
				const favorite =
					state.character.hello === "send"
						? ["credit"]
						: state.character.hello === "hide"
							? ["peek", "sit"]
							: ["cross", "sit"];
				choices.push(favorite, favorite);
			}
			const available = choices.filter(([first]) => first !== state.lastVisit);
			state.stops = [...available[between(0, available.length - 1)]];
		}
		state.action = state.requested ?? state.stops.shift();
		state.requested = null;
		state.lastVisit = state.action;
		state.duration = durations[state.action];
		state.route = null;
		return;
	}
	if (state.action !== "idle") {
		if (visits.includes(state.action)) {
			state.route = null;
			state.visitIn = state.requested ? 0 : between(480, 960);
		}
		state.action = "idle";
		state.duration = state.requested
			? 1
			: trust <= -2
				? between(68, 110)
				: trust >= 3
					? between(24, 56)
					: between(28, 84);
		if (!state.requested && state.character.heads) {
			const first = state.character.favorites[0];
			if (first === "nap" || first === "look") state.duration += 16;
			if (first === "dance" || first === "walk" || first === "hop") state.duration -= 10;
		}
		return;
	}

	if (!state.requested && state.quiet >= 16 * 60) {
		state.resting = true;
		state.bed = credit && trust > 0 ? "lean" : "nap";
		const target = trust > 0 ? 16 : trust <= -2 ? 48 : state.x;
		if (target === state.x) play(state, state.bed);
		else {
			state.action = "walk";
			state.direction = Math.sign(target - state.x);
			state.duration = Math.abs(target - state.x);
		}
		return;
	}
	// Favor small movements. Keep the last two choices out of the draw.
	const rare = ["debug", "catch", "sneeze"];
	const choices = [
		...daily(new Date().getHours()),
		...state.character.favorites,
		...state.character.favorites,
		...state.character.favorites,
		...(trust >= 3
			? ["love", "wave", "wink"]
			: trust <= -2
				? ["shy", "look", "inspect"]
				: trust > 0
					? ["wave", "proud"]
					: []),
		...(Math.random() < 0.09 ? rare : []),
		...(state.character.heads
			? ["signature", "signature", "signature", "signature", "signature"]
			: ["scarf"]),
		"inspect",
		"stretch",
		"yawn",
		"proud",
		"look",
		"look",
		"nod",
		"nod",
		"type",
		"type",
		"walk",
		"walk",
		"wave",
		"hop",
		"coffee",
		"nap",
		"wink",
		"dance",
	].filter((action) => !state.recent.includes(action));
	const visit = credit && state.visitIn <= 0;
	const options = choices.filter((action) => rare.includes(action));
	const action = visit
		? "walk"
		: options.length
			? options[between(0, options.length - 1)]
			: choices[between(0, choices.length - 1)];
	state.recent = [action, state.recent[0]];
	state.action = action;
	if (action === "walk") {
		const target = visit ? 16 : state.x < 32 ? between(35, 48) : between(16, 29);
		state.direction = Math.sign(target - state.x);
		state.duration = Math.abs(target - state.x);
		state.visiting = visit;
		if (!state.duration) {
			state.action = "idle";
			state.duration = 1;
		}
	} else state.duration = durations[action];
}

// Measure text nodes without wrapping or changing the credit's markup.
