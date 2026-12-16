import { between } from "./timing.js";

export function chooseHello(activity, previous, canHide, character) {
	const { mood } = character.memory;
	const choices = ["wave", "send"];
	if (character.hello && (canHide || character.hello !== "hide"))
		choices.push(character.hello, character.hello, character.hello);
	if (mood() === "Affectionate") choices.push("send", "send", "send");
	if (mood() === "Wary" && canHide) choices.push("hide", "hide", "hide", "hide");
	if (canHide) choices.push("hide");
	if (["walk", "cross", "dance", "hop"].includes(activity)) choices.push("wave", "wave");
	if (["coffee", "nap", "lean", "sit", "love"].includes(activity)) choices.push("send", "send");
	if (canHide && ["peek", "look", "wink"].includes(activity)) choices.push("hide", "hide", "hide");
	const available = choices.filter((choice) => choice !== previous);
	return available[between(0, available.length - 1)];
}
// Run on a separate clock so even a half-finished step or peek resumes in place.
export function helloPose(hello, base, box, name, x) {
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
			y: py + (top - py) * progress - 60 * scale * progress * (1 - progress) + (dip + tuck) * scale,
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
export const tapLengths = {
	signature: 40,
	wave: 24,
	pet: 36,
	shy: 32,
	excited: 32,
	dizzy: 44,
	love: 24,
	wink: 24,
	dance: 32,
};
export function tapMood(count, activity, previous, character) {
	const { trust } = character.memory;
	if (count >= 4) return "dizzy";
	if (count >= 2) return "excited";
	const choices = ["shy", "love", "wink", "dance", "excited"];
	if (character.heads) choices.push(character.tap, character.tap, "signature", "signature");
	if (trust >= 3) choices.push("love", "love");
	if (trust <= -2) choices.push("shy", "shy");
	if (["nap", "lean", "sit", "peek", "coffee"].includes(activity)) choices.push("shy", "shy");
	if (["walk", "hop", "cross", "wave"].includes(activity)) choices.push("excited", "excited");
	const available = choices.filter((choice) => choice !== previous && choice !== activity);
	return available[between(0, available.length - 1)];
}
