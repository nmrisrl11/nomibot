import { useSyncExternalStore } from "react";
import { ArrowUpRightIcon, MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "fumadocs-ui/provider/base";
import { SITE_CONFIG } from "@/config/site";
import { trackOutboundClick } from "@/lib/analytics";

const noopSubscribe = () => () => {};

function GitHubMark() {
	return (
		<svg
			viewBox="0 0 24 24"
			width={15}
			height={15}
			fill="currentColor"
			className="shrink-0"
			aria-hidden="true"
		>
			<path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
		</svg>
	);
}

export function DocsSidebarFooter() {
	const { resolvedTheme, setTheme } = useTheme();
	const mounted = useSyncExternalStore(
		noopSubscribe,
		() => true,
		() => false,
	);

	const isDark = mounted && resolvedTheme === "dark";
	const nextTheme = isDark ? "light" : "dark";
	const toggleLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

	return (
		<div data-docs-sidebar-footer="" className="flex w-full items-center justify-between gap-2">
			<a
				href={SITE_CONFIG.links.repository}
				title="View NomiBot on GitHub"
				target="_blank"
				rel="noopener noreferrer"
				onClick={() => trackOutboundClick("github")}
				className="docs-pressable border-fd-border/80 bg-fd-background text-fd-foreground inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors duration-150 ease-out"
			>
				<GitHubMark />
				<span>GitHub</span>
				<ArrowUpRightIcon className="text-fd-muted-foreground size-3.5" aria-hidden="true" />
			</a>

			<button
				type="button"
				data-theme-toggle=""
				aria-label={toggleLabel}
				aria-pressed={isDark}
				title={toggleLabel}
				onClick={() => setTheme(nextTheme)}
				className="docs-pressable border-fd-border bg-fd-muted text-fd-muted-foreground inline-flex h-8 items-center gap-0.5 rounded-lg border p-0.5 transition-colors duration-150 ease-out"
			>
				<span
					aria-hidden="true"
					className={`inline-flex size-6.5 items-center justify-center rounded-md transition-colors duration-150 ease-out ${
						!isDark ? "bg-fd-card text-fd-foreground shadow-xs" : "text-fd-muted-foreground"
					}`}
				>
					<SunIcon className="size-3.5" aria-hidden="true" />
				</span>
				<span
					aria-hidden="true"
					className={`inline-flex size-6.5 items-center justify-center rounded-md transition-colors duration-150 ease-out ${
						isDark ? "bg-fd-card text-fd-foreground shadow-xs" : "text-fd-muted-foreground"
					}`}
				>
					<MoonIcon className="size-3.5" aria-hidden="true" />
				</span>
			</button>
		</div>
	);
}
