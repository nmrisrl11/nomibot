import type { ComponentProps, ReactNode } from "react";
import {
	CircleCheckIcon,
	CircleXIcon,
	InfoIcon,
	LightbulbIcon,
	TriangleAlertIcon,
	type LucideIcon,
} from "lucide-react";

type RawCalloutType = "info" | "warn" | "warning" | "error" | "success" | "tip" | "idea";
type ResolvedCalloutType = "info" | "warning" | "error" | "success" | "idea";

export interface DocsCalloutProps extends Omit<ComponentProps<"div">, "title"> {
	readonly title?: ReactNode;
	readonly type?: RawCalloutType;
	readonly icon?: ReactNode;
	readonly children?: ReactNode;
}

const CALLOUT_ICONS: Readonly<Record<ResolvedCalloutType, LucideIcon>> = {
	info: InfoIcon,
	warning: TriangleAlertIcon,
	error: CircleXIcon,
	success: CircleCheckIcon,
	idea: LightbulbIcon,
};

function resolveCalloutType(type: RawCalloutType = "info"): ResolvedCalloutType {
	if (type === "warn") return "warning";
	if (type === "tip") return "info";
	return type;
}

export function DocsCallout({
	title,
	type = "info",
	icon,
	children,
	className = "",
	...rest
}: DocsCalloutProps) {
	const resolvedType = resolveCalloutType(type);
	const IconComponent = CALLOUT_ICONS[resolvedType];

	return (
		<div
			role={resolvedType === "error" ? "alert" : "note"}
			data-docs-callout=""
			data-callout-type={resolvedType}
			className={`docs-callout my-5 flex items-start gap-3 rounded-xl border border-fd-border px-4 py-3.5 text-sm leading-relaxed text-fd-foreground ${className}`.trim()}
			{...rest}
		>
			<span className="docs-callout-icon mt-0.5 flex size-5 shrink-0 items-center justify-center">
				{icon ?? <IconComponent className="size-4" aria-hidden="true" />}
			</span>
			<div className="min-w-0 flex-1 space-y-1">
				{title ? (
					<p className="text-fd-foreground my-0! font-display text-sm font-semibold tracking-tight">
						{title}
					</p>
				) : null}
				<div className="prose-no-margin text-fd-muted-foreground empty:hidden">{children}</div>
			</div>
		</div>
	);
}
