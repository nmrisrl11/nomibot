import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { docsMetadata } from "../src/docs/metadata.ts";
import { frontmatter } from "fumadocs-core/content/md/frontmatter";
import { structure } from "fumadocs-core/mdx-plugins/remark-structure";
import { initAdvancedSearch, type AdvancedIndex } from "fumadocs-core/search/server";
import type { Plugin } from "vite";

const SECTION_LABELS: Readonly<Record<string, string>> = {
	guides: "Integration Guides",
	companions: "Companions",
	reference: "Reference",
};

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

function docFiles(contentDir: string) {
	return new Map(
		listMdxFiles(contentDir).map((file) => [toDocUrl(relative(contentDir, file)), file]),
	);
}

function renderDoc(template: string, url: string, file: string, chunk?: string) {
	const data = parseFrontmatterData(frontmatter(readFileSync(file, "utf8")).data);
	const { fullTitle, description, canonicalUrl, json } = docsMetadata({ ...data, url });
	const escape = (value: string) =>
		value
			.replaceAll("&", "&amp;")
			.replaceAll('"', "&quot;")
			.replaceAll("<", "&lt;")
			.replaceAll(">", "&gt;");
	return template
		.replaceAll("__DOC_TITLE__", () => escape(fullTitle))
		.replaceAll("__DOC_DESCRIPTION__", () => escape(description))
		.replaceAll("__DOC_URL__", () => escape(canonicalUrl))
		.replace("__DOC_SCHEMA__", () => json)
		.replace(
			"</head>",
			chunk ? `<link rel="modulepreload" crossorigin href="/${chunk}"></head>` : "</head>",
		);
}

export function docsRoutesPlugin(contentDir: string): Plugin {
	return {
		name: "nomibot-docs-routes",
		configureServer(server) {
			server.middlewares.use(async (req, res, next) => {
				const url = req.url
					?.split("?")[0]
					.replace(/\/$/, "")
					.replace(/^\/docs\.html$/, "/docs");
				if (!url || !(url === "/docs" || url.startsWith("/docs/"))) return next();
				try {
					const file = docFiles(contentDir).get(url);
					const entry = file ? "/docs.html" : "/404.html";
					const template = readFileSync(join(server.config.root, entry), "utf8");
					const html = await server.transformIndexHtml(
						entry,
						file ? renderDoc(template, url, file) : template,
					);
					res.writeHead(file ? 200 : 404, { "Content-Type": "text/html; charset=utf-8" });
					res.end(html);
				} catch (error) {
					next(error);
				}
			});
		},
		configurePreviewServer(server) {
			const routes = docFiles(contentDir);
			server.middlewares.use((req, res, next) => {
				const url = req.url?.split("?")[0].replace(/\/$/, "");
				if (!url || !(url === "/docs" || url.startsWith("/docs/"))) return next();
				if (routes.has(url)) {
					req.url = url + ".html";
					return next();
				}
				if (url.endsWith(".html") && routes.has(url.slice(0, -5))) return next();
				res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
				res.end(readFileSync(join(server.config.root, server.config.build.outDir, "404.html")));
			});
		},
		generateBundle: {
			order: "post",
			handler(_, bundle) {
				const entry = bundle["docs.html"];
				if (entry?.type !== "asset") throw new Error("Missing docs HTML template");
				const template = String(entry.source);
				const chunks = new Map<string, string>();
				for (const output of Object.values(bundle)) {
					if (output.type === "chunk" && output.facadeModuleId)
						chunks.set(output.facadeModuleId.replaceAll("\\", "/"), output.fileName);
				}
				for (const [url, file] of docFiles(contentDir)) {
					const source = renderDoc(template, url, file, chunks.get(file.replaceAll("\\", "/")));
					if (url === "/docs") entry.source = source;
					else this.emitFile({ type: "asset", fileName: url.slice(1) + ".html", source });
				}
			},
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
