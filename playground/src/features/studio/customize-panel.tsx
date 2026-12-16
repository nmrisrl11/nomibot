import { useId } from "react";
import { AlertCircleIcon, RotateCcwIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { StudioOptionsRow } from "@/features/studio/studio-options-row";
import { SurfaceColorsSection } from "@/features/studio/surface-colors-section";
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
	const urlFeedbackId = useId();
	const activePresetId = findMatchingPresetId(settings);
	const urlEnabled = settings.linked && creditVisible;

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
			{expanded ? (
				<Card className="gap-0 overflow-hidden py-0 shadow-none">
					<div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/40 px-4 py-3 sm:px-5">
						<div className="min-w-0">
							<p className="text-sm font-medium text-foreground">Footer appearance &amp; credit</p>
							<p className="text-xs text-muted-foreground">
								Changes update both live previews above and the generated snippet immediately.
							</p>
						</div>
						<Button type="reset" variant="ghost" size="sm">
							<RotateCcwIcon data-icon="inline-start" aria-hidden="true" />
							Reset defaults
						</Button>
					</div>

					<div className="space-y-4 p-4 sm:p-5">
						<div className="grid gap-4 md:grid-cols-2">
							<Field>
								<FieldLabel htmlFor="label">Credit text</FieldLabel>
								<Input
									id="label"
									name="credit"
									maxLength={120}
									placeholder="Created by Nomer"
									value={settings.label}
									onChange={(event) => onPatch({ label: event.target.value })}
								/>
								<p className="min-h-4 text-xs text-muted-foreground">
									Shown beside your companion unless hidden below.
								</p>
							</Field>

							<Field data-invalid={isInvalidUrl}>
								<FieldLabel htmlFor="url">Link URL</FieldLabel>
								<Input
									id="url"
									name="url"
									type="url"
									disabled={!urlEnabled}
									placeholder="https://example.com"
									aria-invalid={isInvalidUrl}
									aria-describedby={urlFeedbackId}
									value={settings.url}
									onChange={(event) => onPatch({ url: event.target.value })}
								/>
								<div className="min-h-4">
									{isInvalidUrl ? (
										<FieldError id={urlFeedbackId} className="flex items-center gap-1.5 text-xs">
											<AlertCircleIcon className="size-3.5 shrink-0" aria-hidden="true" />
											<span>Use an https:// or http:// URL.</span>
										</FieldError>
									) : (
										<p id={urlFeedbackId} className="text-xs text-muted-foreground">
											{urlEnabled
												? "Accepts https:// or http:// URLs."
												: "Enable Link credit below to wrap the credit in a link."}
										</p>
									)}
								</div>
							</Field>
						</div>

						<Separator />

						<div className="grid gap-4 sm:grid-cols-3">
							<Field>
								<FieldLabel htmlFor="font">Font family</FieldLabel>
								<Select
									name="font"
									value={settings.font}
									onValueChange={(value) => onPatch({ font: value })}
								>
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
								<Select
									name="size"
									value={settings.size}
									onValueChange={(value) => onPatch({ size: value })}
								>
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
								<Select name="palette" value={activePresetId} onValueChange={handlePresetChange}>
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

						<SurfaceColorsSection
							settings={settings}
							onSurfaceColorChange={handleSurfaceColorChange}
						/>

						<Separator />

						<StudioOptionsRow settings={settings} onPatch={onPatch} />
					</div>
				</Card>
			) : null}
		</form>
	);
}
