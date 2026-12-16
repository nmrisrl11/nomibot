import { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { ArrowUpRightIcon, MoonIcon, SunIcon, BookOpenIcon } from "lucide-react";
import { Stage, Portrait } from "./components/stage";
import { Gallery } from "./components/gallery";
import { CodePanel } from "./components/code";
import { Editor } from "./components/editor";
import { Button } from "./components/ui/button";
import { Separator } from "./components/ui/separator";
import { repo, roster, remember, type Character } from "./lib/bot";
import { defaults, type Theme } from "./lib/export";
import "./index.css";
function Playground({ night }: { night: boolean }) {
	const [who, setWho] = useState(
		() =>
			roster.find((c) => c.id === new URLSearchParams(location.search).get("character")) ??
			roster[0],
	);
	const [settings, update] = useState(defaults),
		[selectedTheme, setTheme] = useState<Theme>();
	const theme = selectedTheme ?? (night ? "dark" : "light");
	const [mode, setMode] = useState("auto"),
		[paused, setPaused] = useState(false),
		[expanded, setExpanded] = useState(false);
	function play(next: string) {
		setMode(next.toLowerCase());
		setPaused(false);
	}
	function choose(c: Character) {
		setWho(c);
		play("auto");
		history.replaceState(null, "", "?character=" + c.id);
		const stage = document.querySelector(".hero")!;
		if (stage.getBoundingClientRect().top < 0) stage.scrollIntoView();
	}
	return (
		<main>
			<Stage
				{...{ night, who, choose, mode, play, paused }}
				pause={() => setPaused(!paused)}
				seasonal={settings.seasonal}
			/>
			<section className="cast">
				<div className="heading">
					<h2>Choose a companion</h2>
					<a href="#gallery">
						Visitor gallery <ArrowUpRightIcon />
					</a>
				</div>
				<div id="characters" role="group" aria-label="Characters">
					{roster.map((c) => (
						<button
							key={c.id}
							aria-pressed={who === c}
							title={c.personality + " · " + c.signature}
							onClick={() => choose(c)}
						>
							<Portrait who={c} />
							{c.name}
						</button>
					))}
				</div>
			</section>
			<Separator />
			<Editor
				{...{ who, settings, update, mode, paused, play, expanded }}
				toggle={() => setExpanded(!expanded)}
			/>
			<Separator />
			<CodePanel id={who.id} {...{ settings, theme, setTheme }} />
			<Separator />
			<section className="section guide">
				<h2>Playing with {who.name}</h2>
				<p>
					In Auto, tap the credit or hover over it to get a greeting. Drop {who.name} on the words
					to take a seat. Focus the robot and press <kbd>P</kbd> to pet it. Each robot remembers how
					you treat it on this device.
				</p>
				<a href={repo + "/blob/main/docs/npm.md"}>
					<BookOpenIcon />
					Integration guide
				</a>
			</section>
		</main>
	);
}
function App() {
	const [night, setNight] = useState(document.documentElement.classList.contains("dark"));
	const [gallery, setGallery] = useState(location.hash === "#gallery");
	useEffect(() => {
		function change() {
			setGallery(location.hash === "#gallery");
			if (location.hash === "#install-guide")
				requestAnimationFrame(() => document.querySelector("#install-guide")?.scrollIntoView());
			else window.scrollTo(0, 0);
		}
		window.addEventListener("hashchange", change);
		return () => window.removeEventListener("hashchange", change);
	}, []);
	function theme() {
		document.documentElement.classList.toggle("dark", !night);
		remember("nomibot.theme", night ? "light" : "dark");
		setNight(!night);
	}
	const Icon = night ? SunIcon : MoonIcon;
	return (
		<>
			<header>
				<a href="./" className="brand">
					<img alt="" width="34" height="34" src="bot.svg" />
					NomiBot
				</a>
				<nav aria-label="Resources">
					<a href={repo + "#readme"}>
						Docs <ArrowUpRightIcon />
					</a>
					<a href={repo} className="source">
						GitHub <ArrowUpRightIcon />
					</a>
					<Button
						variant="ghost"
						size="icon"
						onClick={theme}
						aria-label={night ? "Light mode" : "Dark mode"}
					>
						<Icon />
					</Button>
					<Button asChild>
						<a href={gallery ? "./#install-guide" : "#install-guide"}>Install</a>
					</Button>
				</nav>
			</header>
			{gallery ? <Gallery /> : <Playground night={night} />}
			<Separator />
			<footer>
				<a href="https://nmrisrl.dev">Created by Nomer</a>
				<a href="https://www.npmjs.com/package/nomibot">
					View on npm <ArrowUpRightIcon />
				</a>
			</footer>
		</>
	);
}
createRoot(document.getElementById("root")!).render(<App />);
