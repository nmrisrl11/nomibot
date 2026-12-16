import type { CodeLanguage, NomiBotCharacter, ThemeMode } from "@/types/playground";

export const DEFAULT_POSTHOG_HOST = "https://us.i.posthog.com";
export const FIRST_PARTY_CAPTURE_ENDPOINT = "/ph/capture";

export type OutboundDestination =
	| "npm"
	| "github"
	| "docs"
	| "characters_doc"
	| "changelog"
	| "support";

export interface SnippetCopyEventProps {
	readonly characterId: NomiBotCharacter;
	readonly language: CodeLanguage;
	readonly surface: ThemeMode;
	readonly creditVisible: boolean;
	readonly hasLink: boolean;
	readonly seasonal: boolean;
	readonly hasCustomColors: boolean;
	readonly fontSize: string;
}

export type AnalyticsPropertyValue = string | number | boolean;

export interface AnalyticsEnv {
	readonly prod?: boolean;
	readonly apiKey?: string;
	readonly host?: string;
}

export interface AnalyticsNavigator {
	readonly onLine?: boolean;
	readonly globalPrivacyControl?: boolean;
	readonly doNotTrack?: string | null;
	readonly standalone?: boolean;
}

export interface AnalyticsRuntime {
	readonly env?: AnalyticsEnv;
	readonly hostname?: string;
	readonly navigator?: AnalyticsNavigator;
	readonly isStandalonePwa?: boolean;
	readonly fetchImpl?: typeof fetch;
	readonly randomUuid?: () => string;
}

export interface PostHogConfig {
	readonly apiKey: string;
	readonly endpoint: string;
}

export interface CapturePayload {
	readonly api_key: string;
	readonly event: string;
	readonly distinct_id: string;
	readonly properties: Readonly<Record<string, AnalyticsPropertyValue>>;
}

function readDefaultEnv(): AnalyticsEnv {
	try {
		return {
			prod: Boolean(import.meta.env.PROD),
			apiKey:
				typeof import.meta.env.VITE_POSTHOG_KEY === "string"
					? import.meta.env.VITE_POSTHOG_KEY
					: undefined,
			host:
				typeof import.meta.env.VITE_POSTHOG_HOST === "string"
					? import.meta.env.VITE_POSTHOG_HOST
					: undefined,
		};
	} catch {
		return { prod: false };
	}
}

export function isLoopbackHostname(hostname: string | undefined): boolean {
	if (!hostname) {
		return true;
	}

	const normalized = hostname.trim().toLowerCase();
	return (
		normalized === "localhost" ||
		normalized === "127.0.0.1" ||
		normalized === "::1" ||
		normalized === "[::1]"
	);
}

export function resolvePostHogEndpoint(rawHost?: string): string {
	const normalizedHost = (rawHost?.trim() || DEFAULT_POSTHOG_HOST).replace(/\/+$/, "");

	// Route US Cloud capture through the first-party `/ph/capture` rewrite proxy
	// (configured in `vercel.json` and `playground/vite.config.ts`) to avoid
	// CORS preflights, trailing-slash 404s, and third-party domain blocks.
	if (normalizedHost === DEFAULT_POSTHOG_HOST || normalizedHost === FIRST_PARTY_CAPTURE_ENDPOINT) {
		return FIRST_PARTY_CAPTURE_ENDPOINT;
	}

	return `${normalizedHost}/i/v0/e/`;
}

export function resolvePostHogConfig(env: AnalyticsEnv = readDefaultEnv()): PostHogConfig | null {
	if (!env.prod) {
		return null;
	}

	const apiKey = env.apiKey?.trim();
	if (!apiKey) {
		return null;
	}

	return {
		apiKey,
		endpoint: resolvePostHogEndpoint(env.host),
	};
}

export function isPrivacyRestricted(nav: AnalyticsNavigator | undefined): boolean {
	if (!nav) {
		return false;
	}

	return nav.onLine === false || nav.globalPrivacyControl === true || nav.doNotTrack === "1";
}

function detectStandalonePwa(nav?: AnalyticsNavigator): boolean {
	const mediaStandalone =
		typeof window !== "undefined" &&
		typeof window.matchMedia === "function" &&
		window.matchMedia("(display-mode: standalone)").matches;
	const iosStandalone = Boolean(nav?.standalone);

	return mediaStandalone || iosStandalone;
}

function createStatelessDistinctId(randomUuid?: () => string): string {
	if (typeof randomUuid === "function") {
		return randomUuid();
	}

	if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
		return crypto.randomUUID();
	}

	return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export function buildCapturePayload(
	apiKey: string,
	event: string,
	properties: Record<string, AnalyticsPropertyValue>,
	options: { readonly isStandalonePwa: boolean; readonly distinctId: string },
): CapturePayload {
	return {
		api_key: apiKey,
		event,
		distinct_id: options.distinctId,
		properties: {
			app: "nomibot",
			$process_person_profile: false,
			$geoip_disable: true,
			is_standalone_pwa: options.isStandalonePwa,
			...properties,
		},
	};
}

/**
 * Sends a stateless, privacy-hardened PostHog capture event over HTTP (0 KB SDK).
 * Pageviews stay exclusively on Vercel Web Analytics. Never stores cookies or
 * localStorage identifiers, never includes PII, and silently no-ops when blocked
 * or disabled.
 */
export function captureEvent(
	event: string,
	properties: Record<string, AnalyticsPropertyValue>,
	runtime?: AnalyticsRuntime,
): boolean {
	const config = resolvePostHogConfig(runtime?.env);
	if (!config) {
		return false;
	}

	const hostname =
		runtime && "hostname" in runtime
			? runtime.hostname
			: typeof window !== "undefined"
				? window.location.hostname
				: undefined;
	if (isLoopbackHostname(hostname)) {
		return false;
	}

	const browserNavigator: AnalyticsNavigator | undefined =
		runtime && "navigator" in runtime
			? runtime.navigator
			: typeof navigator !== "undefined"
				? (navigator as Navigator & {
						readonly globalPrivacyControl?: boolean;
						readonly standalone?: boolean;
					})
				: undefined;
	if (isPrivacyRestricted(browserNavigator)) {
		return false;
	}

	const fetchFn = runtime?.fetchImpl ?? (typeof fetch === "function" ? fetch : undefined);
	if (!fetchFn) {
		return false;
	}

	const payload = buildCapturePayload(config.apiKey, event, properties, {
		isStandalonePwa: runtime?.isStandalonePwa ?? detectStandalonePwa(browserNavigator),
		distinctId: createStatelessDistinctId(runtime?.randomUuid),
	});

	try {
		void fetchFn(config.endpoint, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(payload),
			keepalive: true,
			credentials: "omit",
			referrerPolicy: "no-referrer",
			redirect: "error",
		}).catch(() => {
			// Never surface analytics network errors to the user.
		});
		return true;
	} catch {
		// The browser may block the request synchronously before returning a promise.
		return false;
	}
}

export function trackInstallCopy(characterId: NomiBotCharacter, runtime?: AnalyticsRuntime): void {
	captureEvent("nomibot_install_copy", { character_id: characterId }, runtime);
}

export function trackSnippetCopy(props: SnippetCopyEventProps, runtime?: AnalyticsRuntime): void {
	captureEvent(
		"nomibot_snippet_copy",
		{
			character_id: props.characterId,
			language: props.language,
			surface: props.surface,
			credit_visible: props.creditVisible,
			has_link: props.hasLink,
			seasonal: props.seasonal,
			has_custom_colors: props.hasCustomColors,
			font_size: props.fontSize,
		},
		runtime,
	);
}

export function trackCharacterSelect(
	characterId: NomiBotCharacter,
	runtime?: AnalyticsRuntime,
): void {
	captureEvent("nomibot_character_select", { character_id: characterId }, runtime);
}

export function trackSignatureTrigger(
	characterId: NomiBotCharacter,
	runtime?: AnalyticsRuntime,
): void {
	captureEvent("nomibot_signature_trigger", { character_id: characterId }, runtime);
}

export function trackPresetApply(
	characterId: NomiBotCharacter,
	presetId: string,
	runtime?: AnalyticsRuntime,
): void {
	captureEvent("nomibot_preset_apply", { character_id: characterId, preset_id: presetId }, runtime);
}

export function trackOutboundClick(
	destination: OutboundDestination,
	runtime?: AnalyticsRuntime,
): void {
	captureEvent("nomibot_outbound_click", { destination }, runtime);
}
