import { PauseIcon } from "lucide-react";
import { Card, Cards } from "fumadocs-ui/components/card";
import { Step, Steps } from "fumadocs-ui/components/steps";
import defaultMdxComponents from "fumadocs-ui/mdx";
import { CompanionPreview } from "@/docs/companion-preview";
import { DocsCallout } from "@/docs/docs-callout";
import { DocsTab, DocsTabs } from "@/docs/docs-tabs";

/**
 * Crisp inline MDX badge rendering the canonical Lucide PauseIcon
 * so documentation never uses fake `||` text glyphs for the pause control.
 */
export function PauseIconBadge() {
	return (
		<span
			data-docs-pause-badge=""
			role="img"
			aria-label="Pause icon"
			title="Pause icon"
			className="not-prose border-fd-border bg-fd-muted text-fd-foreground mx-0.5 inline-flex items-center justify-center rounded-md border px-1.5 py-0.5 align-middle"
		>
			<PauseIcon className="inline-block size-3.5 align-middle" aria-hidden="true" />
		</span>
	);
}

export { CompanionPreview };

export const docsMdxComponents: Record<string, unknown> = {
	...defaultMdxComponents,
	Callout: DocsCallout,
	Card,
	Cards,
	Steps,
	Step,
	Tabs: DocsTabs,
	Tab: DocsTab,
	CompanionPreview,
	PauseIconBadge,
};
