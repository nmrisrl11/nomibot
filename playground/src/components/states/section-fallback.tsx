import { cn } from "@/lib/utils";

export interface SectionFallbackProps {
	id?: string;
	label: string;
	minHeightClassName?: string;
}

function SkeletonBlock({ className }: { readonly className: string }) {
	return (
		<div
			aria-hidden="true"
			className={cn("rounded-lg bg-surface-subtle motion-safe:animate-pulse", className)}
		/>
	);
}

export function SectionFallback({
	id,
	label,
	minHeightClassName = "min-h-80",
}: SectionFallbackProps) {
	return (
		<section
			id={id}
			role="status"
			aria-busy="true"
			aria-label={label}
			className={cn("scroll-mt-20 space-y-5", minHeightClassName)}
		>
			<span className="sr-only">{label}</span>

			<div className="space-y-2.5">
				<SkeletonBlock className="h-7 w-48 sm:w-56" />
				<SkeletonBlock className="h-4 w-full max-w-md" />
			</div>

			<div className="grid gap-4 sm:grid-cols-2">
				<div className="rounded-2xl border border-border bg-card p-4">
					<SkeletonBlock className="h-28 w-full rounded-xl" />
				</div>
				<div className="rounded-2xl border border-border bg-card p-4">
					<SkeletonBlock className="h-28 w-full rounded-xl" />
				</div>
			</div>
		</section>
	);
}
