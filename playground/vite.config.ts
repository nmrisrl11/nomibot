import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fumadocsMdx } from "fumadocs-mdx/vite";
import { defineConfig, type Plugin } from "vite";
import { docsRoutesPlugin, docsSearchIndexPlugin } from "./scripts/docs-vite.ts";

function escapeRegexRoot(relativeUrl: string): string {
	return fileURLToPath(new URL(relativeUrl, import.meta.url))
		.replaceAll("\\", "/")
		.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
		.replaceAll("/", "[/\\\\]");
}

const srcRoot = escapeRegexRoot("../src/");
const expansionsRoot = escapeRegexRoot("../expansions/");

const coreRuntimePattern = new RegExp(`^${srcRoot}[^/\\\\]+\\.js$`);
const collectionModulePattern = new RegExp(`^${srcRoot}collections[/\\\\][^/\\\\]+\\.js$`);
const expansionCollectionPattern = new RegExp(
	`^${expansionsRoot}(?!shared[/\\\\])[a-z]+[/\\\\][a-z]+\\.js$`,
);
const PIXEL_STRING = /"([ksbwhypradcovmgtlu./]{4,})"/g;
const SKIP_FIELD_BEFORE =
	/(?:badge|name|trait|personality|signature|design|motion|actions|colors|tap|hello)\s*:\s*$/;

function compressPatterns(source: string): string {
	return source.replace(PIXEL_STRING, (match, inner: string, offset: number) => {
		if (SKIP_FIELD_BEFORE.test(source.slice(Math.max(0, offset - 24), offset))) {
			return match;
		}
		const lineEnd = source.indexOf("\n", offset + match.length);
		const restOfLine = source.slice(offset + match.length, lineEnd === -1 ? undefined : lineEnd);
		if (/\.(?:slice|split|reverse)\s*\(/.test(restOfLine)) {
			return match;
		}
		if (!inner.includes("/") && !/([ksbwhypradcovmgtlu.])\1{3,}/.test(inner)) {
			return match;
		}
		const trimmed = inner.includes("/") ? inner.replace(/\.+(?=\/|$)/g, "") : inner;
		const rled = trimmed.replace(
			/([ksbwhypradcovmgtlu.])\1{3,}/g,
			(run, ch: string) => ch + run.length,
		);
		return `"${rled}"`;
	});
}

const posthogDevProxy = {
	"/ph/capture": {
		target: "https://us.i.posthog.com",
		changeOrigin: true,
		rewrite: () => "/i/v0/e/",
	},
};

function characterLabDevRoute(): Plugin {
	return {
		name: "character-lab-dev-route",
		apply: "serve",
		configureServer(server) {
			server.middlewares.use((req, _res, next) => {
				if (req.url) {
					const [pathname, search] = req.url.split("?", 2);
					if (pathname === "/character-lab" || pathname === "/character-lab/") {
						req.url = search ? `/index.html?${search}` : "/index.html";
					}
				}
				next();
			});
		},
	};
}

function preserveCoreRuntime(): Plugin {
	return {
		name: "preserve-core-runtime",
		apply: "build",
		enforce: "pre",
		async resolveId(source, importer, options) {
			if (!importer || importer.includes("node_modules") || !source.endsWith(".js")) return null;
			const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
			if (resolved && coreRuntimePattern.test(resolved.id)) {
				return { id: resolved.id, moduleSideEffects: true };
			}
			return null;
		},
	};
}

function stubReactDomServer(): Plugin {
	const virtualId = "\0nomibot-react-dom-server-stub";
	const serverImportPattern = /^react-dom\/server(?:\.[a-z]+)?$/;
	const stubCode = [
		"export const renderToString = () => '';",
		"export const renderToStaticMarkup = () => '';",
		"export const renderToReadableStream = () => { throw new Error('SSR unavailable in browser'); };",
		"export const resume = renderToReadableStream;",
		"export default { renderToString, renderToStaticMarkup, renderToReadableStream, resume };",
	].join("\n");

	return {
		name: "stub-react-dom-server",
		apply: "build",
		enforce: "pre",
		resolveId(source) {
			if (serverImportPattern.test(source)) {
				return virtualId;
			}
			return null;
		},
		load(id) {
			if (id === virtualId) {
				return stubCode;
			}
			return null;
		},
	};
}

function excludeDevCssSources(): Plugin {
	const appCssPath = fileURLToPath(new URL("./src/index.css", import.meta.url)).replaceAll(
		"\\",
		"/",
	);

	return {
		name: "exclude-dev-css-sources",
		apply: "build",
		enforce: "pre",
		transform(code, id) {
			const cleanId = id.split("?", 1)[0].replaceAll("\\", "/");
			if (cleanId !== appCssPath) return null;
			return {
				code: code.replace(
					'@source not "./lib";',
					'@source not "./lib";\n@source not "./features/character-lab";',
				),
				map: null,
			};
		},
	};
}

function optimizePixelCollections(): Plugin {
	return {
		name: "optimize-pixel-collections",
		apply: "build",
		transform(code, id) {
			const cleanId = id.split("?", 1)[0];
			const isBundled = collectionModulePattern.test(cleanId) && !/[/\\]index\.js$/.test(cleanId);
			const isExpansion = expansionCollectionPattern.test(cleanId);
			if (!isBundled && !isExpansion) {
				return null;
			}
			let trimmed = code
				.replace(/^\s*shell\s*:\s*"square",?\r?\n/gm, "")
				.replace(/^\s*shell\s*:\s*"round",/gm, "\t\t\tshell: 1,");
			if (isExpansion) {
				// Strip dev-only Character Lab copy from production expansion chunks.
				trimmed = trimmed.replace(/^\s*(?:design|motion)\s*:\s*"(?:\\.|[^"\\])*",?\r?\n/gm, "");
			}
			return {
				code: compressPatterns(trimmed),
				map: null,
			};
		},
	};
}

const EXPANSION_CHUNK_SPECS: readonly (readonly [string, string])[] = [
	["adventure", "camping"],
	["adventure", "exploration"],
	["adventure", "survival"],
	["adventure", "extreme"],
	["ancient", "civilizations"],
	["ancient", "archaeology"],
	["ancient", "wonders"],
	["arts", "instruments"],
	["arts", "performance"],
	["arts", "photography"],
	["celebration", "festivals"],
	["celebration", "holidays"],
	["celebration", "traditions"],
	["culinary", "cuisine"],
	["culinary", "desserts"],
	["culinary", "fruits"],
	["culinary", "vegetables"],
	["digital", "systems"],
	["digital", "browsers"],
	["digital", "communication"],
	["digital", "productivity"],
	["discovery", "dinosaurs"],
	["discovery", "science"],
	["discovery", "weather"],
	["discovery", "celestial"],
	["earth", "minerals"],
	["earth", "formations"],
	["earth", "volcanoes"],
	["earth", "fossils"],
	["engineering", "robotics"],
	["engineering", "machinery"],
	["engineering", "construction"],
	["engineering", "energy"],
	["infrastructure", "databases"],
	["infrastructure", "observability"],
	["legends", "mythology"],
	["legends", "haunted"],
	["skills", "sports"],
	["skills", "professions"],
	["wildlife", "mammals"],
	["wildlife", "birds"],
	["wildlife", "insects"],
	["wildlife", "reptiles"],
];

const docsContentDir = fileURLToPath(new URL("./content/docs", import.meta.url));

export default defineConfig({
	base: "/",
	// Query params (?character=<id>) and #anchors only request the root document; unknown paths return HTTP 404.
	appType: "mpa",
	plugins: [
		stubReactDomServer(),
		excludeDevCssSources(),
		...fumadocsMdx({ forcedConfig: {} }),
		react(),
		tailwindcss(),
		characterLabDevRoute(),
		docsRoutesPlugin(docsContentDir),
		docsSearchIndexPlugin(docsContentDir),
		preserveCoreRuntime(),
		optimizePixelCollections(),
	],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
	server: {
		fs: {
			allow: [".."],
		},
		proxy: posthogDevProxy,
	},
	preview: {
		proxy: posthogDevProxy,
	},
	build: {
		target: "es2022",
		emptyOutDir: true,
		cssCodeSplit: true,
		assetsInlineLimit: 4096,
		rolldownOptions: {
			input: {
				app: fileURLToPath(new URL("./index.html", import.meta.url)),
				docs: fileURLToPath(new URL("./docs.html", import.meta.url)),
				notFound: fileURLToPath(new URL("./404.html", import.meta.url)),
			},
			output: {
				entryFileNames: "assets/[name]-[hash].js",
				chunkFileNames: "assets/[name]-[hash].js",
				assetFileNames: "assets/[name]-[hash][extname]",
				codeSplitting: {
					groups: [
						{
							name: "preload-helper",
							test: /preload-helper/u,
						},
						{
							name: "react",
							test: /[/\\]node_modules[/\\](?:(?:react|scheduler)[/\\]|react-dom[/\\](?!.*server))/u,
						},
						{
							name: "ui-vendor",
							test: /[/\\]node_modules[/\\](?:@floating-ui|aria-hidden|tabbable|detect-node-es|class-variance-authority|clsx|tailwind-merge|lucide-react|react-remove-scroll|react-remove-scroll-bar|react-style-singleton|use-callback-ref|use-sidecar|get-nonce|tslib)[/\\]/u,
						},
						{
							name: "fumadocs",
							test: /[/\\]node_modules[/\\](?:fumadocs-core[/\\](?!dist[/\\](?:search[/\\]|advanced-|use-search-|highlights-))|fumadocs-ui[/\\](?!dist[/\\]components[/\\]dialog[/\\]search)|@base-ui|next-themes)/u,
						},
						{
							name: "pack-fantasy",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\]fantasy|fantasy-wave[12])\.js$/u,
						},
						{
							name: "pack-everyday",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\]everyday|everyday-wave[12])\.js$/u,
						},
						{
							name: "pack-space",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\]space|space-wave[12])\.js$/u,
						},
						{
							name: "pack-ai",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\])?ai\.js$/u,
						},
						{ name: "pack-cloud", test: /[/\\]src[/\\]collections[/\\](?:packs[/\\])?cloud\.js$/u },
						{
							name: "pack-devtools",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\])?devtools\.js$/u,
						},
						{
							name: "pack-frameworks",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\])?frameworks\.js$/u,
						},
						{
							name: "pack-languages",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\]languages|languages)\.js$/u,
						},
						{
							name: "pack-nature",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\]nature|nature)\.js$/u,
						},
						{
							name: "pack-ocean",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\]ocean|ocean)\.js$/u,
						},
						{
							name: "pack-cafe",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\]cafe|cafe-[ab])\.js$/u,
						},
						{
							name: "pack-arcade",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\]arcade|arcade-[ab])\.js$/u,
						},
						{
							name: "pack-studio",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\]studio|studio-[ab])\.js$/u,
						},
						{
							name: "pack-transit",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\]transit|transit-[ab])\.js$/u,
						},
						{
							name: "pack-cyber",
							test: /[/\\]src[/\\]collections[/\\](?:packs[/\\]cyber|cyber-[ab])\.js$/u,
						},
						{
							name: "pack-exp-shared",
							test: /[/\\]expansions[/\\]shared[/\\]character\.js$/u,
						},
						...EXPANSION_CHUNK_SPECS.map(([pkg, group]) => ({
							name: `pack-${pkg}-${group}`,
							test: new RegExp(`[/\\\\]expansions[/\\\\]${pkg}[/\\\\]${group}\\.js$`, "u"),
						})),
						{
							name: "nomibot",
							test: coreRuntimePattern,
						},
					],
				},
			},
		},
	},
});
