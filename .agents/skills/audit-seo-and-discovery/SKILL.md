---
name: audit-seo-and-discovery
description: "Check public search eligibility, crawler directives, canonical URLs, structured data and link previews. Use for discoverability or social metadata issues while preserving private and preview exclusions."
---

# Audit SEO and discovery

Audit first. Apply fixes only when requested. Avoid submissions, account changes or indexing requests. A private app may need only a containment check. Technical eligibility never establishes ranking or confirmed indexing.

## 1. Map intended visibility

Identify production origins, deployment variants, route generation, localization, redirects, public content and intentionally restricted areas. Build a representative route matrix spanning templates, parameterized URLs, alternate languages, errors, pagination and duplicates as relevant. Record intended visibility before judging exclusions. An internal app may need only a containment check.

Discover the authoritative source of page titles, descriptions, social images and identity data. Determine what is generated at build time, served per request or added by the client. Keep private URLs, query secrets and personal data out of examples and reports.

## 2. Trace a URL from link to response

Check internal navigation, status codes, redirect chains, preferred host and protocol, trailing slash policy and canonical destination. Compare sitemap entries, crawler directives, HTTP headers, page metadata and language alternates for conflicts. Distinguish crawl controls from indexing directives and access restrictions. Avoid exposing private routes in public discovery files.

Compare source templates, built output, initial HTML and rendered content where available. Inspect representative public responses within scope using bounded requests. Detect soft errors and fallbacks that return a generic page for missing content. Distinguish a local prediction from live evidence. Avoid crawling unrelated domains or requesting authenticated content without authorization.

## 3. Validate presentation and meaning

Review specific, accurate titles and descriptions, visible page identity, logical headings and meaningful internal links. Check structured data against visible facts, appropriate types, stable identifiers and serialization. For provider-specific eligibility or changing requirements consult current primary guidance. Do not add misleading entities, fabricated ratings or arbitrary character-count gates.

Check social metadata, image URLs, returned media types, dimensions and crop behavior. Trace stale previews through shared defaults, cache identity and image generation. Review icons and manifests where used. Treat optional machine-readable summaries such as `llms.txt` as project choices. Never make their absence a release blocker by default.

## 4. Correct and prove

Prioritize by affected templates, user impact and confidence. Repair the responsible generator or configuration when authorized. Preserve intentional noindex rules, query semantics and locale-specific copy. Rebuild and sample affected and unaffected routes across production and preview settings. Report route, intended behavior, observed evidence, source, consequence, fix, retest and provider-only unknowns.

Example: a direct response for an article uses the homepage image, while the hydrated page shows the article’s image. Check the article route’s metadata generator and initial response before blaming provider caching. Retest a second article and the homepage. Mark the third-party cache state unknown unless observed.
