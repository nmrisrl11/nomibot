import { version } from "../../../package.json";
import { SITE_CONFIG } from "@/config/site";
import { collectionFor } from "@/lib/collections";
import type {
	CodeLanguage,
	CustomizationState,
	FooterPreset,
	FooterSurface,
	SyntaxToken,
} from "@/types/playground";

export const INSTALL_COMMAND = `npm install nomibot@${version}`;
const cdn = "https://cdn.jsdelivr.net/npm";
const coreScript = `${cdn}/nomibot@${version}/nomibot.js`;
const packScript = (pack: string) => `${cdn}/nomibot@${version}/packs/${pack}.js`;

export const FOOTER_FONTS = [
	{ value: "system-ui", label: "System" },
	{ value: "Georgia, serif", label: "Serif" },
	{ value: "monospace", label: "Mono" },
] as const;

export const FOOTER_SIZES = ["12", "14", "16", "20", "24"] as const;

export const FOOTER_PRESETS: readonly FooterPreset[] = [
	{
		id: "twig-meadow",
		name: "Twig Meadow",
		light: { color: "#242338", backgroundColor: "#ffffff" },
		dark: { color: "#fff3d9", backgroundColor: "#202034" },
	},
	{
		id: "warm-parchment",
		name: "Warm Paper",
		light: { color: "#202034", backgroundColor: "#fbf9f4" },
		dark: { color: "#f7f3e8", backgroundColor: "#181a28" },
	},
	{
		id: "mint-terminal",
		name: "Mint Terminal",
		light: { color: "#0f4c45", backgroundColor: "#eefaf7" },
		dark: { color: "#68f6e2", backgroundColor: "#131722" },
	},
	{
		id: "terracotta-ink",
		name: "Terracotta",
		light: { color: "#7a2c14", backgroundColor: "#fff4ec" },
		dark: { color: "#ffab76", backgroundColor: "#211923" },
	},
];

export const defaults: CustomizationState = {
	label: "Created by Nomer",
	show: true,
	linked: false,
	url: SITE_CONFIG.links.repository,
	seasonal: false,
	font: "system-ui",
	size: "14",
	light: { color: "#242338", backgroundColor: "#ffffff" },
	dark: { color: "#fff3d9", backgroundColor: "#202034" },
};

function isValidHttpUrl(value: string): boolean {
	if (!URL.canParse(value)) return false;
	const { protocol } = new URL(value);
	return protocol === "https:" || protocol === "http:";
}

export interface ResolvedFooter {
	visible: boolean;
	invalid: boolean;
	seasonal: boolean;
	link: string | undefined;
	credit: string | undefined;
	style: {
		color: string;
		backgroundColor: string;
		fontFamily: string;
		fontSize: string;
	};
}

export function resolveFooter(
	settings: CustomizationState,
	surface: FooterSurface,
): ResolvedFooter {
	const { label, show, linked, url, font, size, seasonal } = settings;
	const visible = show && label.trim().length > 0;
	const invalid = visible && linked && !isValidHttpUrl(url);

	return {
		visible,
		invalid,
		seasonal,
		link: visible && linked && !invalid ? new URL(url).href : undefined,
		credit: visible && label !== defaults.label ? label : undefined,
		style: {
			...settings[surface],
			fontFamily: font,
			fontSize: `${size}px`,
		},
	};
}

const quote = (text: string) => JSON.stringify(text).replaceAll("<", "\\u003c");

function generate(
	id: string,
	settings: CustomizationState,
	surface: FooterSurface,
	html: boolean,
): string {
	const { visible, invalid, seasonal, link, credit, style } = resolveFooter(settings, surface);
	if (invalid) return "";

	const collection = collectionFor(id);
	const pack = collection === "Core" ? null : collection.toLowerCase();

	if (html) {
		const footer = document.createElement("nomi-footer");
		footer.setAttribute("character", id);
		footer.toggleAttribute("seasonal", seasonal);
		footer.toggleAttribute("hide-credit", !visible);
		Object.assign(footer.style, style);

		if (link) {
			const anchor = document.createElement("a");
			anchor.slot = "credit";
			anchor.href = link;
			anchor.style.color = "inherit";
			anchor.textContent = settings.label;
			footer.append(anchor);
		} else if (credit) {
			footer.setAttribute("credit", credit);
		}

		const markup = footer.outerHTML
			.replace(' style="', '\n  style="')
			.replace("><a ", ">\n  <a ")
			.replace("</a></nomi-footer>", "</a>\n</nomi-footer>");
		const scripts = [`<script defer src="${coreScript}"></script>`];
		if (pack) {
			scripts.push(`<script defer src="${packScript(pack)}"></script>`);
		}
		return `${scripts.join("\n")}\n${markup}`;
	}

	const props = [`character=${quote(id)}`];
	if (!visible) {
		props.push("showCredit={false}");
	} else if (link) {
		props.push(
			`credit={<a href={${quote(link)}} style={{ color: "inherit" }}>{${quote(settings.label)}}</a>}`,
		);
	} else if (credit) {
		props.push(`credit={${quote(credit)}}`);
	}
	if (seasonal) {
		props.push("seasonal");
	}
	props.push(
		"style={{",
		...Object.entries(style).map(([key, value]) => `  ${key}: ${quote(value)},`),
		"}}",
	);

	const imports = ['import NomiBot from "nomibot";'];
	if (pack) {
		imports.push(`import "nomibot/${pack}";`);
	}

	return [
		...imports,
		"",
		"export default function Footer() {",
		"  return (",
		"    <NomiBot",
		...props.map((prop) => `      ${prop}`),
		"    />",
		"  );",
		"}",
	].join("\n");
}

export function generateSnippet(
	id: string,
	settings: CustomizationState,
	surface: FooterSurface,
	language: CodeLanguage,
): string {
	return generate(id, settings, surface, language === "html");
}

const REACT_TOKEN_PATTERN =
	/("(?:\\.|[^"\\])*"|\b(?:import|export|default|function|from|return|false)\b|\b(?:NomiBot|Footer)\b|\b(?:character|showCredit|credit|seasonal|style|href|color|backgroundColor|fontFamily|fontSize)(?==|:))/g;

const HTML_TOKEN_PATTERN =
	/("(?:\\.|[^"\\])*"|<\/?(?:script|nomi-footer|a)\b|\b(?:defer|seasonal|hide-credit)(?=\s|>)|\b(?:src|character|credit|style|slot|href)(?==))/g;

const KEYWORD_SET = new Set(["import", "export", "default", "function", "from", "return", "false"]);

const TAG_SET = new Set(["NomiBot", "Footer"]);

export function tokenizeSnippet(code: string, language: CodeLanguage): SyntaxToken[] {
	const pattern = language === "html" ? HTML_TOKEN_PATTERN : REACT_TOKEN_PATTERN;
	const parts = code.split(pattern);
	const tokens: SyntaxToken[] = [];

	for (let i = 0; i < parts.length; i++) {
		const value = parts[i];
		if (!value) continue;

		if (i % 2 === 0) {
			tokens.push({ type: "plain", value });
			continue;
		}

		if (value.startsWith('"')) {
			tokens.push({ type: "string", value });
		} else if (language === "html" && value.startsWith("<")) {
			tokens.push({ type: "tag", value });
		} else if (TAG_SET.has(value)) {
			tokens.push({ type: "tag", value });
		} else if (KEYWORD_SET.has(value)) {
			tokens.push({ type: "keyword", value });
		} else {
			tokens.push({ type: "prop", value });
		}
	}

	return tokens;
}
