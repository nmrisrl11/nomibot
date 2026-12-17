import { MoonIcon, SunIcon } from "lucide-react";
import { useLayoutEffect, useRef } from "react";
import { Bot, findBot } from "@/lib/bot";
import { defaults } from "@/lib/export";
import type { FooterSurface, NomiBotCharacter } from "@/types/playground";

export type Mode = "neutral" | "happy" | "auto" | "signature";

export function SpriteCanvas({
	id,
	name,
	happy = false,
}: {
	id: string;
	name: string;
	happy?: boolean;
}) {
	return (
		<canvas
			ref={(canvas) => {
				if (canvas) Bot.preview(canvas, id, happy ? 2 : 0);
			}}
			width={32}
			height={36}
			role="img"
			aria-label={name + (happy ? ", happy" : ", neutral")}
			className="block h-18 w-16 shrink-0 [image-rendering:pixelated]"
		/>
	);
}

export function FooterSample({
	surface,
	name,
	mode,
}: {
	surface: FooterSurface;
	name: string;
	mode: Mode;
}) {
	const ref = useRef<HTMLElement>(null);
	const id = name.toLowerCase() as NomiBotCharacter;
	const Icon = surface === "light" ? SunIcon : MoonIcon;
	const live = mode === "auto" || mode === "signature";
	useLayoutEffect(() => {
		if (!ref.current) return;
		findBot(ref.current).setAttribute("mode", mode);
	}, [id, mode]);
	return (
		<figure
			className="relative flex min-h-35 min-w-0 items-end overflow-hidden rounded-xl border border-border"
			style={defaults[surface]}
		>
			<figcaption className="absolute top-2 left-3 flex items-center gap-1.5 text-xs font-semibold">
				<Icon className="size-3.5" aria-hidden="true" />
				{surface === "light" ? "Light footer" : "Dark footer"}
			</figcaption>
			{live ? (
				<nomi-footer
					character={id}
					ref={ref}
					credit={defaults.label}
					style={{
						color: defaults[surface].color,
						fontFamily: defaults.font,
						fontSize: defaults.size + "px",
					}}
					className="block w-full"
				/>
			) : (
				<div
					className="flex w-full items-center justify-center gap-1.5 px-4.5 pb-1.5"
					style={{ fontFamily: defaults.font, fontSize: defaults.size + "px", lineHeight: 1.4 }}
				>
					<span className="min-w-0 text-center wrap-anywhere">{defaults.label}</span>
					<div className="flex flex-[0_0_min(128px,46%)] justify-center">
						<SpriteCanvas id={id} name={name} happy={mode === "happy"} />
					</div>
				</div>
			)}
		</figure>
	);
}
