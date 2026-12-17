import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";

const coreSrcPattern = new RegExp(
	`^${fileURLToPath(new URL("../src/", import.meta.url))
		.replaceAll("\\", "/")
		.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
		.replaceAll("/", "[/\\\\]")}`,
);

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

export default defineConfig({
	base: "/",
	// Query params (?character=<id>) and #anchors only request the root document; unknown paths return HTTP 404.
	appType: "mpa",
	plugins: [react(), tailwindcss(), characterLabDevRoute()],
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
							name: "radix",
							test: /[/\\]node_modules[/\\](?:radix-ui|@radix-ui|@floating-ui)[/\\]/u,
						},
						{
							name: "icons",
							test: /[/\\]node_modules[/\\]lucide-react[/\\]/u,
						},
						{
							name: "nomibot",
							test: coreSrcPattern,
						},
					],
				},
			},
		},
	},
});
