import { MoonIcon, SunIcon } from "lucide-react";
import { TerminalWindowDots } from "@/components/brand/pixel-accents";
import { Badge } from "@/components/ui/badge";
import type { ResolvedFooter } from "@/lib/export";
import type { Character, CustomizationState, FooterSurface } from "@/types/playground";

export interface FooterPreviewCardProps {
	surface: FooterSurface;
	character: Character;
	settings: CustomizationState;
	resolved: ResolvedFooter;
	paused: boolean;
}

export function FooterPreviewCard({
	surface,
	character,
	settings,
	resolved,
	paused,
}: FooterPreviewCardProps) {
	const isLight = surface === "light";
	const SurfaceIcon = isLight ? SunIcon : MoonIcon;
	const surfaceTitle = isLight ? "Light surface" : "Dark surface";

	return (
		<div className="min-w-0 rounded-2xl border border-border bg-card p-2">
			<div className="flex items-center justify-between gap-2 px-2 pt-0.5 pb-2">
				<div className="flex min-w-0 items-center gap-2">
					<TerminalWindowDots />
					<SurfaceIcon className="size-3.5 shrink-0 text-muted-foreground" aria-hidden="true" />
					<span className="truncate text-xs font-medium text-foreground">{surfaceTitle}</span>
				</div>
				<Badge
					variant="outline"
					className="shrink-0 font-mono text-[11px] font-normal text-muted-foreground tabular-nums"
				>
					{settings.size}px · {resolved.style.backgroundColor.toUpperCase()}
				</Badge>
			</div>

			<div
				className="flex min-h-35 items-end overflow-hidden rounded-xl border border-border/80"
				style={{ backgroundColor: resolved.style.backgroundColor }}
			>
				<nomi-footer
					character={character.id}
					style={resolved.style}
					credit={resolved.credit}
					seasonal={settings.seasonal ? "" : undefined}
					hide-credit={resolved.visible ? undefined : ""}
					paused={paused ? "" : undefined}
					className="block w-full pb-2"
				>
					{resolved.link && (
						<a
							slot="credit"
							href={resolved.link}
							title={settings.label.trim() || resolved.link}
							style={{ color: "inherit", textDecoration: "underline" }}
						>
							{settings.label}
						</a>
					)}
				</nomi-footer>
			</div>
		</div>
	);
}
