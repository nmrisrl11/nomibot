import { AlertTriangleIcon } from "lucide-react";
import { memo, type ReactNode, useId } from "react";
import { NomiBotMark } from "@/components/brand/nomibot-mark";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ErrorStateAction =
	| {
			readonly kind: "button";
			readonly label: string;
			readonly onClick: () => void;
			readonly icon?: ReactNode;
	  }
	| {
			readonly kind: "link";
			readonly label: string;
			readonly href: string;
			readonly title: string;
			readonly icon?: ReactNode;
	  };

export interface ErrorStateProps {
	readonly statusLabel?: string;
	readonly title: string;
	readonly description: string;
	readonly primaryAction?: ErrorStateAction;
	readonly secondaryAction?: ErrorStateAction;
	readonly headingLevel?: "h1" | "h2" | "h3";
	readonly headingId?: string;
	readonly className?: string;
}

function ActionControl({
	action,
	variant,
}: {
	readonly action: ErrorStateAction;
	readonly variant: "default" | "outline";
}) {
	if (action.kind === "link") {
		return (
			<Button asChild variant={variant} size="lg">
				<a href={action.href} title={action.title}>
					{action.icon}
					<span>{action.label}</span>
				</a>
			</Button>
		);
	}

	return (
		<Button type="button" variant={variant} size="lg" onClick={action.onClick}>
			{action.icon}
			<span>{action.label}</span>
		</Button>
	);
}

export const ErrorState = memo(function ErrorState({
	statusLabel = "RUNTIME ERROR",
	title,
	description,
	primaryAction,
	secondaryAction,
	headingLevel = "h1",
	headingId,
	className,
}: ErrorStateProps) {
	const fallbackHeadingId = useId();
	const resolvedHeadingId = headingId ?? fallbackHeadingId;
	const Heading = headingLevel;

	return (
		<section
			role="alert"
			aria-labelledby={resolvedHeadingId}
			className={cn(
				"mx-auto flex w-full max-w-5xl flex-1 items-center justify-center px-4 py-12 sm:px-6 sm:py-16",
				className,
			)}
		>
			<div className="flex w-full max-w-lg flex-col items-center rounded-2xl border border-border bg-card p-6 text-center sm:p-10">
				<div
					aria-hidden="true"
					className="relative mb-6 flex size-24 items-center justify-center rounded-xl border border-border bg-surface-subtle"
				>
					<NomiBotMark size={56} decorative />
					<span className="absolute -right-2 -bottom-2 flex size-7 items-center justify-center rounded-lg border border-destructive/30 bg-[color-mix(in_oklab,var(--destructive)_12%,var(--card))] text-destructive">
						<AlertTriangleIcon className="size-4" />
					</span>
				</div>

				<p className="mb-3 inline-flex items-center gap-1.5 rounded-lg border border-destructive/25 bg-[color-mix(in_oklab,var(--destructive)_8%,var(--card))] px-2.5 py-1 font-mono text-xs font-semibold tracking-wider text-destructive uppercase tabular-nums">
					<span>{statusLabel}</span>
				</p>

				<Heading
					id={resolvedHeadingId}
					className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
				>
					{title}
				</Heading>

				<p className="mt-2.5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
					{description}
				</p>

				{primaryAction || secondaryAction ? (
					<div className="mt-7 flex w-full flex-wrap items-center justify-center gap-2.5">
						{primaryAction ? <ActionControl action={primaryAction} variant="default" /> : null}
						{secondaryAction ? <ActionControl action={secondaryAction} variant="outline" /> : null}
					</div>
				) : null}
			</div>
		</section>
	);
});
