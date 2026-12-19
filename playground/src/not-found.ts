import { ensureCharacterLoaded, getCharacterById, normalizeMood, roster } from "@/lib/bot-runtime";
import { createMeadowAnimator } from "@/lib/meadow";
import {
	THEME_STORAGE_KEY,
	getCharacterIdFromSearch,
	readStorage,
	removeStorage,
	writeStorage,
} from "@/lib/storage";
import type { Character, MoodState, Robot, ThemeMode } from "@/types/playground";

const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";
const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const SIGNATURE_DURATION_MS = 2600;
const INITIAL_TOUR_DELAY_MS = 1600;

function formatMood(mood: MoodState): string {
	return mood.charAt(0).toUpperCase() + mood.slice(1);
}

function getSystemTheme(): ThemeMode {
	if (typeof window.matchMedia !== "function") return "light";
	return window.matchMedia(DARK_MEDIA_QUERY).matches ? "dark" : "light";
}

function resolveTheme(): ThemeMode {
	const stored = readStorage(THEME_STORAGE_KEY);
	if (stored === "light" || stored === "dark") return stored;
	return document.documentElement.classList.contains("dark") ? "dark" : getSystemTheme();
}

function applyThemeToDocument(theme: ThemeMode): void {
	const isDark = theme === "dark";
	document.documentElement.classList.toggle("dark", isDark);
	document.documentElement.style.colorScheme = theme;
	const themeMeta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
	if (themeMeta) {
		themeMeta.setAttribute("content", isDark ? "#11121c" : "#fbf9f4");
	}
}

function formatMissingPath(pathname: string): string {
	const cleaned = pathname.trim();
	if (!cleaned || cleaned === "/" || cleaned === "/404" || cleaned === "/404.html") {
		return "off the footer";
	}
	return cleaned;
}

function initNotFoundPage(): void {
	const canvas = document.getElementById("nf-meadow") as HTMLCanvasElement | null;
	const bot = document.getElementById("nf-bot") as Robot | null;
	const fallback = document.querySelector<HTMLElement>("[data-nf-fallback]");
	const themeToggle = document.getElementById("nf-theme-toggle") as HTMLButtonElement | null;
	const pauseButton = document.getElementById("nf-pause") as HTMLButtonElement | null;
	const swapButton = document.getElementById("nf-swap") as HTMLButtonElement | null;
	const signatureButton = document.getElementById("nf-signature") as HTMLButtonElement | null;
	const signatureLabel = document.getElementById("nf-signature-label");
	const visitButton = document.getElementById("nf-visit") as HTMLButtonElement | null;
	const counterEl = document.getElementById("nf-counter");
	const hudNameEl = document.getElementById("nf-hud-name");
	const hudMoodEl = document.getElementById("nf-hud-mood");
	const botNameEl = document.getElementById("nf-bot-name");
	const pathEl = document.getElementById("nf-path");

	if (!canvas || !bot) return;

	// Hide static SVG fallback once live <nomi-bot> is ready.
	if (fallback) {
		fallback.hidden = true;
	}

	// Safely populate requested pathname via textContent (never innerHTML).
	if (pathEl) {
		pathEl.textContent = formatMissingPath(window.location.pathname);
	}

	const darkMedia =
		typeof window.matchMedia === "function" ? window.matchMedia(DARK_MEDIA_QUERY) : null;
	const motionMedia =
		typeof window.matchMedia === "function" ? window.matchMedia(REDUCED_MOTION_QUERY) : null;

	let theme: ThemeMode = resolveTheme();
	let reducedMotion = motionMedia?.matches ?? false;
	let paused = false;
	let signatureTimer = 0;
	let introTourTimer = 0;

	const initialCharacter = getCharacterById(getCharacterIdFromSearch());
	let characterIndex = Math.max(
		0,
		roster.findIndex((entry) => entry.id === initialCharacter.id),
	);

	const animator = createMeadowAnimator(canvas, {
		night: theme === "dark",
		reducedMotion,
		paused,
	});
	animator.start();

	function clearSignatureTimer(): void {
		if (signatureTimer) {
			window.clearTimeout(signatureTimer);
			signatureTimer = 0;
		}
		signatureButton?.removeAttribute("data-active");
	}

	function syncThemeUi(nextTheme: ThemeMode): void {
		theme = nextTheme;
		const isDark = theme === "dark";
		applyThemeToDocument(theme);
		animator.setNight(isDark);
		if (themeToggle) {
			themeToggle.setAttribute("aria-label", isDark ? "Light mode" : "Dark mode");
			themeToggle.title = isDark ? "Switch to light mode" : "Switch to dark mode";
		}
	}

	function syncPlaybackUi(): void {
		const effectivePaused = paused || reducedMotion;
		if (effectivePaused) {
			bot?.setAttribute("paused", "");
		} else {
			bot?.removeAttribute("paused");
		}
		animator.setPaused(paused);
		animator.setReducedMotion(reducedMotion);

		if (pauseButton) {
			pauseButton.disabled = reducedMotion;
			pauseButton.dataset.paused = String(effectivePaused);
			const label = reducedMotion
				? "Reduced motion enabled"
				: paused
					? "Play animation"
					: "Pause animation";
			pauseButton.setAttribute("aria-label", label);
			pauseButton.title = label;
		}
	}

	function syncMoodUi(): void {
		if (!hudMoodEl || !bot) return;
		const mood = normalizeMood(bot.mood);
		hudMoodEl.textContent = formatMood(mood);
	}

	function applyCharacter(character: Character, index: number): void {
		clearSignatureTimer();
		if (introTourTimer) {
			window.clearTimeout(introTourTimer);
			introTourTimer = 0;
		}

		void ensureCharacterLoaded(character.id);
		bot?.setAttribute("character", character.id);
		bot?.setAttribute("mode", "auto");

		const paddedIndex = String(index + 1).padStart(2, "0");
		const paddedTotal = String(roster.length).padStart(2, "0");
		if (counterEl) counterEl.textContent = `${paddedIndex} / ${paddedTotal}`;
		if (hudNameEl) hudNameEl.textContent = character.name;
		if (botNameEl) botNameEl.textContent = character.name;
		if (signatureLabel) signatureLabel.textContent = character.signature;

		syncMoodUi();
	}

	function toggleTheme(): void {
		const next: ThemeMode = theme === "dark" ? "light" : "dark";
		syncThemeUi(next);
		if (next === getSystemTheme()) {
			removeStorage(THEME_STORAGE_KEY);
		} else {
			writeStorage(THEME_STORAGE_KEY, next);
		}
	}

	function handleSwapCompanion(): void {
		characterIndex = (characterIndex + 1) % roster.length;
		const next = roster[characterIndex];
		if (!next) return;
		applyCharacter(next, characterIndex);
	}

	function handleSignature(): void {
		if (paused) {
			paused = false;
			syncPlaybackUi();
		}
		clearSignatureTimer();
		bot?.setAttribute("mode", "signature");
		signatureButton?.setAttribute("data-active", "true");
		signatureTimer = window.setTimeout(() => {
			signatureTimer = 0;
			bot?.setAttribute("mode", "auto");
			signatureButton?.removeAttribute("data-active");
		}, SIGNATURE_DURATION_MS);
	}

	function handleVisitSignpost(): void {
		clearSignatureTimer();
		if (paused) {
			paused = false;
			syncPlaybackUi();
		}
		bot?.setAttribute("mode", "auto");
		bot?.greet("tour");
	}

	function handleTogglePause(): void {
		if (reducedMotion) return;
		paused = !paused;
		syncPlaybackUi();
	}

	function handleDarkMediaChange(event: MediaQueryListEvent): void {
		const stored = readStorage(THEME_STORAGE_KEY);
		if (stored === "light" || stored === "dark") return;
		syncThemeUi(event.matches ? "dark" : "light");
	}

	function handleStorageChange(event: StorageEvent): void {
		if (event.key !== THEME_STORAGE_KEY) return;
		if (event.newValue === "light" || event.newValue === "dark") {
			syncThemeUi(event.newValue);
		} else {
			syncThemeUi(getSystemTheme());
		}
	}

	function handleMotionMediaChange(event: MediaQueryListEvent): void {
		reducedMotion = event.matches;
		syncPlaybackUi();
	}

	// Initialize UI state.
	syncThemeUi(theme);
	syncPlaybackUi();
	applyCharacter(roster[characterIndex] ?? roster[0], characterIndex);

	// Gently invite the companion onto the 404 monument after settling in.
	if (!reducedMotion) {
		introTourTimer = window.setTimeout(() => {
			introTourTimer = 0;
			if (!paused && !reducedMotion && bot.getAttribute("mode") === "auto") {
				bot.greet("cross");
			}
		}, INITIAL_TOUR_DELAY_MS);
	}

	themeToggle?.addEventListener("click", toggleTheme);
	pauseButton?.addEventListener("click", handleTogglePause);
	swapButton?.addEventListener("click", handleSwapCompanion);
	signatureButton?.addEventListener("click", handleSignature);
	visitButton?.addEventListener("click", handleVisitSignpost);
	document.addEventListener("nomibot-mood", syncMoodUi);
	darkMedia?.addEventListener("change", handleDarkMediaChange);
	motionMedia?.addEventListener("change", handleMotionMediaChange);
	window.addEventListener("storage", handleStorageChange);

	function handlePageHide(event: PageTransitionEvent): void {
		clearSignatureTimer();
		if (introTourTimer) {
			window.clearTimeout(introTourTimer);
			introTourTimer = 0;
		}
		if (event.persisted) {
			animator.setPaused(true);
			return;
		}
		animator.destroy();
		themeToggle?.removeEventListener("click", toggleTheme);
		pauseButton?.removeEventListener("click", handleTogglePause);
		swapButton?.removeEventListener("click", handleSwapCompanion);
		signatureButton?.removeEventListener("click", handleSignature);
		visitButton?.removeEventListener("click", handleVisitSignpost);
		document.removeEventListener("nomibot-mood", syncMoodUi);
		darkMedia?.removeEventListener("change", handleDarkMediaChange);
		motionMedia?.removeEventListener("change", handleMotionMediaChange);
		window.removeEventListener("storage", handleStorageChange);
		window.removeEventListener("pagehide", handlePageHide);
		window.removeEventListener("pageshow", handlePageShow);
	}

	function handlePageShow(event: PageTransitionEvent): void {
		if (!event.persisted) return;
		syncThemeUi(resolveTheme());
		reducedMotion = motionMedia?.matches ?? false;
		syncPlaybackUi();
	}

	window.addEventListener("pagehide", handlePageHide);
	window.addEventListener("pageshow", handlePageShow);
}

initNotFoundPage();
