"use client";
import { createElement } from "react";
import "./nomibot.js";

const REGISTRY_KEY = Symbol.for("nomibot.registry");

export function registerBots(bots) {
	const list = Array.isArray(bots) ? bots : [bots];
	const reg = globalThis[REGISTRY_KEY];
	if (typeof reg === "function") return reg(list);
	globalThis[REGISTRY_KEY] = Array.isArray(reg) ? reg.concat(list) : list.slice();
}

export const registerBot = registerBots;

export function NomiBot({
	character = "twig",
	className,
	credit,
	creditClassName,
	creditStyle,
	seasonal = false,
	paused = false,
	showCredit = true,
	showPause = false,
	...props
} = {}) {
	let id = character;
	if (character && typeof character === "object") {
		registerBots(character);
		id = character.profile.name.toLowerCase();
	}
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
			character: id,
			seasonal: seasonal ? "" : undefined,
			paused: paused ? "" : undefined,
			"pause-control": showPause ? "" : undefined,
			"hide-credit": visible ? undefined : "",
		},
		content,
	);
}
export default NomiBot;
