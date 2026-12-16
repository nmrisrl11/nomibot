import { MoonIcon, SunIcon } from "lucide-react";
import { ColorSwatchInput } from "@/features/studio/color-swatch-input";
import type { CustomizationState, FooterSurface } from "@/types/playground";

export interface SurfaceColorsSectionProps {
	settings: CustomizationState;
	onSurfaceColorChange: (
		surface: FooterSurface,
		key: "color" | "backgroundColor",
		value: string,
	) => void;
}

export function SurfaceColorsSection({
	settings,
	onSurfaceColorChange,
}: SurfaceColorsSectionProps) {
	return (
		<div className="grid gap-3 md:grid-cols-2">
			<div className="space-y-2.5 rounded-xl border border-border bg-muted/30 p-3">
				<div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
					<SunIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
					<span>Light surface</span>
				</div>
				<div className="grid gap-2 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
					<ColorSwatchInput
						label="Text"
						surfaceLabel="Light surface"
						value={settings.light.color}
						onChange={(value) => onSurfaceColorChange("light", "color", value)}
					/>
					<ColorSwatchInput
						label="Background"
						surfaceLabel="Light surface"
						value={settings.light.backgroundColor}
						onChange={(value) => onSurfaceColorChange("light", "backgroundColor", value)}
					/>
				</div>
			</div>

			<div className="space-y-2.5 rounded-xl border border-border bg-muted/30 p-3">
				<div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
					<MoonIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
					<span>Dark surface</span>
				</div>
				<div className="grid gap-2 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
					<ColorSwatchInput
						label="Text"
						surfaceLabel="Dark surface"
						value={settings.dark.color}
						onChange={(value) => onSurfaceColorChange("dark", "color", value)}
					/>
					<ColorSwatchInput
						label="Background"
						surfaceLabel="Dark surface"
						value={settings.dark.backgroundColor}
						onChange={(value) => onSurfaceColorChange("dark", "backgroundColor", value)}
					/>
				</div>
			</div>
		</div>
	);
}
