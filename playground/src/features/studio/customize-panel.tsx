import { useId } from "react";
import {
	AlertCircleIcon,
	Link2Icon,
	MoonIcon,
	RotateCcwIcon,
	SparklesIcon,
	SunIcon,
	TypeIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { ColorSwatchInput } from "@/features/studio/color-swatch-input";
import { FOOTER_FONTS, FOOTER_PRESETS, FOOTER_SIZES } from "@/lib/export";
import type { CustomizationState, FooterPreset, FooterSurface } from "@/types/playground";

const CUSTOM_PRESET_ID = "custom";

function findMatchingPresetId(settings: CustomizationState): string {
	const match = FOOTER_PRESETS.find(
		(preset) =>
			preset.light.color.toLowerCase() === settings.light.color.toLowerCase() &&
			preset.light.backgroundColor.toLowerCase() === settings.light.backgroundColor.toLowerCase() &&
			preset.dark.color.toLowerCase() === settings.dark.color.toLowerCase() &&
			preset.dark.backgroundColor.toLowerCase() === settings.dark.backgroundColor.toLowerCase(),
	);
	return match?.id ?? CUSTOM_PRESET_ID;
}

export interface CustomizePanelProps {
	expanded: boolean;
	settings: CustomizationState;
	creditVisible: boolean;
	isInvalidUrl: boolean;
	onPatch: (partial: Partial<CustomizationState>) => void;
	onApplyPreset: (preset: FooterPreset) => void;
	onReset: () => void;
}

export function CustomizePanel({
	expanded,
	settings,
	creditVisible,
	isInvalidUrl,
	onPatch,
	onApplyPreset,
	onReset,
}: CustomizePanelProps) {
	const urlErrorId = useId();
	const activePresetId = findMatchingPresetId(settings);

	function handleSurfaceColorChange(
		surface: FooterSurface,
		key: "color" | "backgroundColor",
		value: string,
	) {
		onPatch({
			[surface]: {
				...settings[surface],
				[key]: value,
			},
		});
	}

	function handlePresetChange(presetId: string) {
		const preset = FOOTER_PRESETS.find((item) => item.id === presetId);
		if (preset) {
			onApplyPreset(preset);
		}
	}

	return (
		<form
			id="styles"
			hidden={!expanded}
			className="disclosure-panel"
			onSubmit={(event) => event.preventDefault()}
			onReset={(event) => {
				event.preventDefault();
				onReset();
			}}
		>
			<Card className="gap-0 overflow-hidden py-0">
				<div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-3 sm:px-5">
					<div className="min-w-0">
						<p className="text-sm font-medium text-foreground">Footer appearance &amp; credit</p>
						<p className="text-xs text-muted-foreground">
							Updates both live previews and the generated snippet immediately.
						</p>
					</div>
					<Button type="reset" variant="ghost" size="sm">
						<RotateCcwIcon data-icon="inline-start" aria-hidden="true" />
						Reset defaults
					</Button>
				</div>

				<div className="space-y-5 p-4 sm:p-5">
					<div className="grid gap-4 md:grid-cols-2">
						<Field className={settings.linked && creditVisible ? undefined : "md:col-span-2"}>
							<FieldLabel htmlFor="label">Credit text</FieldLabel>
							<Input
								id="label"
								maxLength={120}
								placeholder="Created by Nomer"
								value={settings.label}
								onChange={(event) => onPatch({ label: event.target.value })}
							/>
						</Field>

						{settings.linked && creditVisible && (
							<Field data-invalid={isInvalidUrl}>
								<FieldLabel htmlFor="url">Link URL</FieldLabel>
								<Input
									id="url"
									type="url"
									placeholder="https://example.com"
									aria-invalid={isInvalidUrl}
									aria-describedby={isInvalidUrl ? urlErrorId : undefined}
									value={settings.url}
									onChange={(event) => onPatch({ url: event.target.value })}
								/>
								{isInvalidUrl && (
									<FieldError id={urlErrorId} className="flex items-center gap-1.5 text-xs">
										<AlertCircleIcon className="size-3.5 shrink-0" aria-hidden="true" />
										<span>Use an https:// or http:// URL.</span>
									</FieldError>
								)}
							</Field>
						)}
					</div>

					<Separator />

					<div className="grid gap-4 sm:grid-cols-3">
						<Field>
							<FieldLabel htmlFor="font">Font family</FieldLabel>
							<Select value={settings.font} onValueChange={(value) => onPatch({ font: value })}>
								<SelectTrigger id="font" className="w-full">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									{FOOTER_FONTS.map((font) => (
										<SelectItem key={font.value} value={font.value}>
											{font.label}
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</Field>

						<Field>
							<FieldLabel htmlFor="size">Text size</FieldLabel>
							<Select value={settings.size} onValueChange={(value) => onPatch({ size: value })}>
								<SelectTrigger id="size" className="w-full">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									{FOOTER_SIZES.map((size) => (
										<SelectItem key={size} value={size}>
											{size}px
										</SelectItem>
									))}
								</SelectContent>
							</Select>
						</Field>

						<Field>
							<FieldLabel htmlFor="palette">Palette preset</FieldLabel>
							<Select value={activePresetId} onValueChange={handlePresetChange}>
								<SelectTrigger id="palette" className="w-full">
									<SelectValue />
								</SelectTrigger>
								<SelectContent>
									{FOOTER_PRESETS.map((preset) => (
										<SelectItem key={preset.id} value={preset.id}>
											<span className="inline-flex items-center gap-2">
												<span className="inline-flex items-center gap-0.5" aria-hidden="true">
													<span
														className="size-2.5 rounded-[2px] border border-foreground/20"
														style={{ backgroundColor: preset.light.backgroundColor }}
													/>
													<span
														className="size-2.5 rounded-[2px] border border-foreground/20"
														style={{ backgroundColor: preset.dark.backgroundColor }}
													/>
												</span>
												<span>{preset.name}</span>
											</span>
										</SelectItem>
									))}
									{activePresetId === CUSTOM_PRESET_ID && (
										<SelectItem value={CUSTOM_PRESET_ID}>Custom colors</SelectItem>
									)}
								</SelectContent>
							</Select>
						</Field>
					</div>

					<Separator />

					<div className="grid gap-4 md:grid-cols-2">
						<div className="space-y-2.5 rounded-xl border border-border bg-muted/35 p-3.5">
							<div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
								<SunIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
								<span>Light surface</span>
							</div>
							<div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
								<ColorSwatchInput
									label="Text"
									surfaceLabel="Light surface"
									value={settings.light.color}
									onChange={(value) => handleSurfaceColorChange("light", "color", value)}
								/>
								<ColorSwatchInput
									label="Background"
									surfaceLabel="Light surface"
									value={settings.light.backgroundColor}
									onChange={(value) => handleSurfaceColorChange("light", "backgroundColor", value)}
								/>
							</div>
						</div>

						<div className="space-y-2.5 rounded-xl border border-border bg-muted/35 p-3.5">
							<div className="flex items-center gap-1.5 text-xs font-medium text-foreground">
								<MoonIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
								<span>Dark surface</span>
							</div>
							<div className="grid gap-2.5 sm:grid-cols-2 md:grid-cols-1 lg:grid-cols-2">
								<ColorSwatchInput
									label="Text"
									surfaceLabel="Dark surface"
									value={settings.dark.color}
									onChange={(value) => handleSurfaceColorChange("dark", "color", value)}
								/>
								<ColorSwatchInput
									label="Background"
									surfaceLabel="Dark surface"
									value={settings.dark.backgroundColor}
									onChange={(value) => handleSurfaceColorChange("dark", "backgroundColor", value)}
								/>
							</div>
						</div>
					</div>

					<Separator />

					<div className="grid gap-3 sm:grid-cols-3">
						<div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/35 px-3.5 py-2.5">
							<Label htmlFor="show" className="flex-1 cursor-pointer">
								<TypeIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
								<span>Show credit</span>
							</Label>
							<Switch
								id="show"
								checked={settings.show}
								onCheckedChange={(checked) => onPatch({ show: checked })}
							/>
						</div>

						<div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/35 px-3.5 py-2.5">
							<Label htmlFor="linked" className="flex-1 cursor-pointer">
								<Link2Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
								<span>Link credit</span>
							</Label>
							<Switch
								id="linked"
								checked={settings.linked}
								onCheckedChange={(checked) => onPatch({ linked: checked })}
							/>
						</div>

						<div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/35 px-3.5 py-2.5">
							<Label htmlFor="seasonal" className="flex-1 cursor-pointer">
								<SparklesIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
								<span>Seasonal props</span>
							</Label>
							<Switch
								id="seasonal"
								checked={settings.seasonal}
								onCheckedChange={(checked) => onPatch({ seasonal: checked })}
							/>
						</div>
					</div>
				</div>
			</Card>
		</form>
	);
}
