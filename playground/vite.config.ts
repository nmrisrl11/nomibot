import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
	base: "/nomibot/",
	plugins: [react(), tailwindcss()],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
	server: {
		fs: {
			allow: [".."],
		},
	},
	build: {
		target: "es2022",
		cssCodeSplit: true,
		assetsInlineLimit: 4096,
		rolldownOptions: {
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
					],
				},
			},
		},
	},
});
