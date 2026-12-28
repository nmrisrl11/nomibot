export function docsMetadata(page: { url: string; title: string; description?: string } | null) {
	const fullTitle = (page?.title ?? "Page not found") + " — NomiBot Docs";
	const canonicalUrl = "https://try-nomibot.vercel.app" + (page?.url ?? "/docs");
	const description =
		page?.description?.trim() || "Integration guides and reference for NomiBot pixel companions.";
	const schema = {
		"@context": "https://schema.org",
		"@type": page?.url === "/docs" ? "CollectionPage" : "TechArticle",
		"@id": canonicalUrl + "#documentation",
		name: fullTitle,
		url: canonicalUrl,
		description,
		inLanguage: "en",
		isPartOf: { "@id": "https://try-nomibot.vercel.app/#website" },
		about: {
			"@type": "SoftwareSourceCode",
			"@id": "https://try-nomibot.vercel.app/#library",
			name: "nomibot",
			license: "https://opensource.org/licenses/MIT",
			url: "https://www.npmjs.com/package/nomibot",
			codeRepository: "https://github.com/nmrisrl11/nomibot",
		},
		author: { "@type": "Person", name: "Nomer Israel", url: "https://nmrisrl.dev" },
	};
	return {
		fullTitle,
		canonicalUrl,
		description,
		json: JSON.stringify(schema).replaceAll("<", "\\u003c"),
	};
}
