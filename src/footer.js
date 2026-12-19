export function defineFooter() {
	customElements.define(
		"nomi-footer",
		class extends HTMLElement {
			static observedAttributes = [
				"character",
				"credit",
				"hide-credit",
				"pause-control",
				"paused",
				"seasonal",
			];
			attributeChangedCallback() {
				this.sync?.();
			}
			connectedCallback() {
				if (!this.shadowRoot) {
					const root = this.attachShadow({ mode: "open" });
					const style = document.createElement("style");
					style.textContent = `
 :host{display:block;color:inherit;font:14px/1.4 system-ui,sans-serif}
 .row{display:flex;align-items:center;justify-content:center;gap:6px;padding:48px 18px 6px;position:relative;direction:ltr}
 #maker{min-width:0;overflow-wrap:anywhere;text-align:center}
 #maker:not([hidden]){display:flex}
 button,::slotted(button){background:none;border:0;padding:0;color:inherit;font:inherit;cursor:pointer;min-height:28px}
 button:focus-visible,::slotted(button:focus-visible){outline:2px solid currentColor;outline-offset:2px}
 ::slotted(*){min-width:0;overflow-wrap:anywhere}
 #pause{position:absolute;top:2px;right:2px;width:28px;height:28px}
 #pause:not([hidden]){display:grid;place-items:center}
 #pause svg{width:12px;height:12px;fill:currentColor}
 nomi-bot{flex:0 0 min(128px,46%)}
 :host([hide-credit]) .row{padding-top:26px}
 `;
					const row = document.createElement("div");
					row.className = "row";
					const maker = document.createElement("div");
					maker.id = "maker";
					const slot = document.createElement("slot");
					slot.name = "credit";
					const fallback = document.createElement("button");
					fallback.type = "button";
					fallback.setAttribute("part", "credit");
					slot.append(fallback);
					maker.append(slot);
					const bot = document.createElement("nomi-bot");
					bot.setAttribute("part", "bot");
					const pause = document.createElement("button");
					pause.id = "pause";
					pause.type = "button";
					pause.setAttribute("part", "pause");
					const ns = "http://www.w3.org/2000/svg";
					const svg = document.createElementNS(ns, "svg");
					svg.setAttribute("viewBox", "0 0 12 12");
					svg.setAttribute("aria-hidden", "true");
					const icon = document.createElementNS(ns, "path");
					svg.append(icon);
					pause.append(svg);
					let localPause = false;
					const motion = matchMedia("(prefers-reduced-motion: reduce)");
					const playback = () => {
						const forced = this.hasAttribute("paused");
						const showPause = this.hasAttribute("pause-control");
						if (!showPause) localPause = false;
						bot.toggleAttribute("paused", forced || localPause);
						pause.hidden = !showPause || motion.matches || forced;
						icon.setAttribute("d", localPause ? "M3 2l7 4-7 4Z" : "M2.5 2H5v8H2.5ZM7 2h2.5v8H7Z");
						pause.title = (localPause ? "Play " : "Pause ") + bot.character.name;
						pause.setAttribute("aria-label", pause.title);
					};
					pause.onclick = () => {
						localPause = !localPause;
						playback();
					};
					this.sync = () => {
						const label = this.getAttribute("credit");
						const hidden =
							this.hasAttribute("hide-credit") ||
							(label !== null && !label.trim() && !slot.assignedElements().length);
						maker.hidden = hidden;
						if (label === null) {
							const name = document.createElement("strong");
							name.textContent = "Nomer";
							fallback.replaceChildren("Created by ", name);
						} else fallback.textContent = label;
						bot.setAttribute("character", this.getAttribute("character") || "twig");
						if (hidden) bot.removeAttribute("credit");
						else bot.setAttribute("credit", "maker");
						bot.toggleAttribute("seasonal", this.hasAttribute("seasonal"));
						playback();
					};
					slot.onslotchange = this.sync;
					this.subscribe = () => {
						this.cleanup?.();
						const onRegister = (event) => {
							const requested = this.getAttribute("character")?.toLowerCase();
							if (requested && event.detail?.has(requested)) playback();
						};
						motion.addEventListener("change", playback);
						document.addEventListener("nomibot-register", onRegister);
						this.cleanup = () => {
							motion.removeEventListener("change", playback);
							document.removeEventListener("nomibot-register", onRegister);
						};
					};
					row.append(maker, bot, pause);
					// Configure the bot before connecting it to the shadow tree.
					this.sync();
					root.append(style, row);
				} else {
					this.sync();
				}
				this.subscribe();
			}
			disconnectedCallback() {
				this.cleanup?.();
				this.cleanup = undefined;
			}
		},
	);
}
