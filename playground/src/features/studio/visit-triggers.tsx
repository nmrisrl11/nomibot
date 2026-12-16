import { useEffect, useRef, useState } from "react";
import {
	ArmchairIcon,
	CompassIcon,
	EyeIcon,
	FootprintsIcon,
	HeartIcon,
	MoonStarIcon,
	SparklesIcon,
	type LucideIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { visits } from "@/lib/bot";
import type { VisitAction } from "@/types/playground";

const VISIT_ICONS: Readonly<Record<VisitAction, LucideIcon>> = {
	tour: CompassIcon,
	credit: HeartIcon,
	cross: FootprintsIcon,
	sit: ArmchairIcon,
	peek: EyeIcon,
	lean: MoonStarIcon,
};

const VISIT_ENTRIES = Object.entries(visits) as readonly [VisitAction, string][];

export interface VisitTriggersProps {
	creditVisible: boolean;
	onTriggerVisit: (action: VisitAction) => void;
}

export function VisitTriggers({ creditVisible, onTriggerVisit }: VisitTriggersProps) {
	const [activeVisit, setActiveVisit] = useState<VisitAction | null>(null);
	const timerRef = useRef<number | null>(null);

	useEffect(() => {
		return () => {
			if (timerRef.current !== null) {
				window.clearTimeout(timerRef.current);
			}
		};
	}, []);

	function handleClick(action: VisitAction) {
		setActiveVisit(action);
		if (timerRef.current !== null) {
			window.clearTimeout(timerRef.current);
		}
		timerRef.current = window.setTimeout(() => {
			setActiveVisit(null);
			timerRef.current = null;
		}, 900);
		onTriggerVisit(action);
	}

	return (
		<div className="rounded-xl border border-border bg-muted/50 px-3 py-2.5 sm:px-4 sm:py-3">
			<div className="flex flex-wrap items-center justify-between gap-2.5">
				<div className="flex items-center gap-2 text-xs font-medium text-muted-foreground">
					<SparklesIcon className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
					<span>
						{creditVisible ? "Trigger a footer visit" : "Enable credit text to preview visits"}
					</span>
				</div>
				<div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
					{VISIT_ENTRIES.map(([action, label]) => {
						const Icon = VISIT_ICONS[action];
						const isActive = activeVisit === action;
						return (
							<Button
								key={action}
								type="button"
								size="sm"
								variant={isActive ? "secondary" : "outline"}
								disabled={!creditVisible}
								data-visit={action}
								onClick={() => handleClick(action)}
								className={isActive ? "border-primary/40 text-foreground" : undefined}
							>
								<Icon data-icon="inline-start" aria-hidden="true" />
								{label}
							</Button>
						);
					})}
				</div>
			</div>
		</div>
	);
}
