// Shared only at authoring time. The generator emits independent definitions.
const faces = [
	"cc....cc/cc....cc//..c..c/...cc",
	".c....c./c.c..c.c//..cccc",
	"ccc..ccc/.c....c.//...cc",
	"cc....cc/c......c//..c..c/...cc",
	"c......c/.cc..cc//...cc",
	".cc..cc./.cc..cc.//..cccc",
	"ccc..ccc/c......c//...cc/..c..c",
	".c....c./cc....cc//..c..c/...cc",
];
const greetings = {
	wave: "wave",
	love: "send",
	wink: "hide",
	excited: "wave",
	dance: "send",
	shy: "hide",
};

export function character({
	name,
	trait,
	personality,
	signature,
	colors,
	face,
	actions,
	tap,
	badge,
	gear,
	moving,
	animate,
	lift,
	design,
	motion,
}) {
	const [accent, shade, eyes] = colors.split(" ").map((value) => "#" + value);
	return {
		profile: {
			name,
			trait,
			personality,
			signature,
			accent,
			shade,
			eyes,
			actions,
			tap,
			hello: greetings[tap],
			badge,
			...(lift && { lift }),
		},
		head: {
			neutral: faces[face % faces.length],
			shell: face >= 8 ? "round" : "square",
			gear,
			...(moving !== undefined && { moving }),
		},
		animate,
		design,
		motion,
	};
}
