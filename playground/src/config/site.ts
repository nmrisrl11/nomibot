export interface SiteMetaTag {
	readonly name?: string;
	readonly property?: string;
	readonly content: string;
}

export const SITE_CONFIG = {
	name: "NomiBot",
	packageName: "nomibot",
	slogan: "Tiny pixel companions that live on your footer.",
	title: "NomiBot — Tiny pixel companions that live on your footer",
	description:
		"Meet Twig and 16 interactive pixel-art robot companions for your website footer. Play in the meadow, customize styles, and copy zero-dependency React or HTML code.",
	socialDescription:
		"17 interactive pixel-art footer companions for React and plain HTML. Zero dependencies, under 25 kB, and 100% local in your browser.",
	keywords: [
		"NomiBot",
		"pixel-art footer companion",
		"interactive footer mascot",
		"React footer component",
		"web component",
		"custom element",
		"zero-dependency npm package",
		"Twig mascot",
		"canvas pixel art",
		"website footer widget",
	] as readonly string[],
	canonicalUrl: "https://nmrisrl11.github.io/nomibot/",
	basePath: "/nomibot/",
	language: "en",
	locale: "en_US",
	author: {
		name: "Nomer Israel",
		shortName: "Nomer",
		url: "https://nmrisrl.dev",
		githubUrl: "https://github.com/nmrisrl11",
	},
	links: {
		home: "https://nmrisrl11.github.io/nomibot/",
		repository: "https://github.com/nmrisrl11/nomibot",
		docs: "https://github.com/nmrisrl11/nomibot/blob/main/docs/npm.md",
		charactersDoc: "https://github.com/nmrisrl11/nomibot/blob/main/docs/characters.md",
		changelog: "https://github.com/nmrisrl11/nomibot/blob/main/CHANGELOG.md",
		issues: "https://github.com/nmrisrl11/nomibot/issues",
		npm: "https://www.npmjs.com/package/nomibot",
		support: "https://buymeacoffee.com/nmrisrl11",
		authorSite: "https://nmrisrl.dev",
		authorGithub: "https://github.com/nmrisrl11",
	},
	storageKeys: {
		theme: "nomibot.theme",
	},
	themeColors: {
		light: "#fbf9f4",
		dark: "#11121c",
		accent: "#ff7335",
		primaryLight: "#c34315",
		primaryDark: "#ff7d45",
		indigo: "#202034",
		mint: "#68f6e2",
	},
	stats: {
		characterCount: 17,
		bundleBudget: "<25 kB",
		badge: "Zero deps · <25 kB",
		privacyNote: "100% local in your browser · No accounts, no tracking.",
	},
	assets: {
		faviconSvg: "bot.svg",
		faviconIco: "favicon.ico",
		favicon16: "icons/favicon-16x16.png",
		favicon32: "icons/favicon-32x32.png",
		appleTouchIcon: "apple-touch-icon.png",
		icon192: "icons/icon-192.png",
		icon512: "icons/icon-512.png",
		iconMaskable192: "icons/icon-maskable-192.png",
		iconMaskable512: "icons/icon-maskable-512.png",
		manifest: "manifest.webmanifest",
		ogImage: "og-image.jpg",
		ogImageWidth: 1200,
		ogImageHeight: 630,
		ogImageType: "image/jpeg",
		ogImageAlt:
			"NomiBot — Tiny pixel companions that live on your footer. Warm parchment card featuring waving pixel-art Twig beside a footer preview, React & HTML support, zero dependencies, and under 25 kB.",
	},
} as const;

export function siteUrl(path = ""): string {
	return new URL(path.replace(/^\/+/, ""), SITE_CONFIG.canonicalUrl).href;
}

export const SITE_OG_IMAGE_URL = siteUrl(SITE_CONFIG.assets.ogImage);

export const SITE_META_TAGS: readonly SiteMetaTag[] = [
	{ name: "description", content: SITE_CONFIG.description },
	{ name: "keywords", content: SITE_CONFIG.keywords.join(", ") },
	{ name: "application-name", content: SITE_CONFIG.name },
	{ name: "author", content: SITE_CONFIG.author.name },
	{ name: "robots", content: "index, follow, max-image-preview:large" },
	{ property: "og:type", content: "website" },
	{ property: "og:locale", content: SITE_CONFIG.locale },
	{ property: "og:site_name", content: SITE_CONFIG.name },
	{ property: "og:url", content: SITE_CONFIG.canonicalUrl },
	{ property: "og:title", content: SITE_CONFIG.title },
	{ property: "og:description", content: SITE_CONFIG.socialDescription },
	{ property: "og:image", content: SITE_OG_IMAGE_URL },
	{ property: "og:image:type", content: SITE_CONFIG.assets.ogImageType },
	{ property: "og:image:width", content: String(SITE_CONFIG.assets.ogImageWidth) },
	{ property: "og:image:height", content: String(SITE_CONFIG.assets.ogImageHeight) },
	{ property: "og:image:alt", content: SITE_CONFIG.assets.ogImageAlt },
	{ name: "twitter:card", content: "summary_large_image" },
	{ name: "twitter:title", content: SITE_CONFIG.title },
	{ name: "twitter:description", content: SITE_CONFIG.socialDescription },
	{ name: "twitter:image", content: SITE_OG_IMAGE_URL },
	{ name: "twitter:image:alt", content: SITE_CONFIG.assets.ogImageAlt },
];

export const SITE_STRUCTURED_DATA = {
	"@context": "https://schema.org",
	"@graph": [
		{
			"@type": "WebSite",
			"@id": `${SITE_CONFIG.canonicalUrl}#website`,
			name: SITE_CONFIG.name,
			alternateName: "NomiBot Playground",
			url: SITE_CONFIG.canonicalUrl,
			description: SITE_CONFIG.description,
			inLanguage: SITE_CONFIG.language,
			about: { "@id": `${SITE_CONFIG.canonicalUrl}#app` },
			author: {
				"@type": "Person",
				name: SITE_CONFIG.author.name,
				url: SITE_CONFIG.author.url,
				sameAs: [SITE_CONFIG.author.githubUrl],
			},
		},
		{
			"@type": "WebApplication",
			"@id": `${SITE_CONFIG.canonicalUrl}#app`,
			name: SITE_CONFIG.name,
			url: SITE_CONFIG.canonicalUrl,
			description: SITE_CONFIG.description,
			applicationCategory: "DeveloperApplication",
			operatingSystem: "Any",
			browserRequirements: "Requires JavaScript and HTML5 Canvas 2D support.",
			inLanguage: SITE_CONFIG.language,
			isAccessibleForFree: true,
			image: SITE_OG_IMAGE_URL,
			offers: {
				"@type": "Offer",
				price: 0,
				priceCurrency: "USD",
			},
			author: {
				"@type": "Person",
				name: SITE_CONFIG.author.name,
				url: SITE_CONFIG.author.url,
			},
			featureList: [
				"17 interactive pixel-art robot companions led by Twig",
				"Zero runtime dependencies and packed npm tarball under 25 kB",
				"Works with React (<NomiBot />) and plain HTML (<nomi-footer>)",
				"Interactive head-rubbing, gentle drag-and-toss physics, and letter visits",
				"Per-site trust memory saved strictly locally in localStorage",
				"Light and dark footer studio with live customization and code export",
			],
		},
		{
			"@type": "SoftwareSourceCode",
			"@id": `${SITE_CONFIG.canonicalUrl}#library`,
			name: SITE_CONFIG.packageName,
			description: SITE_CONFIG.socialDescription,
			url: SITE_CONFIG.links.npm,
			codeRepository: SITE_CONFIG.links.repository,
			programmingLanguage: ["JavaScript", "TypeScript"],
			runtimePlatform: "Web Browser, React, Web Components",
			author: {
				"@type": "Person",
				name: SITE_CONFIG.author.name,
				url: SITE_CONFIG.author.url,
			},
		},
	],
} as const;

export function getStructuredData() {
	return SITE_STRUCTURED_DATA;
}

export function serializeStructuredData(data: unknown = SITE_STRUCTURED_DATA): string {
	return JSON.stringify(data).replaceAll("<", "\\u003c");
}

export const SITE_MANIFEST = {
	id: "./",
	name: SITE_CONFIG.name,
	short_name: SITE_CONFIG.name,
	description: SITE_CONFIG.socialDescription,
	lang: SITE_CONFIG.language,
	dir: "ltr",
	start_url: "./",
	scope: "./",
	display: "standalone",
	orientation: "any",
	categories: ["developer tools", "design", "entertainment"],
	background_color: SITE_CONFIG.themeColors.light,
	theme_color: SITE_CONFIG.themeColors.dark,
	icons: [
		{
			src: SITE_CONFIG.assets.icon192,
			sizes: "192x192",
			type: "image/png",
			purpose: "any",
		},
		{
			src: SITE_CONFIG.assets.icon512,
			sizes: "512x512",
			type: "image/png",
			purpose: "any",
		},
		{
			src: SITE_CONFIG.assets.iconMaskable192,
			sizes: "192x192",
			type: "image/png",
			purpose: "maskable",
		},
		{
			src: SITE_CONFIG.assets.iconMaskable512,
			sizes: "512x512",
			type: "image/png",
			purpose: "maskable",
		},
	],
} as const;
