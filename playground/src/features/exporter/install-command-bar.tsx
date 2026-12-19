import { CheckIcon, CopyIcon, TerminalIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { trackInstallCopy } from "@/lib/analytics";
import { installCommandFor } from "@/lib/export";
import { cn } from "@/lib/utils";
import type { CompanionId } from "@/types/playground";

export interface InstallCommandBarProps {
	characterId: CompanionId;
	command?: string | null;
	className?: string;
}

export function InstallCommandBar({ characterId, command, className }: InstallCommandBarProps) {
	const resolvedCommand = command === undefined ? installCommandFor(characterId) : command;
	const { copied, copy } = useCopyToClipboard();
	const ActionIcon = copied ? CheckIcon : CopyIcon;

	if (!resolvedCommand) return null;

	return (
		<div className={cn("rounded-2xl border border-border bg-card p-2", className)}>
			<div className="flex items-center justify-between gap-3 rounded-xl border border-border/80 bg-surface-subtle/60 px-3 py-2 dark:bg-background/70">
				<div className="flex min-w-0 flex-1 items-center gap-2">
					<TerminalIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
					<span
						aria-hidden="true"
						className="shrink-0 font-mono text-sm font-medium text-muted-foreground"
					>
						$
					</span>
					<div className="min-w-0 flex-1 overflow-x-auto">
						<code
							id="install-command"
							tabIndex={-1}
							className="block font-mono text-sm whitespace-nowrap text-foreground"
						>
							{resolvedCommand}
						</code>
					</div>
				</div>
				<Button
					id="install"
					type="button"
					variant="outline"
					size="sm"
					aria-live="polite"
					className="w-21 shrink-0 justify-center bg-card"
					onClick={() => {
						void copy(resolvedCommand, "install-command");
						trackInstallCopy(characterId);
					}}
				>
					<ActionIcon data-icon="inline-start" aria-hidden="true" />
					{copied ? "Copied!" : "Copy"}
				</Button>
			</div>
		</div>
	);
}
