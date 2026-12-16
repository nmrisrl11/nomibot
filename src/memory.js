const recoveryTime = 5 * 60 * 1000;
export function createMemory(id) {
	let changed = Date.now();
	const memoryKey = "nomibot." + id + ".trust.v1";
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
	function remember(value, time = Date.now()) {
		changed = time;
		trust = Math.max(-4, Math.min(3, value));
		try {
			localStorage.setItem(memoryKey, String(trust));
			localStorage.setItem(memoryKey + ".time", String(changed));
		} catch {
			/* Keep playing in memory. */
		}
		document.dispatchEvent(new CustomEvent("nomibot-mood", { detail: id }));
	}
	return {
		get trust() {
			return trust;
		},
		mood,
		recover,
		remember,
	};
}
