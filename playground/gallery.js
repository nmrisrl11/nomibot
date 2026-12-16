const Bot = customElements.get("nomi-bot");
const visitors = Bot.roster.slice(1);
const grid = document.querySelector("#gallery");
const only = document.querySelector("#only");
const footer = document.querySelector("#footer");
const storageKey = "nomibot.gallery.stars";
const stars = new Set();
try {
	const saved = JSON.parse(localStorage.getItem(storageKey));
	for (const { name } of visitors)
		if (Array.isArray(saved) && saved.includes(name)) stars.add(name);
} catch {
	/* File previews may not allow storage. */
}
const cards = visitors.map((visitor) => {
	const { name, trait, accent, id } = visitor;
	const card = document.querySelector("template").content.firstElementChild.cloneNode(true);
	const link = document.createElement("a");
	link.href = "index.html?character=" + id;
	link.title = "Play with " + name;
	link.textContent = name;
	card.querySelector("h2").append(link);
	card.querySelector(".trait").textContent = trait;
	card.querySelector(".dot").style.background = accent;
	const star = card.querySelector(".star");
	star.setAttribute("aria-label", "Star " + name);
	star.onclick = () => {
		if (stars.has(name)) stars.delete(name);
		else stars.add(name);
		try {
			localStorage.setItem(storageKey, JSON.stringify([...stars]));
		} catch {
			/* Keep session picks. */
		}
		refresh();
		if (card.hidden) only.focus();
	};
	const light = card.querySelector(".sample");
	const dark = light.cloneNode(true);
	dark.classList.add("dark");
	light.after(dark);
	for (const sample of [light, dark]) {
		const img = sample.querySelector("img");
		img.src = "originals/" + name.toLowerCase() + ".webp";
		img.alt = name + " original visitor portrait";
		sample
			.querySelector("canvas")
			.setAttribute("aria-label", name + " pixel study on " + (sample === dark ? "dark" : "light"));
	}
	grid.append(card);
	return { card, visitor, star };
});
function refresh() {
	const frame = Number(document.querySelector('input[name="pose"]:checked').value);
	grid.classList.toggle("with-credit", footer.checked);
	document.querySelector("#total").textContent = stars.size;
	document.querySelector("#empty").hidden = !only.checked || stars.size > 0;
	for (const { card, visitor, star } of cards) {
		const picked = stars.has(visitor.name);
		card.hidden = only.checked && !picked;
		star.setAttribute("aria-pressed", String(picked));
		if (card.hidden) continue;
		for (const img of card.querySelectorAll("img"))
			img.style.transform =
				"translate(" + -36 * (frame % 2) + "px," + -36 * Math.floor(frame / 2) + "px)";
		for (const canvas of card.querySelectorAll("canvas")) Bot.preview(canvas, visitor.id, frame);
	}
}
document.querySelector(".toolbar").onchange = refresh;
document.querySelector("#empty button").onclick = () => {
	only.checked = false;
	refresh();
	only.focus();
};
refresh();
