import { useLayoutEffect, useRef } from "react";
import { SlidersHorizontalIcon } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Field, FieldGroup, FieldLabel } from "./ui/field";
import { Switch } from "./ui/switch";
import { NativeSelect, NativeSelectOption } from "./ui/native-select";
import { defaults, resolveFooter, type Settings, type Theme } from "@/lib/export";
import { findBot, visits, type Character } from "@/lib/bot";

export function Editor({
	settings: s,
	update,
	who,
	mode,
	paused,
	play,
	expanded,
	toggle,
}: {
	settings: Settings;
	update: (s: Settings) => void;
	who: Character;
	mode: string;
	paused: boolean;
	play: (mode: string) => void;
	expanded: boolean;
	toggle: () => void;
}) {
	const samples = useRef<HTMLDivElement>(null);
	const themes = ["light", "dark"] as const;
	const { invalid, visible } = resolveFooter(s, "light");
	const patch = (data: Partial<Settings>) => update({ ...s, ...data });
	useLayoutEffect(() => {
		for (const el of samples.current!.querySelectorAll("nomi-footer"))
			findBot(el).setAttribute("mode", mode.toLowerCase());
	}, [mode, who]);
	function visit(action: string) {
		play("auto");
		requestAnimationFrame(() => {
			for (const el of samples.current!.querySelectorAll("nomi-footer")) findBot(el).greet(action);
		});
	}
	function palette(theme: Theme) {
		return (
			<div className="colors" key={theme}>
				<strong>{theme === "light" ? "Light" : "Dark"}</strong>
				{(["color", "backgroundColor"] as const).map((key) => (
					<label key={key}>
						{key === "color" ? "Text" : "Background"}
						<input
							type="color"
							value={s[theme][key]}
							onChange={(e) => patch({ [theme]: { ...s[theme], [key]: e.target.value } })}
						/>
					</label>
				))}
			</div>
		);
	}
	return (
		<section className="section" id="customize">
			<div className="heading">
				<h2>Try it in a footer</h2>
				<Button
					id="edit"
					variant="outline"
					aria-expanded={expanded}
					aria-controls="styles"
					onClick={toggle}
				>
					<SlidersHorizontalIcon data-icon="inline-start" />
					Customize
				</Button>
			</div>
			<form
				id="styles"
				hidden={!expanded}
				onSubmit={(e) => e.preventDefault()}
				onReset={(e) => {
					e.preventDefault();
					update(defaults);
				}}
			>
				<FieldGroup>
					<div className="flex flex-wrap items-end gap-4">
						<Field className="min-w-44 basis-full sm:flex-1">
							<FieldLabel htmlFor="label">Credit</FieldLabel>
							<Input
								id="label"
								maxLength={120}
								value={s.label}
								onChange={(e) => patch({ label: e.target.value })}
							/>
						</Field>
						<Field className="w-fit">
							<FieldLabel htmlFor="font">Font</FieldLabel>
							<NativeSelect
								id="font"
								value={s.font}
								onChange={(e) => patch({ font: e.target.value })}
							>
								<NativeSelectOption value="system-ui">System</NativeSelectOption>
								<NativeSelectOption value="Georgia, serif">Serif</NativeSelectOption>
								<NativeSelectOption value="monospace">Mono</NativeSelectOption>
							</NativeSelect>
						</Field>
						<Field className="w-fit">
							<FieldLabel htmlFor="size">Size</FieldLabel>
							<NativeSelect
								id="size"
								value={s.size}
								onChange={(e) => patch({ size: e.target.value })}
							>
								{[12, 14, 16, 20, 24].map((n) => (
									<NativeSelectOption value={n} key={n}>
										{n}px
									</NativeSelectOption>
								))}
							</NativeSelect>
						</Field>
					</div>
					<div className="flex flex-wrap items-center gap-5">
						{(["show", "linked", "seasonal"] as const).map((k, i) => (
							<label key={k}>
								<Switch id={k} checked={s[k]} onCheckedChange={(v) => patch({ [k]: v })} />
								{["Show credit", "Link text", "Seasonal"][i]}
							</label>
						))}
						<Button type="reset" variant="ghost">
							Reset styles
						</Button>
					</div>
					{s.linked && visible && (
						<Field data-invalid={invalid}>
							<FieldLabel htmlFor="url">Link URL</FieldLabel>
							<Input
								id="url"
								type="url"
								aria-invalid={invalid}
								value={s.url}
								onChange={(e) => patch({ url: e.target.value })}
							/>
							{invalid && <span role="alert">Use an http:// or https:// URL.</span>}
						</Field>
					)}
					<div className="grid gap-4 md:grid-cols-2">{themes.map(palette)}</div>
				</FieldGroup>
			</form>
			<div className="samples" ref={samples}>
				{themes.map((theme) => {
					const { credit, link, style } = resolveFooter(s, theme);
					return (
						<nomi-footer
							key={theme}
							character={who.id}
							style={style}
							credit={credit}
							seasonal={s.seasonal ? "" : undefined}
							hide-credit={visible ? undefined : ""}
							paused={paused ? "" : undefined}
						>
							{link && (
								<a
									slot="credit"
									href={link}
									style={{ color: "inherit", textDecoration: "underline" }}
								>
									{s.label}
								</a>
							)}
						</nomi-footer>
					);
				})}
			</div>
			<div className="visits flex flex-wrap justify-center gap-2">
				{Object.entries(visits).map(([action, name]) => (
					<Button
						key={action}
						variant="outline"
						disabled={!visible}
						data-visit={action}
						onClick={() => visit(action)}
					>
						{name}
					</Button>
				))}
			</div>
		</section>
	);
}
