import { cn } from "@/lib/utils";

export function TerminalWindowDots({ className }: { className?: string }) {
	return (
		<span aria-hidden="true" className={cn("inline-flex items-center gap-1.5", className)}>
			<span className="size-2.5 rounded-[2px] bg-[#ff7335]" />
			<span className="size-2.5 rounded-[2px] bg-[#ffcb63]" />
			<span className="size-2.5 rounded-[2px] bg-[#68f6e2] ring-1 ring-foreground/15" />
		</span>
	);
}
