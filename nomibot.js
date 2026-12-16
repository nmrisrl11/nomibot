// Load once with <script defer src="nomibot.js"></script>, then place <nomi-bot></nomi-bot>.
// Optional: place <nomi-bot credit="maker"></nomi-bot> after <span id="maker">Created by <strong>Nomer</strong></span>.
(() => {
	if (typeof window === "undefined" || !window.customElements || customElements.get("nomi-bot"))
		return;
	const recoveryTime = 5 * 60 * 1000;
	let changed = Date.now();
	const memoryKey = "nomibot.twig.trust.v1";
	let trust = 0;
	try {
		const saved = Number(localStorage.getItem(memoryKey));
		if (Number.isInteger(saved) && saved >= -4 && saved <= 3) trust = saved;
		const time = Number(localStorage.getItem(memoryKey + ".time"));
		if (time > 0 && time <= changed) changed = time;
	} catch {
		/* Storage can be disabled in embedded pages. */
	}
	function mood() {
		return trust >= 3 ? "Affectionate" : trust <= -2 ? "Wary" : trust > 0 ? "Friendly" : "Curious";
	}
	function recover() {
		if (trust >= 0) return;
		const steps = Math.floor((Date.now() - changed) / recoveryTime);
		if (steps > 0) remember(Math.min(0, trust + steps), changed + steps * recoveryTime);
	}
	recover();
	function remember(value, time = Date.now()) {
		changed = time;
		trust = Math.max(-4, Math.min(3, value));
		try {
			localStorage.setItem(memoryKey, String(trust));
			localStorage.setItem(memoryKey + ".time", String(changed));
		} catch {
			/* Keep playing in memory. */
		}
		document.dispatchEvent(new Event("nomibot-mood"));
	}
	const colors = {
		k: "#202034",
		s: "#555472",
		b: "#9695ae",
		w: "#fff3d9",
		h: "#fffef2",
		o: "#ff7335",
		r: "#cc4230",
		y: "#ffcb63",
		c: "#68f6e2",
		p: "#ff9786",
		v: "#b49aff",
	};
	const boot = ["kssk.", "koook", "kkkkk"];
	const glove = [".kk.", "kwwk", "kbbk", ".kk."];
	const sprout = ["......kkkk", "kkk..kyook", "kyokkoork.", ".krkkkkk..", "..kkk....."];

	const shell = [
		".kkkkkkkkkkkkkkkk.",
		"khhhhhhhhhhhhhhhwk",
		"kwkkkkkkkkkkkkkkbk",
		"kwksssssssssssskbk",
		"kwkkkkkkkkkkkkkkbk",
		"kwkkkkkkkkkkkkkkbk",
		"kwkkkkkkkkkkkkkkbk",
		"kwkkkkkkkkkkkkkkbk",
		"kwkkkkkkkkkkkkkkbk",
		"kwkkkkkkkkkkkkkkbk",
		"kwbbbbbbbbbbbbbbbk",
		"kwwwwwwwwwwwwoowbk",
		".kkkkkkkkkkkkkkkk.",
		"...kyooooooorrk...",
		"....kkkkkkkkkk....",
		".....kbbssbbk.....",
		".....kssbbssk.....",
		".....kkkkkkkk.....",
	];
	const smile = [".yy....yy.", "y..y..y..y", "..........", "...c..c...", "....cc...."];
	const heart = [".pp.pp.", "ppppppp", "ppppppp", ".pprrr.", "..prr..", "...r..."];
	const arc = [0, -1, -1, 2, 4, 5, 5, 4, 2, 0, -1, 0];

	// Use the sprite clock so time doesn't advance while paused or offscreen.
	const between = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
	const durations = {
		debug: 64,
		scarf: 32,
		inspect: 40,
		proud: 36,
		yawn: 36,
		stretch: 32,
		sneeze: 28,
		catch: 48,
		love: 32,
		shy: 32,
		wave: 24,
		hop: 12,
		coffee: 56,
		nap: 72,
		wink: 24,
		dance: 32,
		look: 38,
		type: 34,
		nod: 20,
		credit: 48,
		sit: 60,
		cross: 12,
		peek: 68,
		lean: 92,
	};
	const visits = ["credit", "cross", "sit", "peek", "lean"];
	const tours = [
		["cross", "sit", "peek"],
		["cross", "sit"],
		["cross", "peek"],
		["sit", "peek"],
		["peek", "sit"],
	];

	function startRoutine() {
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

	function continueVisit(state, credit, action, from) {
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
	function play(state, action) {
		state.action = action;
		state.elapsed = 0;
		state.duration = durations[action];
	}
	function advance(state, credit) {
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
			...(trust >= 3
				? ["love", "wave", "wink"]
				: trust <= -2
					? ["shy", "look", "inspect"]
					: trust > 0
						? ["wave", "proud"]
						: []),
			...(Math.random() < 0.09 ? rare : []),
			"scarf",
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
	function creditContent(credit) {
		return credit.querySelector('slot[name="credit"]')?.assignedElements()[0] ?? credit;
	}
	function letterCenters(credit) {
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
					centers.push(
						Math.max(0, Math.min(1, (rect.left + rect.width / 2 - box.left) / box.width)),
					);
			}
		}
		return centers.length ? centers.sort((a, b) => a - b) : [0.5];
	}

	function planVisit(state, credit, start) {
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

	function visitPose(state, box, name, still) {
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
	function spriteX(mode, frame, state) {
		const stride = frame % 64;
		return mode === "auto" ? state.x : mode === "walk" ? 16 + Math.min(stride, 64 - stride) : 32;
	}

	function chooseHello(activity, previous, canHide) {
		const choices = ["wave", "send"];
		if (mood() === "Affectionate") choices.push("send", "send", "send");
		if (mood() === "Wary" && canHide) choices.push("hide", "hide", "hide", "hide");
		if (canHide) choices.push("hide");
		if (["walk", "cross", "dance", "hop"].includes(activity)) choices.push("wave", "wave");
		if (["coffee", "nap", "lean", "sit", "love"].includes(activity)) choices.push("send", "send");
		if (canHide && ["peek", "look", "wink"].includes(activity))
			choices.push("hide", "hide", "hide");
		const available = choices.filter((choice) => choice !== previous);
		return available[between(0, available.length - 1)];
	}
	// Run on a separate clock so even a half-finished step or peek resumes in place.
	function helloPose(hello, base, box, name, x) {
		const scale = box.width / 64;
		const startX = base?.x ?? box.left + x * scale;
		const startY = base?.y ?? box.top + 33 * scale;
		const cursor = name.left + name.width * hello.target;
		// A heart travels to the pointer, so leave room beside it on the lettering.
		const goalX = hello.onText
			? hello.kind === "send"
				? startX
				: cursor
			: base
				? startX
				: box.left + 16 * scale;
		const goalY = base?.clip ?? startY;
		const travel = hello.travel;
		const t = hello.frame - 7;
		const returning = t >= travel + hello.hold;
		const walking = t >= 0 && (t < travel || returning);
		const progress = travel
			? Math.max(0, Math.min(1, (returning ? 2 * travel + hello.hold - t : t) / travel))
			: 0;
		const px = startX + (goalX - startX) * progress;
		const py =
			startY + (goalY - startY) * Math.min(1, hello.frame / 7, (2 * travel + hello.hold - t) / 7);
		const time = t - travel;
		if (hello.kind === "hide" && time >= 0 && !returning) {
			const top = name.top + 3;
			const edge = Math.min(time, hello.hold - time);
			// From the ground, hop over the last letter before ducking out of sight.
			const jump = hello.onText ? 0 : 12;
			const progress = jump ? Math.min(1, edge / jump) : 1;
			const spot = hello.onText ? px : Math.max(cursor, name.right - 14 * scale);
			const dip = Math.max(0, Math.min(1, (edge - jump) / 8)) * 10;
			const tuck = Math.max(0, Math.min(1, (edge - jump - 14) / 6)) * 16;
			return {
				x: px + (spot - px) * progress,
				y:
					py +
					(top - py) * progress -
					60 * scale * progress * (1 - progress) +
					(dip + tuck) * scale,
				clip: progress >= 0.33 ? top : undefined,
				action: progress < 1 ? "look" : "peek",
				time: time - jump,
				left: true,
			};
		}
		return {
			x: px,
			y: py,
			clip: base?.clip,
			action: t < 0 ? "look" : walking ? "walk" : hello.kind,
			time: walking ? (returning ? time - hello.hold : t) : Math.max(0, time),
			left: walking ? (returning ? goalX > startX : goalX < startX) : cursor < startX,
			gaze: x + (cursor - px) / scale,
		};
	}
	const tapLengths = {
		wave: 24,
		pet: 36,
		shy: 32,
		excited: 32,
		dizzy: 44,
		love: 24,
		wink: 24,
		dance: 32,
	};
	function tapMood(count, activity, previous) {
		if (count >= 4) return "dizzy";
		if (count >= 2) return "excited";
		const choices = ["shy", "love", "wink", "dance", "excited"];
		if (trust >= 3) choices.push("love", "love");
		if (trust <= -2) choices.push("shy", "shy");
		if (["nap", "lean", "sit", "peek", "coffee"].includes(activity)) choices.push("shy", "shy");
		if (["walk", "hop", "cross", "wave"].includes(activity)) choices.push("excited", "excited");
		const available = choices.filter((choice) => choice !== previous && choice !== activity);
		return available[between(0, available.length - 1)];
	}

	const softBounce = [0, 1, -1, -2, -1, 0, 0];
	const highBounce = [0, 1, -2, -4, -5, -4, -2, 0, -1, -2, -1, 0];
	const tossSpeed = 0.9;

	// Estimate release velocity from the last part of the gesture, in CSS pixels/ms.
	function samplePointer(press, event) {
		const samples = press.samples;
		const now = event.timeStamp;
		samples.push({ x: event.clientX, y: event.clientY, time: now });
		while (samples.length > 1 && samples[0].time < now - 100) samples.shift();
		const first = samples[0];
		const elapsed = Math.max(32, now - first.time);
		return { vx: (event.clientX - first.x) / elapsed, vy: (event.clientY - first.y) / elapsed };
	}

	function setLanding(drag, x, box, bounds, name) {
		const scale = box.width / 64;
		const margin = 15 * scale;
		drag.x = Math.max(bounds.left + margin, Math.min(bounds.right - margin, x));
		drag.onText = !!name && drag.x >= name.left - margin && drag.x <= name.right + margin;
		drag.textTop = name ? name.top + 3 : undefined;
		drag.leftEdge = name?.left;
		drag.rightEdge = name?.right;
		drag.ledge = name ? name.right + 8 * scale : undefined;
		drag.floor = drag.onText ? drag.textTop : box.top + 33 * scale;
		drag.ceiling = bounds.top + 27 * scale;
	}

	function releaseDrag(drag, velocity, box, bounds, credit, streak) {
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
		const wall = side < 0 ? bounds.left + 15 * scale : bounds.right - 15 * scale;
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
			const centers = letterCenters(credit).map((center) => name.left + center * name.width);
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
			const spot = Math.min(name.right - inset, Math.max(name.left + inset, drag.x));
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
	function planReturn(drag, scale) {
		const originX = drag.retreat?.spot ?? drag.x;
		const distance = drag.homeX - originX;
		drag.steps = Math.max(8, Math.ceil(Math.abs(distance) / scale));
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
	function carryPose(drag, home, scale) {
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
	function drawTwig(ctx, frame, mode, reaction, age, pointer, state, pose) {
		function stamp(x, y, rows) {
			rows.forEach((row, i) => {
				for (let j = 0; j < row.length; j++) {
					if (row[j] === ".") continue;
					ctx.fillStyle = colors[row[j]];
					ctx.fillRect(x + j, y + i, 1, 1);
				}
			});
		}
		const auto = mode === "auto";
		const action = reaction || pose?.action || (auto ? state.action : mode);
		const f = reaction
			? age
			: (pose?.time ?? (auto ? state.elapsed : frame % (durations[action] ?? 960)));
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
		const lift = pose?.crouch && !reaction ? -1 : (arc[jump] ?? 0);
		const bob = sleepy
			? -2 + Number(f % 48 > 35)
			: Number(Math.abs(step) === 2 || (!walking && !reaction && frame % 48 >= 36));
		const blink = (sitting ? f : frame) % 60 >= 58 || (action === "nod" && f >= 6 && f < 11);
		ctx.clearRect(0, 0, 64, 36);
		ctx.save();
		ctx.translate(x, 33);
		if (waving && pose?.left) ctx.scale(-1, 1);
		ctx.fillStyle = "#84789055";
		if (!pose) ctx.fillRect(-8 + Math.max(0, lift), 0, 16 - 2 * Math.max(0, lift), 1);
		ctx.translate(0, -Math.max(0, lift));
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
			stamp(4, -10, [".kkkkkk...", "kyyooorkkk", "kroooooork", ".kkkkkkkkk"]);
			const breath = Number(state.resting ? frame % 48 > 32 : f > 31);
			stamp(-8, -23 - breath, sprout);
			stamp(-12, -18 - breath, shell.slice(0, 14));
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
		ctx.translate(
			dancing ? (beat ? 1 : -1) : sway,
			(shy && f > 3 ? 1 : 0) - bob - Math.min(0, lift),
		);

		// Keep the collar fixed and let the tip trail behind the walk.
		const breeze = Math.floor((sitting ? f : frame) / (walking || dancing ? 3 : 9)) % 8;
		const flutter = adjusting ? -2 + beat : [0, 0, -1, -1, 0, 1, 0, 0][breeze];
		ctx.save();
		if ((walking && left) || (pose?.left && !waving)) ctx.scale(-1, 1);
		stamp(-11, -8, ["kkkkkkk", "kyoorok", "korrkkk", "kkk...."]);
		stamp(-14, -8 + flutter - Number(walking || lift > 0), [".kkk", "kkyoo", "koorr", "kkkk."]);
		ctx.restore();
		if (action === "nod") ctx.translate(0, [0, 1, 2, 1, 0][Math.floor(f / 4)]);
		stamp(
			-5 + Number(dancing && beat) + (action === "nod" ? [0, -1, 0, 1, 0][Math.floor(f / 4)] : 0),
			-25,
			sprout,
		);
		stamp(-9, -20, shell);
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

		if (held) {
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
			for (const eye of [-4, 2])
				stamp(eye + glance, -16, blink ? ["..", "cc"] : ["hc", "cc", "cc"]);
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
	const characters = new Map([["twig", { name: "Twig", draw: drawTwig }]]);
	customElements.define(
		"nomi-bot",
		class extends HTMLElement {
			get character() {
				return characters.get(this.getAttribute("character")) ?? characters.get("twig");
			}
			get mood() {
				return mood();
			}
			resetTrust() {
				document.dispatchEvent(new Event("nomibot-reset"));
				remember(0);
			}
			static observedAttributes = ["mode", "paused", "seasonal", "character", "credit"];
			connectedCallback() {
				const root = this.shadowRoot ?? this.attachShadow({ mode: "open" });
				const style = document.createElement("style");
				style.textContent = `
 :host{display:inline-block;position:relative;width:128px;max-width:100%;vertical-align:middle}
 i{position:absolute;pointer-events:none;width:14px;height:12px;background:#ef536b;clip-path:polygon(14% 0,43% 0,43% 17%,57% 17%,57% 0,86% 0,86% 17%,100% 17%,100% 50%,86% 50%,86% 67%,71% 67%,71% 83%,57% 83%,57% 100%,43% 100%,43% 83%,29% 83%,29% 67%,14% 67%,14% 50%,0 50%,0 17%,14% 17%)}
 button{display:block;background:none;border:0;padding:0;width:100%;cursor:pointer;border-radius:6px;touch-action:none;user-select:none;-webkit-tap-highlight-color:transparent}
 button[data-dragging]{cursor:grabbing}
 button:disabled{cursor:default}
 button:focus-visible{background:#5387ec30;outline:2px solid #5387ec;outline-offset:-3px}
button:focus-visible canvas{box-shadow:inset 0 3px #4075d9,inset 0 -3px #4075d9}
 canvas{display:block;width:100%;height:auto;image-rendering:pixelated}`;
				const character = this.character;
				const button = document.createElement("button");
				button.type = "button";
				button.setAttribute("aria-label", "Say hello to " + character.name);
				button.setAttribute("aria-keyshortcuts", "P");
				button.setAttribute(
					"aria-description",
					"Rub " + character.name + "’s head back and forth or press P to pet.",
				);
				const canvas = document.createElement("canvas");
				canvas.width = 64;
				canvas.height = 36;
				button.append(canvas);
				const gift = document.createElement("i");
				gift.setAttribute("aria-hidden", "true");
				gift.hidden = true;
				root.replaceChildren(style, button, gift);
				const ctx = canvas.getContext("2d");
				const motion = matchMedia("(prefers-reduced-motion: reduce)");
				let visible = false,
					timer,
					frame = 0,
					age = 0,
					taps = 0,
					lastTap = -Infinity,
					previousMood,
					tapTimer;
				function clearTap() {
					clearTimeout(tapTimer);
					reaction = null;
					lastTap = -Infinity;
				}
				let reaction = null,
					pointer = null;
				const routine = () => ({
					...startRoutine(),
					month: this.hasAttribute("seasonal") ? new Date().getMonth() + 1 : 0,
				});
				let state = routine();
				const targetId = this.getAttribute("credit");
				const credit = targetId ? this.getRootNode().getElementById(targetId) : null;
				const mode = () => this.getAttribute("mode") ?? "auto";
				let lastToss = -Infinity,
					tosses = 0;
				let cursor = null,
					lastPet = -Infinity;
				const forgetCursor = () => {
					cursor = null;
					state.tracking = null;
				};
				const resetMemory = () => {
					tosses = 0;
					state.milestone = false;
					lastToss = lastPet = -Infinity;
					forgetCursor();
				};
				const trackCursor = (event) => {
					if (
						event.pointerType !== "mouse" ||
						event.buttons ||
						motion.matches ||
						!visible ||
						button.disabled ||
						mode() !== "auto"
					)
						return;
					if (trust < 3 && trust > -2) return;
					const box = this.getBoundingClientRect();
					cursor = { x: ((event.clientX - box.left) * 64) / box.width, until: frame + 24 };
				};
				function approach() {
					state.tracking = null;
					if (
						!cursor ||
						cursor.until <= frame ||
						state.requested ||
						state.visiting ||
						(credit && state.visitIn <= 0)
					)
						return false;
					if (!["idle", "look", "nod", "type"].includes(state.action)) return false;
					const friendly = trust >= 3;
					if (!friendly && trust > -2) return false;
					const delta = cursor.x - state.x;
					const distance = Math.abs(delta);
					const gaze = Math.sign(delta);
					// Leave the head still within reach so a cautious Twig can be petted.
					if (!friendly && (distance > 30 || distance < 10)) return false;
					state.action = "idle";
					const direction = friendly ? gaze : -gaze;
					const next = Math.max(16, Math.min(48, state.x + direction));
					const moving = next !== state.x && (friendly ? distance > 6 : distance < 22);
					state.tracking = { gaze, moving };
					if (moving) {
						state.direction = direction;
						state.x = next;
					}
					state.visitIn--;
					return true;
				}
				let press = null,
					drag = null,
					ignoreClick = false;
				let stroke = null,
					currentPose = null;
				let hello = null,
					lastHello,
					pendingTarget = null,
					stillTimer;
				function stopHello() {
					hello = null;
					pendingTarget = null;
					clearTimeout(stillTimer);
				}
				// Move the hit area with Twig, keeping the host's layout box fixed.
				const positionVisit = () => {
					if (!credit || state.action === "credit" || !visits.includes(state.action)) {
						return null;
					}
					state.route ??= planVisit(state, credit);
					const box = this.getBoundingClientRect();
					const name = credit.getBoundingClientRect();
					const pose = visitPose(state, box, name, motion.matches);
					// A new preview can start from the current letter, without a trip back to the floor.
					if (
						state.requested &&
						!state.route.returning &&
						state.action !== "lean" &&
						state.elapsed >= 16 &&
						state.duration - state.elapsed > 16 &&
						pose.y === name.top + 3 &&
						name.width > 0
					) {
						const from = (pose.x - name.left) / name.width;
						if (["sit", "cross", "peek"].includes(state.requested)) {
							continueVisit(state, credit, state.requested, from);
							state.requested = null;
						} else {
							const route = state.route;
							route.returning = true;
							route.end = from;
							route.back = Math.ceil((Math.abs(route.edge - from) * name.width) / 16) * 8;
							state.elapsed = 16 + route.out + route.hold;
							state.duration = state.elapsed + route.back + 16;
						}
					}
					return pose;
				};
				const paint = () => {
					let pose = positionVisit();
					if (pose || hello || drag) {
						const box = this.getBoundingClientRect();
						const x = spriteX(mode(), frame, state);
						if (hello) {
							pose = helloPose(hello, pose, box, credit.getBoundingClientRect(), x);
						}
						if (reaction && pose?.clip !== undefined && !drag) {
							// Rise just enough to show the face, then duck back to the saved depth.
							const reveal = motion.matches
								? 1
								: Math.min(1, age / 4, (tapLengths[reaction] - age) / 4);
							pose.y -= Math.max(0, pose.y - pose.clip - (8 * box.width) / 64) * reveal;
						}
						if (drag) {
							const home = pose ?? {
								x: box.left + (x * box.width) / 64,
								y: box.top + (33 * box.width) / 64,
							};
							pose = carryPose(drag, home, box.width / 64);
							if (reaction === "pet" && pose.clip !== undefined) {
								pose.y -= Math.max(0, pose.y - pose.clip) * Math.min(1, age / 10);
							}
						}
						const dx = Math.round(pose.x - box.left - (x * box.width) / 64);
						const dy = Math.round(pose.y - box.top - (33 * box.width) / 64);
						button.style.transform = "translate(" + dx + "px," + dy + "px)";
						const cut = pose.clip === undefined ? 0 : Math.max(0, box.bottom + dy - pose.clip);
						button.style.clipPath =
							"inset(0 " +
							((48 - x) / 64) * 100 +
							"% " +
							Math.round(cut) +
							"px " +
							((x - 16) / 64) * 100 +
							"%)";
					} else {
						const x = spriteX(mode(), frame, state);
						button.style.transform = "";
						button.style.clipPath =
							"inset(0 " + ((48 - x) / 64) * 100 + "% 0 " + ((x - 16) / 64) * 100 + "%)";
					}
					currentPose = pose;
					character.draw(
						ctx,
						frame,
						mode(),
						drag && reaction !== "pet" ? null : reaction,
						age,
						pose?.gaze ?? pointer,
						state,
						pose,
					);
					const sending = !drag && !reaction && hello && pose.action === "send" && !motion.matches;
					const giving =
						credit &&
						mode() === "auto" &&
						state.action === "credit" &&
						!reaction &&
						!hello &&
						!drag;
					const f = sending ? pose.time + 2 : state.elapsed;
					gift.hidden = !(giving || sending) || f < 12 || f >= 44;
					if (gift.hidden) return;
					const box = canvas.getBoundingClientRect();
					const target = sending
						? credit
						: (creditContent(credit).querySelector("strong") ?? credit);
					const name = target.getBoundingClientRect();
					const progress = Math.min(1, (f - 12) / 18);
					const dx = name.left + name.width * (sending ? hello.target : 0.5) - box.left;
					const dy = name.top - box.top - 18;
					const startX = sending ? pose.x - box.left - 7 : 4;
					const startY = sending ? pose.y - box.top - box.width * 0.22 - 6 : 12;
					const endY = sending && hello.onText ? pose.y - box.top - box.width * 0.48 - 6 : dy;
					gift.style.left = Math.round(startX + (dx - 7 - startX) * progress) + "px";
					gift.style.top =
						Math.round(startY + (endY - startY) * progress - 12 * Math.sin(Math.PI * progress)) +
						"px";
				};
				function tick() {
					if (reaction === "pet") {
						if (++age >= tapLengths.pet) {
							if (
								drag?.grumpy &&
								(currentPose?.action === "grumpy" ||
									currentPose?.clip !== undefined ||
									currentPose?.action === "dizzy")
							) {
								if (currentPose.clip === undefined) {
									drag.retreat = null;
									planReturn(drag, canvas.getBoundingClientRect().width / 64);
								}
								drag.release = drag.returnAt;
							}
							clearTap();
						}
					} else if (press && !ignoreClick) return;
					else if (drag) {
						drag.age++;
						if (drag.id === null && ++drag.release >= drag.returnAt + drag.steps) drag = null;
					} else if (press) return;
					else if (reaction) {
						if (++age >= tapLengths[reaction]) clearTap();
					} else if (hello) {
						if (++hello.frame >= 7 + hello.hold + 2 * hello.travel) stopHello();
					} else {
						frame++;
						if (frame % 80 === 0) recover();
						if (mode() === "auto") {
							state.quiet = (state.quiet ?? 0) + 1;
							if (!approach()) advance(state, credit);
							// Only the breath and sleep marks change while resting.
							if (
								state.resting &&
								(state.action === "nap" || (state.action === "lean" && state.elapsed === 40)) &&
								frame % 4 !== 0
							)
								return;
						}
						if (pendingTarget !== null) startHello(pendingTarget);
					}
					paint();
				}
				const refresh = () => {
					clearInterval(timer);
					button.disabled = this.hasAttribute("paused");
					if (button.disabled || !visible || document.hidden || motion.matches) {
						cancelDrag();
						forgetCursor();
						pointer = null;
					}
					if (motion.matches) {
						clearTap();
						stopHello();
						frame = mode() === "hop" ? 5 : 12;
						state = routine();
					}
					paint();
					if (!button.disabled && visible && !document.hidden && !motion.matches)
						timer = setInterval(tick, 1000 / 16);
				};
				this.update = (reset) => {
					if (reset) {
						taps = 0;
						forgetCursor();
						cancelDrag();
						clearTap();
						stopHello();
						frame = 0;
						state = routine();
						pointer = null;
					}
					refresh();
				};
				this.greet = (pose = "credit") => {
					wake();
					cancelDrag();
					clearTap();
					stopHello();
					if (
						!credit ||
						button.disabled ||
						mode() !== "auto" ||
						!(pose === "tour" || visits.includes(pose))
					)
						return;
					state.stops = pose === "tour" && !motion.matches ? tours[0].slice(1) : [];
					if (pose === "tour") pose = motion.matches ? "sit" : "cross";
					if (motion.matches) {
						Object.assign(state, {
							x: 16,
							action: pose,
							elapsed: 32,
							duration: durations[pose],
							route: null,
						});
						paint();
						return;
					}
					state.requested = pose;
					if (visits.includes(state.action)) {
						state.visitIn = 0;
						if ((state.action === "lean" && state.elapsed >= 14) || state.action === "credit") {
							state.elapsed = Math.max(state.elapsed, state.duration - 18);
						}
						return;
					}
					state.visitIn = 0;
					state.action = "idle";
					state.duration = 1;
					state.elapsed = 0;
					state.visiting = false;
					paint();
				};
				function cancelDrag() {
					stroke = null;
					const id = press?.id;
					button.removeAttribute("data-dragging");
					press = null;
					drag = null;
					if (id != null && button.hasPointerCapture(id)) button.releasePointerCapture(id);
				}
				function pet() {
					if (button.disabled || drag?.id != null) return;
					const now = performance.now();
					if (now - lastPet >= 900) {
						lastPet = now;
						if (trust < 3) {
							remember(trust + 1);
							state.milestone = trust === 3;
						} else state.milestone = false;
					}
					tosses = 0;
					lastToss = -Infinity;
					clearTap();
					reaction = "pet";
					age = motion.matches ? 12 : 0;
					if (motion.matches)
						tapTimer = setTimeout(() => {
							clearTap();
							paint();
						}, 1500);
					paint();
				}
				button.onkeydown = (event) => {
					if (
						event.key.toLowerCase() === "p" &&
						!event.repeat &&
						!event.ctrlKey &&
						!event.metaKey &&
						!event.altKey
					)
						pet();
				};
				// A short sideways stroke and reversal on the screen or sprout is a pet.
				// Leaving the head or pulling vertically hands the gesture to dragging.
				function rubHead(event) {
					const rect = canvas.getBoundingClientRect();
					const scale = rect.width / 64;
					const x = (event.clientX - rect.left) / scale - spriteX(mode(), frame, state);
					const y = (event.clientY - rect.top) / scale;
					if (Math.abs(x) > 11 || y < 4 || y > 21) {
						stroke = null;
						return false;
					}
					if (!stroke || event.timeStamp - stroke.time > 700) {
						stroke = { start: x, tip: x, time: event.timeStamp };
						return true;
					}
					const dir = Math.sign(stroke.tip - stroke.start);
					if (!dir || dir * (x - stroke.tip) > 0) stroke.tip = x;
					else if (Math.abs(stroke.tip - stroke.start) >= 3 && dir * (stroke.tip - x) >= 3) {
						if (press) {
							press.petting = true;
							ignoreClick = true;
						}
						pet();
						stroke = null;
					}
					return true;
				}
				button.onpointerdown = (event) => {
					if (button.disabled || !event.isPrimary || event.button !== 0) return;
					ignoreClick = false;
					stroke = null;
					const rect = canvas.getBoundingClientRect();
					const scale = rect.width / 64;
					press = {
						id: event.pointerId,
						head: rubHead(event),
						samples: [],
						startX: event.clientX,
						startY: event.clientY,
						x: rect.left + spriteX(mode(), frame, state) * scale,
						y: rect.top + 33 * scale,
					};
					samplePointer(press, event);
					button.setPointerCapture(event.pointerId);
				};
				const movePointer = (event, releasing = false) => {
					if (press?.id === event.pointerId) {
						const { vx, vy } = samplePointer(press, event);
						const dx = event.clientX - press.startX,
							dy = event.clientY - press.startY;
						if (press.petting) return;
						if (
							!ignoreClick &&
							press.head &&
							!releasing &&
							Math.abs(dy) < canvas.clientWidth / 16 &&
							rubHead(event)
						)
							return;
						if (!ignoreClick && Math.hypot(dx, dy) < 5) return;
						if (!ignoreClick) {
							if (reaction === "pet") clearTap();
							stroke = null;
							ignoreClick = true;
							button.setAttribute("data-dragging", "");
							lastTap = -Infinity;
							drag = { id: press.id, age: 0, homeX: drag?.homeX ?? press.x };
						}
						setLanding(
							drag,
							press.x + dx,
							this.getBoundingClientRect(),
							(this.parentElement ?? this).getBoundingClientRect(),
							credit?.getBoundingClientRect(),
						);
						drag.y = Math.min(drag.floor, Math.max(drag.ceiling, press.y + dy));
						drag.fastUntil = !motion.matches && Math.hypot(vx, vy) >= tossSpeed ? drag.age + 3 : 0;
						paint();
						return;
					}
					if (button.disabled || event.pointerType === "touch" || event.buttons) return;
					rubHead(event);
					if (drag || motion.matches) return;
					const rect = canvas.getBoundingClientRect();
					pointer = (64 * (event.clientX - rect.left)) / rect.width;
				};
				button.onpointermove = (event) => movePointer(event);
				button.onpointerleave = () => {
					if (!press) stroke = null;
					pointer = null;
				};
				button.onpointerup = (event) => {
					if (event.pointerId !== press?.id) return;
					// A short one-way flick can finish before it leaves the head.
					if (press.head && !ignoreClick && Math.abs(event.clientX - press.startX) >= 5)
						movePointer(event, true);
					stroke = null;
					button.removeAttribute("data-dragging");
					if (drag?.id === event.pointerId) {
						const box = this.getBoundingClientRect();
						const scale = box.width / 64;
						const velocity = samplePointer(press, event);
						const tossed = !motion.matches && Math.hypot(velocity.vx, velocity.vy) >= tossSpeed;
						if (tossed) {
							tosses = event.timeStamp - lastToss < 15000 ? tosses + 1 : 1;
							// One toss is play. Repeated throws take several pets to undo.
							remember(tosses === 1 ? trust - 1 : Math.min(-3, trust - 2));
							lastToss = event.timeStamp;
						}
						releaseDrag(
							drag,
							velocity,
							box,
							(this.parentElement ?? this).getBoundingClientRect(),
							credit,
							tossed ? tosses : 0,
						);
						if (tosses >= 3) tosses = 0;
						planReturn(drag, scale);
						pointer = null;
						if (motion.matches) drag = null;
						paint();
					}
					press = null;
				};
				button.onpointercancel = button.onlostpointercapture = (event) => {
					if (event.pointerId !== press?.id) return;
					cancelDrag();
					paint();
				};
				button.onclick = (event) => {
					if (ignoreClick && event.detail !== 0) return;
					// Let the dizzy animation finish instead of looping it on every tap.
					if (reaction === "dizzy") return;
					const now = performance.now();
					taps = now - lastTap < 750 ? taps + 1 : 1;
					lastTap = now;
					const activity = mode() === "auto" ? state.action : mode();
					reaction = tapMood(taps, activity, previousMood);
					previousMood = reaction;
					age = motion.matches ? 12 : 0;
					if (motion.matches) {
						clearTimeout(tapTimer);
						tapTimer = setTimeout(() => {
							clearTap();
							paint();
						}, 1500);
					}
					paint();
				};
				let away = null;
				function wake() {
					state.quiet = 0;
					if (!state.resting || button.disabled) return;
					state.resting = false;
					if (state.action === "lean") state.elapsed = state.duration - Math.min(14, state.elapsed);
					else if (state.action === "nap") play(state, "stretch");
				}
				const observer = new IntersectionObserver((entries) => {
					const entering = entries.at(-1).isIntersecting;
					if (!entering && visible) away = Date.now();
					if (entering && !visible) {
						recover();
						if (
							mode() === "auto" &&
							!motion.matches &&
							!button.disabled &&
							!state.requested &&
							(away === null || Date.now() - away >= 20000)
						) {
							wake();
							if (!reaction && !hello) {
								reaction =
									trust <= -2 ? "shy" : trust >= 3 ? "love" : away === null ? "wave" : "wink";
								age = 0;
							}
						}
					}
					visible = entries.at(-1).isIntersecting;
					refresh();
				});
				observer.observe(this);
				const resize = new ResizeObserver(paint);
				function startHello(target) {
					const base = positionVisit();
					const onText = base && state.action !== "lean";
					// Finish a jump before stopping to greet the visitor.
					if (
						onText &&
						!motion.matches &&
						(state.elapsed < 16 || state.duration - state.elapsed <= 16)
					) {
						pendingTarget = target;
						return;
					}
					pendingTarget = null;
					const activity = reaction ?? (mode() === "auto" ? state.action : mode());
					const kind =
						hello?.kind ?? chooseHello(activity, lastHello, !motion.matches && activity !== "lean");
					lastHello = kind;
					const hold = kind === "hide" ? (onText ? 46 : 70) : kind === "send" ? 44 : 24;
					const name = credit.getBoundingClientRect();
					const distance = onText
						? kind === "send"
							? 0
							: Math.abs(base.x - name.left - target * name.width)
						: base
							? 0
							: ((spriteX(mode(), frame, state) - 16) * canvas.clientWidth) / 64;
					hello = { kind, hold, target, onText, frame: 0, travel: Math.ceil(distance / 16) * 8 };
				}
				const creditEvents = new AbortController();
				const area = this.parentElement ?? this;
				const options = { signal: creditEvents.signal };
				for (const type of ["pointermove", "pointerdown", "keydown", "focusin", "click"])
					area.addEventListener(type, wake, options);
				area.addEventListener("pointermove", trackCursor, options);
				area.addEventListener("pointerleave", forgetCursor, options);
				document.addEventListener("nomibot-reset", resetMemory, options);
				if (credit) {
					const respond = (event) => {
						if (press || drag) return;
						if (button.disabled || (event.type !== "click" && event.pointerType !== "mouse"))
							return;
						if (
							event.type === "pointermove" &&
							pendingTarget === null &&
							(!hello || hello.frame >= 7)
						)
							return;
						const name = credit.getBoundingClientRect();
						if (!name.width) return;
						const target =
							event.type === "click" && event.detail === 0
								? 0.5
								: Math.max(0.04, Math.min(0.96, (event.clientX - name.left) / name.width));
						if (hello) {
							if (hello.frame < 7) {
								const elapsed = hello.frame;
								startHello(target);
								hello.frame = elapsed;
							}
							return;
						}
						startHello(target);
						if (motion.matches) {
							hello.frame = 7;
							hello.travel = 0;
							stillTimer = setTimeout(() => {
								stopHello();
								paint();
							}, 1500);
						}
						paint();
					};
					for (const type of ["pointerenter", "pointermove", "click"])
						credit.addEventListener(type, respond, { signal: creditEvents.signal });
					resize.observe(this);
					resize.observe(credit);
					if (this.parentElement) resize.observe(this.parentElement);
				}
				motion.addEventListener("change", refresh);
				document.addEventListener("visibilitychange", refresh);
				this.cleanup = () => {
					cancelDrag();
					clearTap();
					stopHello();
					creditEvents.abort();
					clearInterval(timer);
					observer.disconnect();
					resize.disconnect();
					motion.removeEventListener("change", refresh);
					document.removeEventListener("visibilitychange", refresh);
				};
				refresh();
			}
			attributeChangedCallback(name, before, after) {
				if (before === after) return;
				if (this.update && (name === "character" || name === "credit")) {
					this.cleanup();
					this.connectedCallback();
					return;
				}
				this.update?.(name !== "paused");
			}
			disconnectedCallback() {
				this.cleanup();
				this.update = undefined;
				this.greet = undefined;
			}
		},
	);
	customElements.define(
		"nomi-footer",
		class extends HTMLElement {
			static observedAttributes = ["character", "credit", "hide-credit", "paused", "seasonal"];
			attributeChangedCallback() {
				this.sync?.();
			}
			connectedCallback() {
				if (!this.shadowRoot) {
					const root = this.attachShadow({ mode: "open" });
					const style = document.createElement("style");
					style.textContent = `
 :host{display:block;color:inherit;font:14px/1.4 system-ui,sans-serif}
 .row{display:flex;align-items:center;justify-content:center;gap:6px;padding:48px 18px 6px;position:relative;direction:ltr}
 #maker{min-width:0;overflow-wrap:anywhere;text-align:center}
 #maker:not([hidden]){display:flex}
 button,::slotted(button){background:none;border:0;padding:0;color:inherit;font:inherit;cursor:pointer;min-height:28px}
 button:focus-visible,::slotted(button:focus-visible){outline:2px solid currentColor;outline-offset:2px}
 ::slotted(*){min-width:0;overflow-wrap:anywhere}
 #pause{position:absolute;top:2px;right:2px;width:28px;font-size:13px}
 nomi-bot{flex:0 0 min(128px,46%)}
 :host([hide-credit]) .row{padding-top:26px}
 `;
					const row = document.createElement("div");
					row.className = "row";
					const maker = document.createElement("div");
					maker.id = "maker";
					const slot = document.createElement("slot");
					slot.name = "credit";
					const fallback = document.createElement("button");
					fallback.type = "button";
					fallback.setAttribute("part", "credit");
					slot.append(fallback);
					maker.append(slot);
					const bot = document.createElement("nomi-bot");
					bot.setAttribute("part", "bot");
					const pause = document.createElement("button");
					pause.id = "pause";
					pause.type = "button";
					pause.setAttribute("part", "pause");
					let localPause = false;
					const motion = matchMedia("(prefers-reduced-motion: reduce)");
					const playback = () => {
						const forced = this.hasAttribute("paused");
						bot.toggleAttribute("paused", forced || localPause);
						pause.hidden = motion.matches || forced;
						pause.textContent = localPause ? "▶" : "Ⅱ";
						pause.title = (localPause ? "Play " : "Pause ") + bot.character.name;
						pause.setAttribute("aria-label", pause.title);
					};
					pause.onclick = () => {
						localPause = !localPause;
						playback();
					};
					this.sync = () => {
						const label = this.getAttribute("credit");
						const hidden =
							this.hasAttribute("hide-credit") ||
							(label !== null && !label.trim() && !slot.assignedElements().length);
						maker.hidden = hidden;
						if (label === null) {
							const name = document.createElement("strong");
							name.textContent = "Nomer";
							fallback.replaceChildren("Created by ", name);
						} else fallback.textContent = label;
						bot.setAttribute("character", this.getAttribute("character") || "twig");
						if (hidden) bot.removeAttribute("credit");
						else bot.setAttribute("credit", "maker");
						bot.toggleAttribute("seasonal", this.hasAttribute("seasonal"));
						playback();
					};
					slot.onslotchange = this.sync;
					this.subscribe = () => {
						motion.addEventListener("change", playback);
						this.cleanup = () => motion.removeEventListener("change", playback);
					};
					row.append(maker, bot, pause);
					// Configure the bot before connecting it to the shadow tree.
					this.sync();
					root.append(style, row);
				}
				this.subscribe();
				this.sync();
			}
			disconnectedCallback() {
				this.cleanup?.();
			}
		},
	);
})();
