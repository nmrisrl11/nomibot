import {
	CheckIcon,
	Code2Icon,
	CopyIcon,
	FileCode2Icon,
	LayersIcon,
	ShieldCheckIcon,
	TerminalIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { trackInstallCopy } from "@/lib/analytics";
import { installCommandFor } from "@/lib/export";
import { cn } from "@/lib/utils";
import type { CompanionId } from "@/types/playground";

const INTEGRATION_HIGHLIGHTS = [
	{
		icon: Code2Icon,
		title: "React 18+, Next.js & HTML",
		detail: "Import <NomiBot /> or drop in <nomi-footer> anywhere.",
	},
	{
		icon: LayersIcon,
		title: "Zero CSS imports",
		detail: "Self-contained Shadow DOM canvas inherits your footer colors.",
	},
	{
		icon: FileCode2Icon,
		title: "TypeScript included",
		detail: "Strict character IDs and component prop types out of the box.",
	},
	{
		icon: ShieldCheckIcon,
		title: "Local-only memory",
		detail: "Lightweight, zero runtime deps, trust stays in localStorage.",
	},
] as const;

export interface InstallCommandBarProps {
	characterId: CompanionId;
	command?: string | null;
	className?: string;
}

export function InstallCommandBar({ characterId, command, className }: InstallCommandBarProps) {
	const resolvedCommand = command === undefined ? installCommandFor(characterId) : command;
	const { copied, copy } = useCopyToClipboard();
	const ActionIcon = copied ? CheckIcon : CopyIcon;

	return (
		<div className={cn("space-y-4", className)}>
			{resolvedCommand && (
				<div className="rounded-xl border border-border bg-card p-1.5">
					<div className="flex items-center justify-between gap-2 rounded-lg bg-muted/55 px-3 py-2">
						<div className="flex min-w-0 items-center gap-2">
							<TerminalIcon className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
							<span
								aria-hidden="true"
								className="font-mono text-sm font-medium text-muted-foreground"
							>
								$
							</span>
							<code
								id="install-command"
								tabIndex={-1}
								className="min-w-0 font-mono text-sm wrap-anywhere text-foreground"
							>
								{resolvedCommand}
							</code>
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
			)}

			<div className="rounded-xl border border-border bg-card/75 p-4">
				<p className="mb-3 font-mono text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
					What&apos;s included
				</p>
				<ul className="space-y-2.5">
					{INTEGRATION_HIGHLIGHTS.map(({ icon: Icon, title, detail }) => (
						<li key={title} className="flex items-start gap-2.5">
							<span
								aria-hidden="true"
								className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-md border border-border/70 bg-muted/60 text-muted-foreground"
							>
								<Icon className="size-3.5" aria-hidden="true" />
							</span>
							<div className="min-w-0 space-y-0.5">
								<p className="text-xs font-medium text-foreground">{title}</p>
								<p className="text-xs leading-relaxed text-muted-foreground">{detail}</p>
							</div>
						</li>
					))}
				</ul>
			</div>
		</div>
	);
}
