import { repo } from "./bot";
import { version } from "../../../package.json";
export const defaults = {
	label: "Created by Nomer",
	show: true,
	linked: false,
	url: repo,
	seasonal: false,
	font: "system-ui",
	size: "14",
	light: { color: "#242338", backgroundColor: "#ffffff" },
	dark: { color: "#fff3d9", backgroundColor: "#202034" },
};
export type Settings = typeof defaults;
export type Theme = "light" | "dark";
export function resolveFooter(settings: Settings, theme: Theme) {
	const { label, show, linked, url, font, size, seasonal } = settings;
	const visible = show && !!label.trim();
	const invalid =
		visible &&
		linked &&
		!(URL.canParse(url) && ["https:", "http:"].includes(new URL(url).protocol));
	return {
		visible,
		invalid,
		seasonal,
		link: visible && linked && !invalid ? new URL(url).href : undefined,
		credit: visible && label !== defaults.label ? label : undefined,
		style: { ...settings[theme], fontFamily: font, fontSize: size + "px" },
	};
}
const quote = (text: string) => JSON.stringify(text).replaceAll("<", "\\u003c");
export function generate(id: string, settings: Settings, theme: Theme, html: boolean) {
	const { visible, invalid, seasonal, link, credit, style } = resolveFooter(settings, theme);
	if (invalid) return "";
	if (html) {
		const footer = document.createElement("nomi-footer");
		footer.setAttribute("character", id);
		footer.toggleAttribute("seasonal", seasonal);
		footer.toggleAttribute("hide-credit", !visible);
		Object.assign(footer.style, style);
		if (link) {
			const a = document.createElement("a");
			a.slot = "credit";
			a.href = link;
			a.style.color = "inherit";
			a.textContent = settings.label;
			footer.append(a);
		} else if (credit) footer.setAttribute("credit", credit);
		return (
			'<script defer src="https://cdn.jsdelivr.net/npm/nomibot@' +
			version +
			'/nomibot.js"></script>\n' +
			footer.outerHTML
				.replace(' style="', '\n  style="')
				.replace("><a ", ">\n  <a ")
				.replace("</a></nomi-footer>", "</a>\n</nomi-footer>")
		);
	}
	const props = ["character=" + quote(id)];
	if (!visible) props.push("showCredit={false}");
	else if (link)
		props.push(
			"credit={<a href={" +
				quote(link) +
				'} style={{ color: "inherit" }}>{' +
				quote(settings.label) +
				"}</a>}",
		);
	else if (credit) props.push("credit={" + quote(credit) + "}");
	if (seasonal) props.push("seasonal");
	props.push(
		"style={{",
		...Object.entries(style).map(([key, value]) => "  " + key + ": " + quote(value) + ","),
		"}}",
	);
	return [
		'import NomiBot from "nomibot";',
		"",
		"export default function Footer() {",
		"  return (",
		"    <NomiBot",
		...props.map((p) => "      " + p),
		"    />",
		"  );",
		"}",
	].join("\n");
}
