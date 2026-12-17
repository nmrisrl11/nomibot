import { defineBot } from "./bot.js";
import { connectRegistry } from "./characters.js";
import { defineFooter } from "./footer.js";

if (typeof window !== "undefined" && window.customElements && !customElements.get("nomi-bot")) {
	connectRegistry();
	defineBot();
	defineFooter();
}
