import { cn } from "@/lib/utils";

export interface SkipLinkProps {
	targetId?: string;
	label?: string;
	className?: string;
}

export function SkipLink({
	targetId = "#main-content",
	label = "Skip to main content",
	className,
}: SkipLinkProps) {
	return (
		<a
			href={targetId}
			title={label}
			className={cn(
				"sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:inline-flex focus:items-center focus:rounded-lg focus:border focus:border-border focus:bg-foreground focus:px-3.5 focus:py-2 focus:text-sm focus:font-semibold focus:text-background focus:shadow-md focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background focus:outline-none",
				className,
			)}
		>
			{label}
		</a>
	);
}
