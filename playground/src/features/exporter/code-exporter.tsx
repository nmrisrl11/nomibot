import { useId, useState } from "react";
import { CodeBlock } from "@/features/exporter/code-block";
import { InstallCommandBar } from "@/features/exporter/install-command-bar";
import { trackSnippetCopy } from "@/lib/analytics";
import { packFor } from "@/lib/collections";
import { PACK_INSTALL_COMMAND } from "@/lib/export";
import type { CodeLanguage, FooterSurface, NomiBotCharacter } from "@/types/playground";

export interface CodeExporterProps {
	characterId: NomiBotCharacter;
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

	const pack = packFor(characterId);
	const helperText = showManualCopyHint
		? "Copy the selected code manually."
		: language === "html"
			? `Paste the snippet into your page. It loads NomiBot${pack ? " and the " + pack + " pack" : ""} from jsDelivr.`
			: pack
				? `Install both packages and save the snippet as Footer.tsx. It imports your selected bot from the ${pack} pack.`
				: "React 18+ TypeScript ready. Install the package, then save this component as Footer.tsx.";

	return (
		<section
			id="install-guide"
			aria-labelledby={headingId}
			className="grid scroll-mt-20 items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]"
		>
			<div className="min-w-0 space-y-5">
				<div className="space-y-2">
					<h2
						id={headingId}
						className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl"
					>
						Use this footer
					</h2>
					<p
						id="code-help"
						role="status"
						className="min-h-10 text-sm leading-relaxed text-muted-foreground sm:text-base"
					>
						{helperText}
					</p>
				</div>

				<InstallCommandBar
					key={pack ?? "core"}
					characterId={characterId}
					command={language === "html" ? null : pack ? PACK_INSTALL_COMMAND : undefined}
				/>
			</div>

			<div className="min-w-0">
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
		</section>
	);
}
