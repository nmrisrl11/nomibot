import { defineBot } from "./bot.js";
import { defineFooter } from "./footer.js";
if (typeof window !== "undefined" && window.customElements && !customElements.get("nomi-bot")) {
	defineBot();
	defineFooter();
}
