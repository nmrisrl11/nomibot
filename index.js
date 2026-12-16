"use client";
import { createElement } from "react";
import "./nomibot.js";

export function NomiBot({
	character = "twig",
	className,
	credit,
	creditClassName,
	creditStyle,
	seasonal = false,
	paused = false,
	showCredit = true,
	...props
} = {}) {
	const visible =
		showCredit &&
		credit !== null &&
		credit !== false &&
		credit !== true &&
		!(typeof credit === "string" && !credit.trim());
	const text = credit === undefined || typeof credit === "string" || typeof credit === "number";
	const label =
		credit === undefined
			? ["Created by ", createElement("strong", { key: "name" }, "Nomer")]
			: credit;
	// Keep rich content in the light DOM so links, utilities and React handlers work normally.
	const content = visible
		? createElement(
				text ? "button" : "span",
				{
					slot: "credit",
					className: creditClassName,
					style: creditStyle,
					...(text ? { type: "button" } : {}),
				},
				label,
			)
		: null;
	return createElement(
		"nomi-footer",
		{
			...props,
			class: className,
			character,
			seasonal: seasonal ? "" : undefined,
			paused: paused ? "" : undefined,
			"hide-credit": visible ? undefined : "",
		},
		content,
	);
}
export default NomiBot;
