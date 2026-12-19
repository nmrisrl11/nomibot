import { useId, useState } from "react";
import { CodeBlock } from "@/features/exporter/code-block";
import { InstallCommandBar } from "@/features/exporter/install-command-bar";
import { IntegrationHighlights } from "@/features/exporter/integration-highlights";
import { trackSnippetCopy } from "@/lib/analytics";
import { collectionMetaForId } from "@/lib/collections";
import type { CodeLanguage, CompanionId, FooterSurface } from "@/types/playground";

export interface CodeExporterProps {
	characterId: CompanionId;
	snippet: string;
	language: CodeLanguage;
	surface: FooterSurface;
	isInvalidUrl: boolean;
	creditVisible: boolean;
	hasLink: boolean;
	seasonal: boolean;
	hasCustomColors: boolean;
	fontSize: string;
	onLanguageChange: (language: CodeLanguage) => void;
	onSurfaceChange: (surface: FooterSurface) => void;
}

export function CodeExporter({
	characterId,
	snippet,
	language,
	surface,
	isInvalidUrl,
	creditVisible,
	hasLink,
	seasonal,
	hasCustomColors,
	fontSize,
	onLanguageChange,
	onSurfaceChange,
}: CodeExporterProps) {
	const headingId = useId();
	const [fallbackSnippet, setFallbackSnippet] = useState<string | null>(null);
	const showManualCopyHint = fallbackSnippet !== null && fallbackSnippet === snippet;

	function handleSnippetCopy() {
		trackSnippetCopy({
			characterId,
			language,
			surface,
			creditVisible,
			hasLink,
			seasonal,
			hasCustomColors,
			fontSize,
		});
	}

	const meta = collectionMetaForId(characterId);
	const helperText = showManualCopyHint
		? "Copy the selected code manually."
		: language === "html"
			? "Paste this snippet into your HTML. It loads NomiBot directly from jsDelivr."
			: meta.kind === "expansion"
				? `React 18+ client component. Install nomibot with ${meta.npmName}, then drop it into your footer.`
				: "React 18+ TypeScript ready. Install nomibot, then drop this component into your footer.";

	return (
		<section id="install-guide" aria-labelledby={headingId} className="scroll-mt-20 space-y-6">
			<div className="max-w-2xl space-y-2">
				<h2
					id={headingId}
					className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
				>
					Drop it into your footer
				</h2>
				<p
					id="code-help"
					role="status"
					className="min-h-6 text-sm leading-relaxed text-muted-foreground sm:text-base"
				>
					{helperText}
				</p>
			</div>

			<div className="space-y-3">
				{language === "react" && <InstallCommandBar characterId={characterId} />}

				<CodeBlock
					snippet={snippet}
					language={language}
					surface={surface}
					isInvalidUrl={isInvalidUrl}
					onLanguageChange={onLanguageChange}
					onSurfaceChange={onSurfaceChange}
					onCopy={handleSnippetCopy}
					onCopyFallback={setFallbackSnippet}
				/>
			</div>

			<IntegrationHighlights />
		</section>
	);
}
