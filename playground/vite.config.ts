import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const srcRoot = fileURLToPath(new URL("../src/", import.meta.url))
	.replaceAll("\\", "/")
	.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
	.replaceAll("/", "[/\\\\]");

const coreRuntimePattern = new RegExp(`^${srcRoot}[^/\\\\]+\\.js$`);
const collectionModulePattern = new RegExp(`^${srcRoot}collections[/\\\\][^/\\\\]+\\.js$`);
const PIXEL_STRING = /"([ksbwhypradcovmgtlu./]{4,})"/g;

function compressPatterns(source: string): string {
	return source.replace(PIXEL_STRING, (match, inner: string, offset: number) => {
		if (/badge\s*:\s*$/.test(source.slice(Math.max(0, offset - 20), offset))) {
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
			if (!importer) return null;
			const resolved = await this.resolve(source, importer, { ...options, skipSelf: true });
			if (resolved && coreRuntimePattern.test(resolved.id)) {
				return { id: resolved.id, moduleSideEffects: true };
			}
			return null;
		},
	};
}

function optimizePixelCollections(): Plugin {
	return {
		name: "optimize-pixel-collections",
		apply: "build",
		transform(code, id) {
			const cleanId = id.split("?", 1)[0];
			if (!collectionModulePattern.test(cleanId) || /[/\\]index\.js$/.test(cleanId)) {
				return null;
			}
			const trimmed = code
				.replace(/^\s*shell\s*:\s*"square",?\r?\n/gm, "")
				.replace(/^\s*shell\s*:\s*"round",/gm, "\t\t\tshell: 1,");
			return {
				code: compressPatterns(trimmed),
				map: null,
			};
		},
	};
}

export default defineConfig({
	base: "/",
	// Query params (?character=<id>) and #anchors only request the root document; unknown paths return HTTP 404.
	appType: "mpa",
	plugins: [
		react(),
		tailwindcss(),
		characterLabDevRoute(),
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
		cssCodeSplit: true,
		assetsInlineLimit: 4096,
		rolldownOptions: {
			input: {
				app: fileURLToPath(new URL("./index.html", import.meta.url)),
				notFound: fileURLToPath(new URL("./404.html", import.meta.url)),
			},
			output: {
				entryFileNames: "assets/[name]-[hash].js",
				chunkFileNames: "assets/[name]-[hash].js",
				assetFileNames: "assets/[name]-[hash][extname]",
				codeSplitting: {
					groups: [
						{
							name: "react",
							test: /[/\\]node_modules[/\\](?:react|react-dom|scheduler)[/\\]/u,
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
							name: "nomibot",
							test: coreRuntimePattern,
						},
					],
				},
			},
		},
	},
});
