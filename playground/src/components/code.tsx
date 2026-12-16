import { useEffect, useRef, useState } from "react";
import { CopyIcon, CheckIcon } from "lucide-react";
import { Button } from "./ui/button";
import { NativeSelect, NativeSelectOption } from "./ui/native-select";
import { generate, type Settings, type Theme } from "@/lib/export";
export function Copy({ text, install = false }: { text: string; install?: boolean }) {
	const [done, setDone] = useState(false);
	const timer = useRef<number>(0);
	useEffect(() => {
		return () => clearTimeout(timer.current);
	}, [text]);
	const Icon = done ? CheckIcon : CopyIcon;
	return (
		<Button
			variant={install ? "outline" : "default"}
			id={install ? "install" : "copy-code"}
			disabled={!text}
			aria-live="polite"
			onClick={async () => {
				try {
					await navigator.clipboard.writeText(text);
					setDone(true);
					clearTimeout(timer.current);
					timer.current = window.setTimeout(() => setDone(false), 1800);
				} catch {
					if (install) window.prompt("Copy the install command", text);
					else {
						const code = document.querySelector<HTMLElement>("#snippet")!;
						code.focus();
						window.getSelection()?.selectAllChildren(code);
						document.querySelector("#code-help")!.textContent = "Copy the selected code manually.";
					}
				}
			}}
		>
			<Icon data-icon="inline-start" />
			{done ? "Copied!" : install ? <code>{text}</code> : "Copy code"}
		</Button>
	);
}
function Highlight({ text }: { text: string }) {
	return text
		.split(
			/("(?:\\.|[^"\\])*"|\b(?:import|export|default|function|from|return)\b|\b(?:NomiBot|nomi-footer|Footer|script)\b)/g,
		)
		.map((token, i) =>
			i % 2 ? (
				<span
					key={i}
					className={
						token.startsWith('"')
							? "literal"
							: /^(NomiBot|nomi-footer|Footer|script)$/.test(token)
								? "tag"
								: "keyword"
					}
				>
					{token}
				</span>
			) : (
				token
			),
		);
}
export function CodePanel({
	id,
	settings,
	theme,
	setTheme,
}: {
	id: string;
	settings: Settings;
	theme: Theme;
	setTheme: (v: Theme) => void;
}) {
	const [html, setHtml] = useState(false);
	const text = generate(id, settings, theme, html);
	return (
		<section id="install-guide" className="section code-layout">
			<div>
				<h2>Use this footer</h2>
				<p id="code-help" role="status">
					{html
						? "Paste the snippet into your page. Include the browser script only once."
						: "Install NomiBot, then save the component as Footer.jsx. React 18 or later is supported."}
				</p>
				{!html && <Copy install text="npm install nomibot" />}
			</div>
			<div className="code-panel">
				<div className="flex flex-wrap items-center gap-2 p-3">
					<NativeSelect
						aria-label="Code format"
						id="language"
						value={html ? "html" : "react"}
						onChange={(e) => setHtml(e.target.value === "html")}
					>
						<NativeSelectOption value="react">React</NativeSelectOption>
						<NativeSelectOption value="html">HTML</NativeSelectOption>
					</NativeSelect>
					<NativeSelect
						id="palette"
						aria-label="Code theme"
						value={theme}
						onChange={(e) => setTheme(e.target.value as Theme)}
					>
						<NativeSelectOption value="light">Light</NativeSelectOption>
						<NativeSelectOption value="dark">Dark</NativeSelectOption>
					</NativeSelect>
					<div className="ml-auto">
						<Copy key={text} text={text} />
					</div>
				</div>
				<pre>
					<code id="snippet" tabIndex={0} aria-label="Generated footer code">
						<Highlight text={text || "Enter a valid HTTP or HTTPS link in Customize."} />
					</code>
				</pre>
			</div>
		</section>
	);
}
