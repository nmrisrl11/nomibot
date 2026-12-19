import type { ComponentType } from "react";
import { loader, type MetaData, type PageData, type VirtualFile } from "fumadocs-core/source";
import type { TOCItemType } from "fumadocs-core/toc";
import type * as PageTree from "fumadocs-core/page-tree";
import type { SearchLink } from "fumadocs-ui/contexts/search";

interface DocFrontmatter {
	readonly title: string;
	readonly description?: string;
}

interface FrontmatterModule {
	readonly frontmatter: DocFrontmatter;
}

export interface CompiledDocModule {
	readonly default: ComponentType<{ readonly components?: Record<string, unknown> }>;
	readonly frontmatter: DocFrontmatter;
	readonly toc?: TOCItemType[];
}

interface DocsPageData extends PageData {
	readonly load: () => Promise<CompiledDocModule>;
}

interface MetaJsonModule extends MetaData {
	readonly default?: MetaData;
}

export interface DocsPageRecord {
	readonly url: string;
	readonly title: string;
	readonly description?: string;
	readonly load: () => Promise<CompiledDocModule>;
}

const CONTENT_PREFIX = "../../content/docs/";

const eagerFrontmatter = import.meta.glob<FrontmatterModule>("../../content/docs/**/*.mdx", {
	eager: true,
	query: "?only=frontmatter",
});

const lazyBodies = import.meta.glob<CompiledDocModule>("../../content/docs/**/*.mdx");

const eagerMetas = import.meta.glob<MetaJsonModule>("../../content/docs/**/meta.json", {
	eager: true,
});

function toVirtualPath(globKey: string): string {
	return globKey.startsWith(CONTENT_PREFIX) ? globKey.slice(CONTENT_PREFIX.length) : globKey;
}

const virtualFiles: VirtualFile<{ pageData: DocsPageData; metaData: MetaData }>[] = [];

for (const [globKey, mod] of Object.entries(eagerFrontmatter)) {
	const bodyLoader = lazyBodies[globKey];
	if (!bodyLoader) continue;

	virtualFiles.push({
		type: "page",
		path: toVirtualPath(globKey),
		data: {
			title: mod.frontmatter?.title ?? "NomiBot Docs",
			description: mod.frontmatter?.description,
			load: bodyLoader,
		},
	});
}

for (const [globKey, mod] of Object.entries(eagerMetas)) {
	const data: MetaData = mod.default ?? mod;
	virtualFiles.push({
		type: "meta",
		path: toVirtualPath(globKey),
		data,
	});
}

const docsSource = loader({
	baseUrl: "/docs",
	source: {
		files: virtualFiles,
	},
});

export const docsPageTree: PageTree.Root = docsSource.getPageTree();

const pagesByUrl = new Map<string, DocsPageRecord>();

for (const page of docsSource.getPages()) {
	pagesByUrl.set(page.url, {
		url: page.url,
		title: page.data.title ?? "NomiBot Docs",
		description: page.data.description,
		load: page.data.load,
	});
}

const resolvedModules = new Map<string, CompiledDocModule>();
const inflightLoads = new Map<string, Promise<CompiledDocModule>>();

export function getDocsPageByPathname(pathname: string): DocsPageRecord | null {
	return pagesByUrl.get(pathname) ?? null;
}

export function getCachedDocModule(url: string): CompiledDocModule | null {
	return resolvedModules.get(url) ?? null;
}

export function loadDocModule(page: DocsPageRecord): Promise<CompiledDocModule> {
	const cached = resolvedModules.get(page.url);
	if (cached) return Promise.resolve(cached);

	const inflight = inflightLoads.get(page.url);
	if (inflight) return inflight;

	const request = page
		.load()
		.then((compiled) => {
			resolvedModules.set(page.url, compiled);
			inflightLoads.delete(page.url);
			return compiled;
		})
		.catch((error: unknown) => {
			inflightLoads.delete(page.url);
			throw error;
		});

	inflightLoads.set(page.url, request);
	return request;
}

export const DOCS_QUICK_LINKS: SearchLink[] = [
	["Overview", "/docs"],
	["Quick Start", "/docs/quick-start"],
	["React & Next.js", "/docs/guides/react"],
	["Plain HTML & CDN", "/docs/guides/html"],
	["Core & Bundled Themes", "/docs/companions/core-and-themes"],
	["Optional Expansions", "/docs/companions/expansions"],
	["Props & Attributes", "/docs/reference/props-and-attributes"],
	["Playground", "/"],
];
