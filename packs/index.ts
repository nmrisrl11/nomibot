export type Layer = readonly [x: number, y: number, pattern: string, mirror?: boolean];
type Stamp = (...layer: Layer) => void;

interface Motion {
	f: number;
	pulse: number;
	beat: number;
	put: Stamp;
	part: (dx: number, dy: number) => void;
}

export interface Design {
	name: string;
	trait: string;
	personality: string;
	signature: string;
	actions: string;
	hello: "wave" | "hide" | "send";
	tap: "wave" | "shy" | "excited" | "love" | "wink" | "dance";
	accent: string;
	shade: string;
	eyes: string;
	neutral: string;
	badge: string;
	gear: readonly Layer[];
	moving?: number;
	lift?: (frame: number) => number;
	effect: (motion: Motion) => void;
}

const shell =
	"..kkkkkkkkkkkkkk../.khhhhhhhhhhhhhhk./khaaaaaaaaaaaaaadk/kaaaaaaaaaaaaaaadk/kakkkkkkkkkkkkkkdk/kaksssssssssssskdk/kakkkkkkkkkkkkkkdk/kakkkkkkkkkkkkkkdk/kakkkkkkkkkkkkkkdk/kakkkkkkkkkkkkkkdk/kakkkkkkkkkkkkkkdk/kakkkkkkkkkkkkkkdk/kdaaaaaaaaaaaaaadk/.kddddddddddddddk./..kkkkkkkkkkkkkk..";

function painter(bot: Design) {
	const palette: Record<string, string> = {
		k: "#202034",
		s: "#494761",
		b: "#9998b5",
		w: "#fff3d9",
		h: "#fffef2",
		y: "#ffcf57",
		p: "#ff6279",
		r: "#ac304d",
		a: bot.accent,
		d: bot.shade,
		c: bot.eyes,
	};
	const faces = [
		bot.neutral,
		"......../cc....cc/......../...cc...",
		".c....c./c.c..c.c/......../..c..c../...cc...",
		bot.neutral,
	];
	return (ctx: CanvasRenderingContext2D, frame: number, f: number) => {
		function put(x: number, y: number, pattern: string, mirror = false) {
			let col = x;
			for (const key of pattern) {
				if (key === "/") {
					y++;
					col = x;
					continue;
				}
				if (key !== ".") {
					ctx.fillStyle = palette[key];
					ctx.fillRect(col, y, 1, 1);
					if (mirror) ctx.fillRect(31 - col, y, 1, 1);
				}
				col++;
			}
		}
		const active = frame === 3 && f > 0 && f < 39;
		put(7, 10, shell);
		bot.gear.forEach((layer, index) => {
			if (!active || index !== bot.moving) put(...layer);
		});
		if (faces[frame]) put(12, 16, faces[frame]);
		if (active) {
			const part = (dx: number, dy: number) => {
				const [x, y, pattern, mirror] = bot.gear[bot.moving ?? 0];
				put(x + dx, y + dy, pattern, mirror);
			};
			bot.effect({
				f,
				pulse: Math.round(4 * Math.sin((f * Math.PI) / 39)),
				beat: Math.floor(f / 4) % 2,
				put,
				part,
			});
		}
	};
}

interface Registry {
	register(bot: Design & { paint: ReturnType<typeof painter> }): void;
}

export function registerBots(...bots: Design[]) {
	if (typeof window === "undefined") return;
	const registry = customElements.get("nomi-bot") as
		| (CustomElementConstructor & Registry)
		| undefined;
	if (!registry?.register)
		throw new Error("Load a pack-compatible NomiBot element before registering bots.");
	for (const bot of bots) {
		// The shared body palette uses o/r for the head's accent/shade.
		const badge = bot.badge.replaceAll("a", "o").replaceAll("d", "r");
		registry.register({ ...bot, badge, paint: painter(bot) });
	}
}
