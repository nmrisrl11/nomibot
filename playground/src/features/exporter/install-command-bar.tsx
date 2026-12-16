import { CheckIcon, CopyIcon, TerminalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { INSTALL_COMMAND } from "@/lib/export";
import { cn } from "@/lib/utils";

const CHECKPOINTS = [
	"Zero CSS imports",
	"Self-contained canvas",
	"TypeScript types included",
] as const;

export interface InstallCommandBarProps {
	command?: string;
	className?: string;
}

export function InstallCommandBar({
	command = INSTALL_COMMAND,
	className,
}: InstallCommandBarProps) {
	const { copied, copy } = useCopyToClipboard({
		promptLabel: "Copy the install command",
	});
	const ActionIcon = copied ? CheckIcon : CopyIcon;

	return (
		<div className={cn("space-y-3.5", className)}>
			<div className="rounded-xl border border-border bg-card p-1.5 shadow-2xs">
				<div className="flex items-center justify-between gap-2 rounded-lg bg-muted/60 px-3 py-2">
					<div className="flex min-w-0 items-center gap-2">
						<TerminalIcon className="size-4 shrink-0 text-brand-mint" aria-hidden="true" />
						<span aria-hidden="true" className="font-mono text-sm font-semibold text-brand-mint">
							$
						</span>
						<code className="min-w-0 truncate font-mono text-sm text-foreground">{command}</code>
					</div>
					<Button
						id="install"
						type="button"
						variant="outline"
						size="sm"
						aria-live="polite"
						onClick={() => {
							void copy(command);
						}}
					>
						<ActionIcon data-icon="inline-start" aria-hidden="true" />
						{copied ? "Copied!" : "Copy"}
					</Button>
				</div>
			</div>

			<ul className="grid gap-1.5 sm:grid-cols-3 lg:grid-cols-1">
				{CHECKPOINTS.map((item) => (
					<li key={item} className="flex items-center gap-2 text-xs text-muted-foreground">
						<CheckIcon className="size-3.5 shrink-0 text-brand-mint" aria-hidden="true" />
						<span>{item}</span>
					</li>
				))}
			</ul>
		</div>
	);
}
