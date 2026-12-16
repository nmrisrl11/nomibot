import { useMemo } from "react";
import { AlertCircleIcon, CheckIcon, CopyIcon, MoonIcon, SunIcon } from "lucide-react";
import { TerminalWindowDots } from "@/components/brand/pixel-accents";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useCopyToClipboard } from "@/hooks/use-copy-to-clipboard";
import { tokenizeSnippet } from "@/lib/export";
import type { CodeLanguage, FooterSurface, SyntaxTokenType } from "@/types/playground";

const TOKEN_CLASSES: Readonly<Record<Exclude<SyntaxTokenType, "plain">, string>> = {
	keyword: "syntax-keyword",
	tag: "syntax-tag",
	string: "syntax-string",
	prop: "syntax-prop",
	comment: "syntax-comment",
};

interface CopySnippetButtonProps {
	snippet: string;
	disabled: boolean;
	onCopy?: () => void;
	onFallback?: () => void;
}

function CopySnippetButton({ snippet, disabled, onCopy, onFallback }: CopySnippetButtonProps) {
	const { copied, copy } = useCopyToClipboard();
	const ActionIcon = copied ? CheckIcon : CopyIcon;

	async function handleCopy() {
		onCopy?.();
		const ok = await copy(snippet, "snippet");
		if (!ok) {
			onFallback?.();
		}
	}

	return (
		<Button
			id="copy-code"
			type="button"
			size="sm"
			disabled={disabled}
			aria-live="polite"
			className="w-27 shrink-0 justify-center"
			onClick={() => {
				void handleCopy();
			}}
		>
			<ActionIcon data-icon="inline-start" aria-hidden="true" />
			{copied ? "Copied!" : "Copy code"}
		</Button>
	);
}

export interface CodeBlockProps {
	snippet: string;
	language: CodeLanguage;
	surface: FooterSurface;
	isInvalidUrl: boolean;
	onLanguageChange: (language: CodeLanguage) => void;
	onSurfaceChange: (surface: FooterSurface) => void;
	onCopy?: () => void;
	onCopyFallback?: (snippet: string) => void;
}

export function CodeBlock({
	snippet,
	language,
	surface,
	isInvalidUrl,
	onLanguageChange,
	onSurfaceChange,
	onCopy,
	onCopyFallback,
}: CodeBlockProps) {
	const filename = language === "html" ? "index.html" : "Footer.tsx";

	const tokens = useMemo(
		() => (snippet && !isInvalidUrl ? tokenizeSnippet(snippet, language) : []),
		[snippet, isInvalidUrl, language],
	);

	const codeBody = (
		<div className="overflow-hidden rounded-xl border border-border/80 bg-surface-subtle/60 dark:bg-background/70">
			{isInvalidUrl ? (
				<div className="flex items-start gap-2.5 p-4 text-sm text-destructive sm:p-5">
					<AlertCircleIcon className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
					<pre
						id="snippet"
						tabIndex={0}
						aria-label="Generated footer code"
						className="overflow-x-auto font-mono text-[13px] leading-relaxed whitespace-pre-wrap"
					>
						<code>Enter a valid https:// or http:// link in Customize.</code>
					</pre>
				</div>
			) : (
				<pre
					id="snippet"
					tabIndex={0}
					aria-label="Generated footer code"
					className="overflow-x-auto p-4 font-mono text-[13px] leading-relaxed text-foreground focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring sm:p-5"
				>
					<code>
						{tokens.map((token, index) =>
							token.type === "plain" ? (
								token.value
							) : (
								<span key={index} className={TOKEN_CLASSES[token.type]}>
									{token.value}
								</span>
							),
						)}
					</code>
				</pre>
			)}
		</div>
	);

	return (
		<Tabs
			value={surface}
			onValueChange={(value) => onSurfaceChange(value as FooterSurface)}
			className="min-w-0 gap-0 rounded-2xl border border-border bg-card p-2"
		>
			<div className="flex flex-wrap items-center gap-2 px-2 pt-1 pb-2.5">
				<div className="flex min-w-0 items-center gap-2.5">
					<TerminalWindowDots />
					<Badge variant="outline" className="font-mono text-xs font-medium text-foreground">
						{filename}
					</Badge>
				</div>

				<div className="ml-auto flex flex-wrap items-center gap-2">
					<Select
						name="language"
						value={language}
						onValueChange={(value) => onLanguageChange(value as CodeLanguage)}
					>
						<SelectTrigger id="language" size="sm" aria-label="Code format" className="min-w-22">
							<SelectValue />
						</SelectTrigger>
						<SelectContent>
							<SelectItem value="react">React</SelectItem>
							<SelectItem value="html">HTML</SelectItem>
						</SelectContent>
					</Select>

					<TabsList aria-label="Code surface theme" className="h-8 p-0.5">
						<TabsTrigger value="light" className="h-7 px-2 text-xs">
							<SunIcon className="size-3.5" aria-hidden="true" />
							<span>Light</span>
						</TabsTrigger>
						<TabsTrigger value="dark" className="h-7 px-2 text-xs">
							<MoonIcon className="size-3.5" aria-hidden="true" />
							<span>Dark</span>
						</TabsTrigger>
					</TabsList>

					<CopySnippetButton
						key={snippet}
						snippet={snippet}
						disabled={isInvalidUrl || !snippet}
						onCopy={onCopy}
						onFallback={() => onCopyFallback?.(snippet)}
					/>
				</div>
			</div>

			{(["light", "dark"] as const).map((panelSurface) => (
				<TabsContent
					key={panelSurface}
					value={panelSurface}
					forceMount
					hidden={surface !== panelSurface}
					tabIndex={-1}
					className="min-w-0 data-[state=inactive]:hidden"
				>
					{surface === panelSurface ? codeBody : null}
				</TabsContent>
			))}
		</Tabs>
	);
}
