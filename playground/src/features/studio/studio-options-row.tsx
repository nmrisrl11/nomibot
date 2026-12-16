import { Link2Icon, SparklesIcon, TypeIcon } from "lucide-react";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import type { CustomizationState } from "@/types/playground";

export interface StudioOptionsRowProps {
	settings: CustomizationState;
	onPatch: (partial: Partial<CustomizationState>) => void;
}

export function StudioOptionsRow({ settings, onPatch }: StudioOptionsRowProps) {
	return (
		<div className="grid gap-2.5 sm:grid-cols-3">
			<div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/30 px-3.5 py-2.5">
				<Label htmlFor="show" className="flex-1 cursor-pointer">
					<TypeIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
					<span>Show credit</span>
				</Label>
				<Switch
					id="show"
					name="showCredit"
					checked={settings.show}
					onCheckedChange={(checked) => onPatch({ show: checked })}
				/>
			</div>

			<div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/30 px-3.5 py-2.5">
				<Label htmlFor="linked" className="flex-1 cursor-pointer">
					<Link2Icon className="size-3.5 text-muted-foreground" aria-hidden="true" />
					<span>Link credit</span>
				</Label>
				<Switch
					id="linked"
					name="linkCredit"
					checked={settings.linked}
					onCheckedChange={(checked) => onPatch({ linked: checked })}
				/>
			</div>

			<div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-muted/30 px-3.5 py-2.5">
				<Label htmlFor="seasonal" className="flex-1 cursor-pointer">
					<SparklesIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
					<span>Seasonal props</span>
				</Label>
				<Switch
					id="seasonal"
					name="seasonal"
					checked={settings.seasonal}
					onCheckedChange={(checked) => onPatch({ seasonal: checked })}
				/>
			</div>
		</div>
	);
}
