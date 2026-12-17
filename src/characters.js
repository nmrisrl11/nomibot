import { createMemory } from "./memory.js";
import { colors } from "./sprites.js";
import { visitors } from "./profiles.js";

export const characters = new Map();
function register(id, profile) {
	const character = {
		id,
		...profile,
		get memory() {
			return (this.saved ??= createMemory(id));
		},
	};
	characters.set(id, character);
}
register("twig", {
	name: "Twig",
	personality: "Friendly",
	signature: "Scarf flutter",
	palette: colors,
	favorites: [],
});

export function registerVisitor(visitor) {
	const { name, accent, shade, eyes, actions, badge } = visitor;
	if (characters.has(name.toLowerCase())) return;
	register(name.toLowerCase(), {
		...visitor,
		heads: [],
		badge: badge.split("/"),
		favorites: actions.split(" "),
		palette: { ...colors, o: accent, r: shade, c: eyes },
	});
}

visitors.forEach(registerVisitor);
