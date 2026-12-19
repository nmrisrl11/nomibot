import { lazy, useEffect, useState } from "react";
import { ArrowLeftIcon } from "lucide-react";
import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { DocsBody, DocsDescription, DocsPage, DocsTitle } from "fumadocs-ui/layouts/docs/page";
import { RootProvider } from "fumadocs-ui/provider/base";
import { VercelAnalytics } from "@/components/analytics/vercel-analytics";
import { THEME_STORAGE_KEY } from "@/lib/storage";
import { docsLayoutOptions } from "@/docs/layout-options";
import { docsMdxComponents } from "@/docs/mdx-components";
import { DocsRouterProvider, useDocsPathname, useDocsRouter } from "@/docs/router";
import {
	DOCS_QUICK_LINKS,
	docsPageTree,
	getDocsPageByPathname,
	type CompiledDocModule,
	type DocsPageRecord,
} from "@/docs/source";
import { DocsThemeSync } from "@/docs/theme-sync";

const LazyStaticSearchDialog = lazy(() => import("@/docs/search-dialog"));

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

function ActiveDocsContent({ page }: { readonly page: DocsPageRecord }) {
	const [loadState, setLoadState] = useState<PageLoadState | null>(null);

	useEffect(() => {
		let cancelled = false;
		void page
			.load()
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
	const activeCompiled = activeState?.status === "loaded" ? activeState.compiled : null;
	const activeError = activeState?.status === "error" ? activeState.message : null;
	const MdxBody = activeCompiled?.default;

	return (
		<DocsPage
			toc={activeCompiled?.toc ?? []}
			breadcrumb={{ enabled: true }}
			footer={{ enabled: true }}
			tableOfContent={{ enabled: true, style: "clerk" }}
		>
			<DocsTitle>{page.title}</DocsTitle>
			{page.description ? <DocsDescription>{page.description}</DocsDescription> : null}
			<DocsBody>
				{activeError ? (
					<div
						role="alert"
						className="rounded-xl border border-border bg-card p-5 text-sm text-foreground"
					>
						{activeError}
					</div>
				) : MdxBody ? (
					<MdxBody components={docsMdxComponents} />
				) : (
					<div className="min-h-64 animate-pulse space-y-3 pt-2" aria-busy="true">
						<div className="h-4 w-3/4 rounded bg-muted" />
						<div className="h-4 w-5/6 rounded bg-muted" />
						<div className="h-4 w-2/3 rounded bg-muted" />
					</div>
				)}
			</DocsBody>
		</DocsPage>
	);
}

function DocsNotFound({ pathname }: { readonly pathname: string }) {
	const router = useDocsRouter();

	return (
		<DocsPage breadcrumb={{ enabled: false }} footer={{ enabled: false }}>
			<DocsTitle>Page not found</DocsTitle>
			<DocsDescription>
				No documentation page matches <code className="font-mono text-sm">{pathname}</code>.
			</DocsDescription>
			<DocsBody>
				<div className="not-prose mt-4 flex flex-wrap gap-3">
					<button
						type="button"
						onClick={() => router.push("/docs")}
						className="inline-flex h-9 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition-opacity duration-150 ease-out hover:opacity-90"
					>
						<ArrowLeftIcon className="size-4" aria-hidden="true" />
						Back to Docs Overview
					</button>
					<a
						href="/"
						title="Open the interactive NomiBot Playground"
						className="inline-flex h-9 items-center rounded-lg border border-border bg-card px-4 text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:bg-muted"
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
		document.title = page ? `${page.title} — NomiBot Docs` : "Page not found — NomiBot Docs";
	}, [page]);

	return (
		<DocsLayout tree={docsPageTree} {...docsLayoutOptions}>
			{page ? <ActiveDocsContent page={page} /> : <DocsNotFound pathname={pathname} />}
		</DocsLayout>
	);
}

export function DocsApp() {
	return (
		<DocsRouterProvider>
			<RootProvider
				theme={{
					storageKey: THEME_STORAGE_KEY,
					attribute: "class",
					defaultTheme: "system",
					enableSystem: true,
					disableTransitionOnChange: true,
				}}
				search={{
					SearchDialog: LazyStaticSearchDialog,
					links: DOCS_QUICK_LINKS,
				}}
			>
				<DocsThemeSync />
				<DocsShell />
				<VercelAnalytics />
			</RootProvider>
		</DocsRouterProvider>
	);
}
