import { cn } from "@/lib/utils";

export function PixelCornerBrackets({ className }: { className?: string }) {
	const cornerClass =
		"pointer-events-none absolute size-3.5 text-foreground/25 dark:text-foreground/30";

	return (
		<div aria-hidden="true" className={cn("pointer-events-none absolute inset-0", className)}>
			<svg
				viewBox="0 0 12 12"
				shapeRendering="crispEdges"
				className={cn(cornerClass, "top-2.5 left-2.5")}
			>
				<path fill="currentColor" d="M0 0h8v2H2v6H0z" />
			</svg>
			<svg
				viewBox="0 0 12 12"
				shapeRendering="crispEdges"
				className={cn(cornerClass, "top-2.5 right-2.5")}
			>
				<path fill="currentColor" d="M4 0h8v8h-2V2H4z" />
			</svg>
			<svg
				viewBox="0 0 12 12"
				shapeRendering="crispEdges"
				className={cn(cornerClass, "bottom-2.5 left-2.5")}
			>
				<path fill="currentColor" d="M0 4h2v6h6v2H0z" />
			</svg>
			<svg
				viewBox="0 0 12 12"
				shapeRendering="crispEdges"
				className={cn(cornerClass, "right-2.5 bottom-2.5")}
			>
				<path fill="currentColor" d="M10 4h2v8H4v-2h6z" />
			</svg>
		</div>
	);
}

export function TerminalWindowDots({ className }: { className?: string }) {
	return (
		<span aria-hidden="true" className={cn("inline-flex items-center gap-1.5", className)}>
			<span className="size-2.5 rounded-[2px] bg-[#ff7335]" />
			<span className="size-2.5 rounded-[2px] bg-[#ffcb63]" />
			<span className="size-2.5 rounded-[2px] bg-[#68f6e2] ring-1 ring-foreground/15" />
		</span>
	);
}

export function PixelSparkle({ className, size = 14 }: { className?: string; size?: number }) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 9 9"
			width={size}
			height={size}
			shapeRendering="crispEdges"
			aria-hidden="true"
			className={cn("shrink-0", className)}
		>
			<path fill="currentColor" d="M4 0h1v3h1v1h3v1H6v1H5v3H4V6H3V5H0V4h3V3h1z" />
		</svg>
	);
}

export function PixelCompanionDot({ color, className }: { color: string; className?: string }) {
	return (
		<span
			aria-hidden="true"
			className={cn(
				"inline-block size-2 shrink-0 rounded-[2px] ring-1 ring-foreground/15",
				className,
			)}
			style={{ backgroundColor: color }}
		/>
	);
}
