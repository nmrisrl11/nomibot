import { MoonIcon, SunIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export interface ThemeToggleProps {
	isDark: boolean;
	onToggle: () => void;
	className?: string;
}

export function ThemeToggle({ isDark, onToggle, className }: ThemeToggleProps) {
	const label = isDark ? "Light mode" : "Dark mode";

	return (
		<Tooltip>
			<TooltipTrigger asChild>
				<Button
					type="button"
					variant="outline"
					size="icon"
					onClick={onToggle}
					aria-label={label}
					className={cn(
						"size-9 rounded-lg border-border/80 bg-card/80 text-foreground hover:bg-muted",
						className,
					)}
				>
					{isDark ? (
						<SunIcon className="size-4" aria-hidden="true" />
					) : (
						<MoonIcon className="size-4" aria-hidden="true" />
					)}
				</Button>
			</TooltipTrigger>
			<TooltipContent side="bottom">{label}</TooltipContent>
		</Tooltip>
	);
}
