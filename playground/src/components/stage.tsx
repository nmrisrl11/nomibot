import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
	PauseIcon,
	PlayIcon,
	RotateCcwIcon,
	ChevronLeftIcon,
	ChevronRightIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { landscape } from "@/lib/meadow";
import { Bot, type Character, type Robot, modes, roster } from "@/lib/bot";

export function Portrait({ who, frame = 0 }: { who: Character; frame?: number }) {
	const canvas = useRef<HTMLCanvasElement>(null);
	useLayoutEffect(() => {
		const target = canvas.current!;
		target.getContext("2d")!.clearRect(0, 0, 32, 36);
		if (who.id === "twig") {
			const bot = document.createElement("nomi-bot");
			bot.setAttribute("paused", "");
			bot.setAttribute("mode", "idle");
			bot.hidden = true;
			document.body.append(bot);
			target.getContext("2d")!.drawImage(bot.shadowRoot!.querySelector("canvas")!, -16, 0);
			bot.remove();
		} else Bot.preview(target, who.id, frame);
	}, [who, frame]);
	return <canvas ref={canvas} width={32} height={36} aria-hidden="true" />;
}
export function Stage({
	who,
	night,
	seasonal,
	mode,
	play,
	paused,
	pause,
	choose,
}: {
	who: Character;
	night: boolean;
	seasonal: boolean;
	mode: string;
	play: (mode: string) => void;
	paused: boolean;
	pause: () => void;
	choose: (who: Character) => void;
}) {
	const canvas = useRef<HTMLCanvasElement>(null),
		robot = useRef<Robot>(null);
	const [mood, setMood] = useState("");
	const [still, setStill] = useState(false);
	const i = roster.indexOf(who);
	useLayoutEffect(() => {
		const el = canvas.current!;
		const observer = new ResizeObserver(() => landscape(el, night));
		observer.observe(el);
		landscape(el, night);
		return () => observer.disconnect();
	}, [night]);
	useEffect(() => {
		const media = matchMedia("(prefers-reduced-motion: reduce)");
		const sync = () => setStill(media.matches);
		sync();
		media.addEventListener("change", sync);
		return () => media.removeEventListener("change", sync);
	}, []);
	useLayoutEffect(() => {
		robot.current!.setAttribute("character", who.id);
		const update = () => setMood(robot.current!.mood);
		update();
		document.addEventListener("nomibot-mood", update);
		return () => document.removeEventListener("nomibot-mood", update);
	}, [who]);
	return (
		<section className="hero" aria-label="Playground">
			<div className="intro">
				<div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
					<span className="pixel-heart" aria-hidden="true" />
					{who.personality} · <output>Feels {mood.toLowerCase()}</output>
				</div>
				<h1 aria-live="polite">
					Meet <span id="chosen">{who.name}</span>.
				</h1>
				<p>
					A little pixel companion for your footer. Tap to say hello, rub {who.name}’s head or drag
					and release for a bounce.
				</p>
				<div className="actions flex flex-wrap items-center gap-2">
					<Button id="signature" onClick={() => play("Signature")}>
						<PlayIcon data-icon="inline-start" fill="currentColor" />
						{who.signature}
					</Button>
					<NativeSelect
						id="animation"
						aria-label="Animation"
						value={mode.toLowerCase()}
						onChange={(e) => play(e.target.value)}
					>
						{modes.map((m) => (
							<NativeSelectOption value={m.toLowerCase()} key={m}>
								{m}
							</NativeSelectOption>
						))}
					</NativeSelect>
				</div>
			</div>
			<div className="stage">
				<canvas ref={canvas} className="scene" aria-hidden="true" />
				<nomi-bot
					ref={robot}
					mode={mode.toLowerCase()}
					paused={paused ? "" : undefined}
					seasonal={seasonal ? "" : undefined}
				/>
				<div className="scene-tools">
					<button
						title="Reset memory"
						aria-label="Reset memory"
						onClick={() => robot.current?.resetTrust()}
					>
						<RotateCcwIcon />
					</button>
					<button
						id="pause"
						disabled={still}
						title={still ? "Reduced motion is enabled" : paused ? "Resume" : "Pause"}
						aria-label={paused ? "Resume" : "Pause"}
						onClick={pause}
					>
						{paused ? <PlayIcon /> : <PauseIcon />}
					</button>
				</div>
				<div className="stepper">
					<button
						aria-label="Previous companion"
						onClick={() => choose(roster[(i + roster.length - 1) % roster.length])}
					>
						<ChevronLeftIcon />
					</button>
					<span>
						{String(i + 1).padStart(2, "0")} / {roster.length}
					</span>
					<button
						aria-label="Next companion"
						onClick={() => choose(roster[(i + 1) % roster.length])}
					>
						<ChevronRightIcon />
					</button>
				</div>
			</div>
		</section>
	);
}
