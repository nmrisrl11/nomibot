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
	for (const [i, footer] of footers.entries()) {
		footer.style.color = colors[2 * i].value;
		footer.style.backgroundColor = colors[2 * i + 1].value;
		footer.style.fontFamily = form.querySelector("#font").value;
		footer.style.fontSize = form.querySelector("#size").value + "px";
		footer.toggleAttribute("seasonal", form.querySelector("#seasonal").checked);
		footer.toggleAttribute("hide-credit", !visible);
		if (text === "Created by Nomer") footer.removeAttribute("credit");
		else footer.setAttribute("credit", text);
		if (form.querySelector("#linked").checked && visible) {
			const link = document.createElement("a");
			link.href = "https://github.com/nmrisrl11/nomibot";
			link.title = "Visit NomiBot on GitHub";
			link.slot = "credit";
			link.textContent = text;
			footer.replaceChildren(link);
		} else footer.replaceChildren();
	}
	bots[0].toggleAttribute("seasonal", form.querySelector("#seasonal").checked);
	for (const button of document.querySelectorAll("[data-visit]")) button.disabled = !visible;
}
form.onsubmit = (event) => event.preventDefault();
form.oninput = customize;
form.onreset = () => {
	colors.forEach((color, i) => (color.value = defaults[i]));
	requestAnimationFrame(customize);
};
for (const color of colors) color.oninput = customize;
customize();
const modes = document.querySelectorAll("[aria-pressed]");
const pause = document.querySelector("#pause");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let paused = false;
const mood = document.querySelector("#mood");
if (mood) {
	const showMood = () => {
		mood.textContent = bots[0].character.name + " feels " + bots[0].mood.toLowerCase();
	};
	customElements.whenDefined("nomi-bot").then(showMood);
	document.addEventListener("nomibot-mood", showMood);
	document.querySelector("#reset-trust").onclick = () => bots[0].resetTrust();
}

function updatePlayback() {
	pause.disabled = motion.matches;
	pause.textContent = motion.matches ? "Still" : paused ? "Play" : "Pause";
	bots[0].toggleAttribute("paused", paused);
	for (const footer of footers) footer.toggleAttribute("paused", paused);
}
for (const greet of document.querySelectorAll("[data-visit]"))
	greet.onclick = () => {
		if (paused || modes[0].getAttribute("aria-pressed") !== "true") modes[0].click();
		for (const bot of bots) bot.greet(greet.dataset.visit);
	};
pause.onclick = () => {
	paused = !paused;
	updatePlayback();
};
for (const button of modes) {
	button.onclick = () => {
		for (const option of modes) option.setAttribute("aria-pressed", String(option === button));
		for (const bot of bots) bot.setAttribute("mode", button.textContent.toLowerCase());
		paused = false;
		updatePlayback();
	};
}
motion.addEventListener("change", updatePlayback);
updatePlayback();

const select = document.querySelector("#character");
const roster = customElements.get("nomi-bot").roster;
for (const { id, name } of roster) select.add(new Option(name, id));
const special = document.querySelector("#special");
const signature = document.querySelector("#signature");
function selectCharacter() {
	const { name, id, personality, signature: move } = roster[select.selectedIndex];
	for (const el of [bots[0], ...footers]) el.setAttribute("character", id);
	special.textContent = id === "twig" ? "Scarf" : "Signature";
	document.querySelector("#chosen").textContent = name;
	document.querySelector("#personality").textContent = personality;
	signature.textContent = "▶ " + move;
	signature.title = "Preview " + name + "’s signature move";
	mood.textContent = name + " feels " + bots[0].mood.toLowerCase();
	modes[0].click();
}
signature.onclick = () => special.click();
select.onchange = selectCharacter;
const initial = new URLSearchParams(location.search).get("character");
if (roster.some((c) => c.id === initial)) select.value = initial;
selectCharacter();
