const $ = (s) => document.querySelector(s);
const footers = [...document.querySelectorAll("nomi-footer")];
const bots = [
	document.querySelector(".stage nomi-bot"),
	...footers.map((el) => el.shadowRoot.querySelector("nomi-bot")),
];
const form = document.querySelector("#customize");
const colors = document.querySelectorAll(".theme input");
const defaults = [...colors].map((input) => input.value);
function customize() {
	const text = form.querySelector("#label").value;
	const visible = form.querySelector("#show").checked && !!text.trim();
	const linked = $("#linked").checked && visible;
	$("#destination").hidden = !linked;
	const url = $("#url");
	url.disabled = !linked;
	const valid =
		URL.canParse(url.value) && ["http:", "https:"].includes(new URL(url.value).protocol);
	url.setCustomValidity(valid ? "" : "Enter a valid HTTP or HTTPS URL.");
	for (const [i, footer] of footers.entries()) {
		footer.style.color = colors[2 * i].value;
		footer.style.backgroundColor = colors[2 * i + 1].value;
		footer.style.fontFamily = form.querySelector("#font").value;
		footer.style.fontSize = form.querySelector("#size").value + "px";
		footer.toggleAttribute("seasonal", form.querySelector("#seasonal").checked);
		footer.toggleAttribute("hide-credit", !visible);
		if (text === "Created by Nomer") footer.removeAttribute("credit");
		else footer.setAttribute("credit", text);
		if (linked && valid) {
			const link = document.createElement("a");
			link.href = url.value;
			link.style.color = "inherit";
			link.title = link.href;
			link.slot = "credit";
			link.textContent = text;
			footer.replaceChildren(link);
		} else footer.replaceChildren();
	}
	bots[0].toggleAttribute("seasonal", form.querySelector("#seasonal").checked);
	for (const button of document.querySelectorAll("[data-visit]")) button.disabled = !visible;
	renderCode();
}
form.onsubmit = (event) => event.preventDefault();
form.oninput = customize;
form.onreset = () => {
	colors.forEach((color, i) => (color.value = defaults[i]));
	requestAnimationFrame(customize);
};
for (const color of colors) color.oninput = customize;

const Bot = customElements.get("nomi-bot"),
	roster = Bot.roster;
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const pause = $("#pause"),
	animation = $("#animation"),
	signature = $("#signature");
let paused = false;
function playback() {
	pause.disabled = motion.matches;
	pause.textContent = motion.matches ? "Reduced motion" : paused ? "▶ Play" : "Ⅱ Pause";
	pause.title = motion.matches
		? "Your device prefers reduced motion"
		: paused
			? "Resume animation"
			: "Pause animation";
	for (const el of [bots[0], ...footers]) el.toggleAttribute("paused", paused);
}
pause.onclick = () => {
	paused = !paused;
	playback();
};
motion.addEventListener("change", playback);
function showMood() {
	$("#mood").textContent = "Feels " + bots[0].mood.toLowerCase();
}
document.addEventListener("nomibot-mood", showMood);
$("#reset-trust").onclick = () => bots[0].resetTrust();
for (const label of "Auto Idle Walk Wave Hop Look Wink Love Dance Coffee Nap Type Signature Inspect Proud Stretch Yawn Sneeze Catch Debug".split(
	" ",
))
	animation.add(new Option(label, label.toLowerCase()));
function play(mode) {
	animation.value = mode;
	for (const bot of bots) bot.setAttribute("mode", mode);
	paused = false;
	playback();
}
animation.onchange = () => play(animation.value);
signature.onclick = () => play("signature");
for (const button of document.querySelectorAll("[data-visit]"))
	button.onclick = () => {
		play("auto");
		for (const footer of footers)
			footer.shadowRoot.querySelector("nomi-bot").greet(button.dataset.visit);
	};
const buttons = roster.map(({ id, name }, i) => {
	const button = document.createElement("button"),
		canvas = document.createElement("canvas");
	canvas.width = 32;
	canvas.height = 36;
	canvas.setAttribute("aria-hidden", "true");
	button.append(canvas, name);
	button.title = "Play with " + name;
	$("#characters").append(button);
	if (id === "twig")
		canvas.getContext("2d").drawImage(bots[0].shadowRoot.querySelector("canvas"), -16, 0);
	else Bot.preview(canvas, id, 0);
	button.onclick = () => {
		choose(i);
		if ($(".stage").getBoundingClientRect().top < 0) $(".stage").scrollIntoView({ block: "start" });
	};
	return button;
});
function choose(index) {
	const { name, id, personality, signature: move } = roster[index];
	buttons.forEach((button, i) => button.setAttribute("aria-pressed", String(i === index)));
	for (const el of [bots[0], ...footers]) el.setAttribute("character", id);
	$("#chosen").textContent = name;
	$("#number").textContent = String(index + 1).padStart(2, "0") + " / " + roster.length;
	$("#personality").textContent = personality;
	signature.textContent = move;
	signature.title = "Play " + name + "’s signature move";
	showMood();
	renderCode();
	play("auto");
	if (location.protocol !== "file:" && (id !== "twig" || location.search))
		history.replaceState(null, "", "?character=" + id);
}
customize();
const initial = new URLSearchParams(location.search).get("character");
choose(
	Math.max(
		0,
		roster.findIndex((c) => c.id === initial),
	),
);
$("#edit").onclick = () => {
	$("#styles").hidden = !$("#styles").hidden;
	$("#edit").setAttribute("aria-expanded", String(!$("#styles").hidden));
};
const install = $("#install");
let timer;
install.onclick = async () => {
	const code = install.querySelector("code");
	try {
		await navigator.clipboard.writeText("npm install nomibot");
		install.classList.add("copied");
		code.textContent = "Copied!";
		clearTimeout(timer);
		timer = setTimeout(() => {
			code.textContent = "npm install nomibot";
			install.classList.remove("copied");
		}, 1500);
	} catch {
		window.prompt("Copy the install command", code.textContent);
	}
};

function renderCode() {
	const footer = footers[$("#palette").selectedIndex];
	const html = $("#language").value === "html";
	const output = $("#snippet");
	const link = footer.querySelector("a");
	const copy = $("#copy-code");
	copy.textContent = "Copy code";
	copy.disabled = false;
	$("#code-help").textContent = html
		? "Paste into your HTML. Include the browser script once per page."
		: "Run npm install nomibot, then save this component as Footer.jsx.";
	if ($("#linked").checked && !footer.hasAttribute("hide-credit") && !link) {
		output.textContent = "Enter a valid http:// or https:// credit link under Customize.";
		copy.disabled = true;
		return;
	}
	if (html) {
		// Serialize the public markup only. Playback settings belong to the playground.
		const clone = footer.cloneNode(true);
		clone.removeAttribute("paused");
		if (link || clone.hasAttribute("hide-credit")) clone.removeAttribute("credit");
		output.textContent =
			'<script defer src="https://cdn.jsdelivr.net/npm/nomibot@0.3.0/nomibot.js"></script>\n' +
			clone.outerHTML
				.replace(' style="', '\n  style="')
				.replace("><a ", ">\n  <a ")
				.replace("</a></nomi-footer>", "</a>\n</nomi-footer>");
		return;
	}
	const quote = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
	const props = ["character=" + quote(footer.getAttribute("character"))];
	if (footer.hasAttribute("hide-credit")) props.push("showCredit={false}");
	else if (link)
		props.push(
			"credit={<a href={" +
				quote(link.href) +
				'} style={{ color: "inherit" }}>{' +
				quote(link.textContent) +
				"}</a>}",
		);
	else if (footer.hasAttribute("credit"))
		props.push("credit={" + quote(footer.getAttribute("credit")) + "}");
	if (footer.hasAttribute("seasonal")) props.push("seasonal");
	const i = 2 * $("#palette").selectedIndex;
	props.push(
		"style={{",
		"  color: " + quote(colors[i].value) + ",",
		"  backgroundColor: " + quote(colors[i + 1].value) + ",",
		"  fontFamily: " + quote(footer.style.fontFamily) + ",",
		"  fontSize: " + quote(footer.style.fontSize) + ",",
		"}}",
	);
	output.textContent = [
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
$("#palette").onchange = renderCode;
$("#language").onchange = renderCode;
let copyTimer;
$("#copy-code").onclick = async () => {
	const code = $("#snippet"),
		button = $("#copy-code"),
		text = code.textContent;
	try {
		await navigator.clipboard.writeText(text);
		if (text !== code.textContent) return;
		button.textContent = "Copied!";
		clearTimeout(copyTimer);
		copyTimer = setTimeout(() => (button.textContent = "Copy code"), 1800);
	} catch {
		code.focus();
		window.getSelection().selectAllChildren(code);
		$("#code-help").textContent = "Clipboard unavailable. Copy the selected code manually.";
	}
};
