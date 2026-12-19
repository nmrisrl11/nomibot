import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from "react";
import { ArrowLeftIcon, RotateCcwIcon } from "lucide-react";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import { RootProvider } from "fumadocs-ui/provider/base";
import { VercelAnalytics } from "@/components/analytics/vercel-analytics";
import { THEME_STORAGE_KEY } from "@/lib/storage";
import { docsLayoutOptions } from "@/docs/layout-options";
import { docsMdxComponents } from "@/docs/mdx-components";
import {
	DocsRouterProvider,
	scrollToHashTarget,
	useDocsPathname,
	useDocsRouter,
} from "@/docs/router";
import type { StaticDocsSearchDialogProps } from "@/docs/search-dialog";
import {
	DOCS_QUICK_LINKS,
	docsPageTree,
	getCachedDocModule,
	getDocsPageByPathname,
	loadDocModule,
	type CompiledDocModule,
	type DocsPageRecord,
} from "@/docs/source";
import { DocsThemeSync } from "@/docs/theme-sync";

const LazyStaticSearchDialog = lazy(() => import("@/docs/search-dialog"));

/**
 * Defers downloading the ~112 KB static search runtime until the user actually
 * opens search (Ctrl/Cmd+K or Search trigger), keeping initial /docs load lean.
 */
function LazySearchDialogGate(props: StaticDocsSearchDialogProps) {
	const [activated, setActivated] = useState(props.open);
	if (props.open && !activated) {
		setActivated(true);
	}
	if (!activated) return null;
	return (
		<Suspense fallback={null}>
			<LazyStaticSearchDialog {...props} />
		</Suspense>
	);
}

const DOCS_THEME_CONFIG = {
	storageKey: THEME_STORAGE_KEY,
	attribute: "class" as const,
	defaultTheme: "system",
	enableSystem: true,
	disableTransitionOnChange: true,
};

const DOCS_SEARCH_CONFIG = {
	SearchDialog: LazySearchDialogGate,
	links: DOCS_QUICK_LINKS,
};

type PageLoadState =
	| {
			readonly url: string;
			readonly status: "loaded";
			readonly compiled: CompiledDocModule;
	  }
	| {
			readonly url: string;
			readonly status: "error";
			readonly message: string;
	  };

interface DocsErrorBoundaryProps {
	readonly resetKey: string;
	readonly children: ReactNode;
}

interface DocsErrorBoundaryState {
	readonly hasError: boolean;
	readonly prevResetKey: string;
}

class DocsErrorBoundary extends Component<DocsErrorBoundaryProps, DocsErrorBoundaryState> {
	override state: DocsErrorBoundaryState = {
		hasError: false,
		prevResetKey: this.props.resetKey,
	};

	static getDerivedStateFromError(): Partial<DocsErrorBoundaryState> {
		return { hasError: true };
	}

	static getDerivedStateFromProps(
		props: DocsErrorBoundaryProps,
		state: DocsErrorBoundaryState,
	): Partial<DocsErrorBoundaryState> | null {
		if (props.resetKey !== state.prevResetKey) {
			return { hasError: false, prevResetKey: props.resetKey };
		}
		return null;
	}

	override render(): ReactNode {
		if (!this.state.hasError) {
			return this.props.children;
		}
		return (
			<DocsPage breadcrumb={{ enabled: false }} footer={{ enabled: false }} tabIndex={-1}>
				<DocsTitle>Something went wrong</DocsTitle>
				<DocsDescription>
					An unexpected error interrupted this documentation page. Try reloading or return to the
					Docs Overview.
				</DocsDescription>
				<DocsBody>
					<div className="not-prose mt-4 flex flex-wrap gap-3">
						<button
							type="button"
							onClick={() => this.setState({ hasError: false })}
							className="docs-pressable bg-fd-primary text-fd-primary-foreground inline-flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-opacity duration-150 ease-out"
						>
							<RotateCcwIcon className="size-4" aria-hidden="true" />
							Try again
						</button>
						<a
							href="/docs"
							title="Return to NomiBot Docs Overview"
							className="docs-pressable border-fd-border bg-fd-card text-fd-foreground inline-flex h-9 items-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors duration-150 ease-out"
						>
							<ArrowLeftIcon className="size-4" aria-hidden="true" />
							Docs Overview
						</a>
					</div>
				</DocsBody>
			</DocsPage>
		);
	}
}

const SITE_ORIGIN = "https://try-nomibot.vercel.app";
const DEFAULT_DOCS_DESCRIPTION =
	"Official documentation for NomiBot — lightweight, zero-dependency interactive pixel-art footer companions for React, Next.js, and plain HTML.";

let autoFieldCounter = 0;

function hydrateA11yAttributes(scope: ParentNode = document.body): void {
	if (!scope) return;

	if (scope instanceof Element) {
		hydrateElementA11y(scope);
	}

	for (const anchor of scope.querySelectorAll<HTMLAnchorElement>("a:not([title])")) {
		hydrateAnchorTitle(anchor);
	}

	for (const bar of scope.querySelectorAll<Element>('[role="progressbar"]:not([aria-label])')) {
		bar.setAttribute("aria-label", "Page reading progress");
	}

	for (const field of scope.querySelectorAll<
		HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
	>("input, select, textarea")) {
		hydrateFormFieldIdentity(field);
	}
}

function hydrateElementA11y(el: Element): void {
	if (el instanceof HTMLAnchorElement && !el.hasAttribute("title")) {
		hydrateAnchorTitle(el);
	} else if (el.getAttribute("role") === "progressbar" && !el.hasAttribute("aria-label")) {
		el.setAttribute("aria-label", "Page reading progress");
	} else if (
		el instanceof HTMLInputElement ||
		el instanceof HTMLSelectElement ||
		el instanceof HTMLTextAreaElement
	) {
		hydrateFormFieldIdentity(el);
	}
}

function hydrateAnchorTitle(anchor: HTMLAnchorElement): void {
	const label =
		anchor.getAttribute("aria-label")?.trim() ||
		anchor.textContent?.replace(/Copy Anchor Link|Copied Anchor Link/g, "").trim() ||
		anchor.getAttribute("href") ||
		"";
	if (label) {
		anchor.setAttribute("title", label);
	}
}

function hydrateFormFieldIdentity(
	field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement,
): void {
	const existingId = field.id.trim();
	const existingName = field.getAttribute("name")?.trim() ?? "";
	if (existingId && existingName) return;

	if (!existingId && !existingName) {
		autoFieldCounter += 1;
		const generated = field.hasAttribute("data-fd-search-dialog-input")
			? "fd-docs-search-input"
			: `fd-docs-field-${autoFieldCounter}`;
		field.id = generated;
		field.setAttribute("name", generated);
		return;
	}

	if (!existingId) {
		field.id = existingName;
	} else if (!existingName) {
		field.setAttribute("name", existingId);
	}
}

function setMetaContent(selector: string, content: string): void {
	const node = document.querySelector<HTMLMetaElement>(selector);
	if (node) {
		node.setAttribute("content", content);
	}
}

function syncDocsHeadMetadata(page: DocsPageRecord | null): void {
	const fullTitle = page ? `${page.title} — NomiBot Docs` : "Page not found — NomiBot Docs";
	const description = page?.description?.trim() || DEFAULT_DOCS_DESCRIPTION;
	const canonicalUrl = `${SITE_ORIGIN}${page ? page.url : "/docs"}`;

	document.title = fullTitle;
	setMetaContent('meta[name="description"]', description);
	setMetaContent(
		'meta[name="robots"]',
		page ? "index, follow, max-image-preview:large" : "noindex, follow",
	);
	setMetaContent('meta[property="og:title"]', fullTitle);
	setMetaContent('meta[property="og:description"]', description);
	setMetaContent('meta[property="og:url"]', canonicalUrl);
	setMetaContent('meta[name="twitter:title"]', fullTitle);
	setMetaContent('meta[name="twitter:description"]', description);

	const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
	if (canonical) {
		canonical.setAttribute("href", canonicalUrl);
	}
}

function ActiveDocsContent({ page }: { readonly page: DocsPageRecord }) {
	const cachedCompiled = getCachedDocModule(page.url);
	const [loadState, setLoadState] = useState<PageLoadState | null>(null);

	useEffect(() => {
		if (getCachedDocModule(page.url)) return;

		let cancelled = false;
		void loadDocModule(page)
			.then((compiled) => {
				if (!cancelled) {
					setLoadState({ url: page.url, status: "loaded", compiled });
				}
			})
			.catch((err: unknown) => {
				if (!cancelled) {
					setLoadState({
						url: page.url,
						status: "error",
						message: err instanceof Error ? err.message : "Could not load this documentation page.",
					});
				}
			});
		return () => {
			cancelled = true;
		};
	}, [page]);

	const activeState = loadState?.url === page.url ? loadState : null;
	const activeCompiled =
		cachedCompiled ?? (activeState?.status === "loaded" ? activeState.compiled : null);
	const activeError = activeState?.status === "error" ? activeState.message : null;
	const MdxBody = activeCompiled?.default;

	// Complete cold deep-links and cross-page hash navigation once MDX headings mount.
	useEffect(() => {
		if (!activeCompiled) return;
		hydrateA11yAttributes();

		const { hash } = window.location;
		if (!hash) return;
		const frame = window.requestAnimationFrame(() => {
			scrollToHashTarget(hash, { instant: true });
		});
		return () => window.cancelAnimationFrame(frame);
	}, [activeCompiled, page.url]);

	return (
		<DocsPage
			toc={activeCompiled?.toc ?? []}
			breadcrumb={{ enabled: true }}
			footer={{ enabled: Boolean(MdxBody) }}
			tableOfContent={{ enabled: true, style: "clerk" }}
			tabIndex={-1}
		>
			<DocsTitle>{page.title}</DocsTitle>
			{page.description ? <DocsDescription>{page.description}</DocsDescription> : null}
			<DocsBody>
				{activeError ? (
					<div
						role="alert"
						className="border-fd-border bg-fd-card text-fd-foreground rounded-xl border p-5 text-sm"
					>
						{activeError}
					</div>
				) : MdxBody ? (
					<MdxBody components={docsMdxComponents} />
				) : (
					<div className="min-h-64 space-y-3 pt-2" aria-busy="true" aria-label="Loading page">
						<div className="bg-fd-muted h-4 w-3/4 rounded" />
						<div className="bg-fd-muted h-4 w-5/6 rounded" />
						<div className="bg-fd-muted h-4 w-2/3 rounded" />
					</div>
				)}
			</DocsBody>
		</DocsPage>
	);
}

function DocsNotFound({ pathname }: { readonly pathname: string }) {
	const router = useDocsRouter();

	useEffect(() => {
		hydrateA11yAttributes();
	}, [pathname]);

	return (
		<DocsPage breadcrumb={{ enabled: false }} footer={{ enabled: false }} tabIndex={-1}>
			<DocsTitle>Page not found</DocsTitle>
			<DocsDescription>
				No documentation page matches <code className="font-mono text-sm">{pathname}</code>.
			</DocsDescription>
			<DocsBody>
				<div className="not-prose mt-4 flex flex-wrap gap-3">
					<button
						type="button"
						onClick={() => router.push("/docs")}
						className="docs-pressable bg-fd-primary text-fd-primary-foreground inline-flex h-9 items-center gap-2 rounded-lg px-4 text-sm font-semibold transition-opacity duration-150 ease-out"
					>
						<ArrowLeftIcon className="size-4" aria-hidden="true" />
						Back to Docs Overview
					</button>
					<a
						href="/"
						title="Open the interactive NomiBot Playground"
						className="docs-pressable border-fd-border bg-fd-card text-fd-foreground inline-flex h-9 items-center rounded-lg border px-4 text-sm font-medium transition-colors duration-150 ease-out"
					>
						Open Playground
					</a>
				</div>
			</DocsBody>
		</DocsPage>
	);
}

function DocsShell() {
	const pathname = useDocsPathname();
	const page = getDocsPageByPathname(pathname);

	useEffect(() => {
		syncDocsHeadMetadata(page);
		hydrateA11yAttributes();
	}, [page, pathname]);

	useEffect(() => {
		hydrateA11yAttributes();
		const observer = new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				for (const node of mutation.addedNodes) {
					if (node instanceof Element) {
						hydrateA11yAttributes(node);
					}
				}
			}
		});
		observer.observe(document.body, { childList: true, subtree: true });
		return () => observer.disconnect();
	}, []);

	return (
		<DocsLayout tree={docsPageTree} {...docsLayoutOptions}>
			<DocsErrorBoundary resetKey={pathname}>
				{page ? <ActiveDocsContent page={page} /> : <DocsNotFound pathname={pathname} />}
			</DocsErrorBoundary>
		</DocsLayout>
	);
}

export function DocsApp() {
	return (
		<DocsRouterProvider>
			<RootProvider theme={DOCS_THEME_CONFIG} search={DOCS_SEARCH_CONFIG}>
				<DocsThemeSync />
				<DocsShell />
				<VercelAnalytics />
			</RootProvider>
		</DocsRouterProvider>
	);
}
