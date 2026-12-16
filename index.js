"use client";
import { createElement } from "react";
import "./nomibot.js";
export function NomiBot({ seasonal = false, ...props } = {}) {
	return createElement("nomi-footer", { ...props, seasonal: seasonal ? "" : undefined });
}
export default NomiBot;
