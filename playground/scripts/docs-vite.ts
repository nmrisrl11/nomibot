import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import type { IncomingMessage, ServerResponse } from "node:http";
import { frontmatter } from "fumadocs-core/content/md/frontmatter";
import { structure } from "fumadocs-core/mdx-plugins/remark-structure";
import { initAdvancedSearch, type AdvancedIndex } from "fumadocs-core/search/server";
import type { Plugin } from "vite";

const SECTION_LABELS: Readonly<Record<string, string>> = {
	guides: "Integration Guides",
	companions: "Companions",
	reference: "Reference",
};

const FILE_EXTENSION_RE = /\.[a-z0-9]+$/i;

function listMdxFiles(dir: string): string[] {
	const results: string[] = [];
	for (const entry of readdirSync(dir, { withFileTypes: true })) {
		const fullPath = join(dir, entry.name);
		if (entry.isDirectory()) {
			results.push(...listMdxFiles(fullPath));
		} else if (entry.name.endsWith(".mdx") || entry.name.endsWith(".md")) {
			results.push(fullPath);
		}
	}
	return results.sort();
}

function toDocUrl(relativePath: string): string {
	const normalized = relativePath
		.replaceAll("\\", "/")
		.replace(/\.mdx?$/i, "")
		.replace(/(?:^|\/)index$/i, "");
	return normalized ? `/docs/${normalized}` : "/docs";
}

function toBreadcrumbs(relativePath: string): string[] {
	const segments = relativePath.replaceAll("\\", "/").split("/");
	const folder = segments.length > 1 ? segments[0] : null;
	if (!folder) return ["Docs"];
	return ["Docs", SECTION_LABELS[folder] ?? folder];
}

function parseFrontmatterData(raw: unknown): { title: string; description?: string } {
	if (!raw || typeof raw !== "object") {
		return { title: "NomiBot Docs" };
	}
	const record = raw as Record<string, unknown>;
	return {
		title: typeof record.title === "string" && record.title.trim() ? record.title : "NomiBot Docs",
		description: typeof record.description === "string" ? record.description : undefined,
	};
}

export async function buildDocsSearchIndexJson(contentDir: string): Promise<string> {
	const files = listMdxFiles(contentDir);
	const indexes: AdvancedIndex[] = [];

	for (const filePath of files) {
		const raw = readFileSync(filePath, "utf8");
		const parsed = frontmatter(raw);
		const meta = parseFrontmatterData(parsed.data);
		const relPath = relative(contentDir, filePath).replaceAll("\\", "/");
		const url = toDocUrl(relPath);

		indexes.push({
			id: url,
			url,
			title: meta.title,
			description: meta.description,
			breadcrumbs: toBreadcrumbs(relPath),
			structuredData: structure(parsed.content),
		});
	}

	const server = initAdvancedSearch({
		indexes,
		language: "english",
		sort: { enabled: false },
	});
	const exported = await server.export();
	return JSON.stringify(exported);
}

function rewriteDocsRequest(req: IncomingMessage): void {
	if (!req.url) return;
	const [pathname, search] = req.url.split("?", 2);
	if (pathname === "/docs" || pathname === "/docs/") {
		req.url = search ? `/docs.html?${search}` : "/docs.html";
		return;
	}
	if (pathname.startsWith("/docs/") && !FILE_EXTENSION_RE.test(pathname)) {
		req.url = search ? `/docs.html?${search}` : "/docs.html";
	}
}

function createDocsRewriteMiddleware() {
	return (req: IncomingMessage, _res: ServerResponse, next: () => void) => {
		rewriteDocsRequest(req);
		next();
	};
}

export function docsRoutesPlugin(): Plugin {
	return {
		name: "nomibot-docs-routes",
		configureServer(server) {
			server.middlewares.use(createDocsRewriteMiddleware());
		},
		configurePreviewServer(server) {
			server.middlewares.use(createDocsRewriteMiddleware());
		},
	};
}

export function docsSearchIndexPlugin(contentDir: string): Plugin {
	let cachedPromise: Promise<string> | null = null;

	function getIndexJson(): Promise<string> {
		cachedPromise ??= buildDocsSearchIndexJson(contentDir).catch((error: unknown) => {
			cachedPromise = null;
			throw error;
		});
		return cachedPromise;
	}

	return {
		name: "nomibot-docs-search-index",
		configureServer(server) {
			const invalidate = (file: string) => {
				if (file.endsWith(".mdx") || file.endsWith(".md")) {
					cachedPromise = null;
				}
			};
			server.watcher.on("change", invalidate);
			server.watcher.on("add", invalidate);
			server.watcher.on("unlink", invalidate);

			server.middlewares.use((req, res, next) => {
				const pathname = req.url?.split("?", 1)[0];
				if (pathname !== "/docs-search.json") {
					next();
					return;
				}
				void getIndexJson()
					.then((json) => {
						res.statusCode = 200;
						res.setHeader("Content-Type", "application/json; charset=utf-8");
						res.setHeader("Cache-Control", "no-store");
						res.end(json);
					})
					.catch((error: unknown) => {
						res.statusCode = 500;
						res.end(error instanceof Error ? error.message : "Failed to build docs search index");
					});
			});
		},
		async generateBundle() {
			const json = await buildDocsSearchIndexJson(contentDir);
			this.emitFile({
				type: "asset",
				fileName: "docs-search.json",
				source: json,
			});
		},
	};
}
