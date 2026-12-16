const bots = document.querySelectorAll("nomi-bot");
const modes = document.querySelectorAll("[aria-pressed]");
const pause = document.querySelector("#pause");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let paused = false;
const mood = document.querySelector("#mood");
if (mood) {
	const showMood = () => {
		mood.textContent = "Twig feels " + bots[0].mood.toLowerCase();
	};
	customElements.whenDefined("nomi-bot").then(showMood);
	document.addEventListener("nomibot-mood", showMood);
	document.querySelector("#reset-trust").onclick = () => bots[0].resetTrust();
}

function updatePlayback() {
	pause.disabled = motion.matches;
	pause.textContent = motion.matches ? "Still" : paused ? "Play" : "Pause";
	for (const bot of bots) bot.toggleAttribute("paused", paused);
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
