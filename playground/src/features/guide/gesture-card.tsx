import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface GestureCardProps {
	icon: LucideIcon;
	title: string;
	description: ReactNode;
	hint?: string;
	className?: string;
}

export function GestureCard({ icon: Icon, title, description, hint, className }: GestureCardProps) {
	return (
		<Card
			className={cn(
				"gap-0 rounded-xl py-0 shadow-none transition-[border-color] duration-150 ease-out [@media(hover:hover)_and_(pointer:fine)]:hover:border-foreground/20",
				className,
			)}
		>
			<CardContent className="flex h-full flex-col gap-3 p-4 sm:p-5">
				<div className="flex items-center justify-between gap-3">
					<span
						aria-hidden="true"
						className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-border/70 bg-muted/60 text-foreground"
					>
						<Icon className="size-4 text-muted-foreground" aria-hidden="true" />
					</span>
					{hint ? (
						<span className="rounded-md border border-border bg-surface-subtle px-2 py-0.5 font-mono text-[11px] font-medium text-muted-foreground">
							{hint}
						</span>
					) : null}
				</div>
				<div className="space-y-1.5">
					<h3 className="font-display text-base leading-snug font-semibold tracking-tight text-foreground">
						{title}
					</h3>
					<p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
				</div>
			</CardContent>
		</Card>
	);
}
