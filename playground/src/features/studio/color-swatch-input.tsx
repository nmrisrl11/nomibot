import { useId } from "react";
import { cn } from "@/lib/utils";

export interface ColorSwatchInputProps {
	label: string;
	surfaceLabel: string;
	value: string;
	onChange: (value: string) => void;
	id?: string;
	className?: string;
}

export function ColorSwatchInput({
	label,
	surfaceLabel,
	value,
	onChange,
	id,
	className,
}: ColorSwatchInputProps) {
	const generatedId = useId();
	const inputId = id ?? generatedId;
	const inputName = `${surfaceLabel}-${label}`.toLowerCase().replaceAll(/\s+/g, "-");

	return (
		<label
			htmlFor={inputId}
			className={cn(
				"group flex cursor-pointer items-center justify-between gap-2.5 rounded-lg border border-input bg-card px-2.5 py-2 shadow-2xs transition-[border-color,background-color] duration-150 focus-within:border-ring focus-within:ring-3 focus-within:ring-ring/50 hover:border-foreground/30 dark:bg-background/60",
				className,
			)}
		>
			<span className="flex min-w-0 items-center gap-2.5">
				<span
					className="relative size-6 shrink-0 overflow-hidden rounded-md border border-foreground/20 shadow-2xs"
					style={{ backgroundColor: value }}
				>
					<input
						id={inputId}
						name={inputName}
						type="color"
						value={value}
						aria-label={`${surfaceLabel} ${label.toLowerCase()} color`}
						onChange={(event) => onChange(event.target.value)}
						className="absolute inset-0 size-full cursor-pointer opacity-0"
					/>
				</span>
				<span className="truncate text-sm font-medium text-foreground">{label}</span>
			</span>
			<span className="shrink-0 font-mono text-xs text-muted-foreground uppercase tabular-nums">
				{value}
			</span>
		</label>
	);
}
