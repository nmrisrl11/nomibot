import assert from "node:assert/strict";
import test from "node:test";
import {
	buildCapturePayload,
	captureEvent,
	DEFAULT_POSTHOG_HOST,
	FIRST_PARTY_CAPTURE_ENDPOINT,
	isLoopbackHostname,
	isPrivacyRestricted,
	resolvePostHogConfig,
	resolvePostHogEndpoint,
	trackCharacterSelect,
	trackInstallCopy,
	trackOutboundClick,
	trackPresetApply,
	trackSignatureTrigger,
	trackSnippetCopy,
} from "../src/lib/analytics.ts";

function createFetchSpy(impl = () => Promise.resolve(new Response(null, { status: 200 }))) {
	const calls = [];
	const fetchImpl = (endpoint, init) => {
		calls.push({ endpoint, init });
		return impl(endpoint, init);
	};
	return { calls, fetchImpl };
}

function createProdRuntime(overrides = {}) {
	const spy = createFetchSpy(overrides.fetchHandler);
	let counter = 0;
	return {
		calls: spy.calls,
		runtime: {
			env: {
				prod: true,
				apiKey: "phc_nomibot_test_key",
				host: DEFAULT_POSTHOG_HOST,
				...overrides.env,
			},
			hostname: "nomibot-app.vercel.app",
			navigator: {
				onLine: true,
				globalPrivacyControl: false,
				doNotTrack: "0",
				standalone: false,
				...overrides.navigator,
			},
			isStandalonePwa: false,
			fetchImpl: spy.fetchImpl,
			randomUuid: () => `00000000-0000-4000-8000-00000000000${++counter}`,
			...overrides.runtime,
		},
	};
}

test("resolvePostHogEndpoint routes US default host through /ph/capture and custom hosts to /i/v0/e/", () => {
	assert.equal(resolvePostHogEndpoint(), FIRST_PARTY_CAPTURE_ENDPOINT);
	assert.equal(resolvePostHogEndpoint(""), FIRST_PARTY_CAPTURE_ENDPOINT);
	assert.equal(resolvePostHogEndpoint("https://us.i.posthog.com"), FIRST_PARTY_CAPTURE_ENDPOINT);
	assert.equal(resolvePostHogEndpoint("https://us.i.posthog.com///"), FIRST_PARTY_CAPTURE_ENDPOINT);
	assert.equal(resolvePostHogEndpoint("/ph/capture"), FIRST_PARTY_CAPTURE_ENDPOINT);
	assert.equal(
		resolvePostHogEndpoint("https://eu.i.posthog.com"),
		"https://eu.i.posthog.com/i/v0/e/",
	);
	assert.equal(
		resolvePostHogEndpoint("https://eu.i.posthog.com/"),
		"https://eu.i.posthog.com/i/v0/e/",
	);
	assert.equal(
		resolvePostHogEndpoint("https://analytics.example.com/"),
		"https://analytics.example.com/i/v0/e/",
	);
});

test("resolvePostHogConfig enforces production mode and non-empty trimmed API key", () => {
	assert.equal(resolvePostHogConfig({ prod: false, apiKey: "phc_test" }), null);
	assert.equal(resolvePostHogConfig({ prod: true, apiKey: "" }), null);
	assert.equal(resolvePostHogConfig({ prod: true, apiKey: "   " }), null);
	assert.deepEqual(resolvePostHogConfig({ prod: true, apiKey: " phc_test " }), {
		apiKey: "phc_test",
		endpoint: "/ph/capture",
	});
	assert.deepEqual(
		resolvePostHogConfig({
			prod: true,
			apiKey: "phc_eu",
			host: "https://eu.i.posthog.com/",
		}),
		{
			apiKey: "phc_eu",
			endpoint: "https://eu.i.posthog.com/i/v0/e/",
		},
	);
});

test("isLoopbackHostname blocks localhost, 127.0.0.1, ::1, and empty hostnames", () => {
	assert.equal(isLoopbackHostname(undefined), true);
	assert.equal(isLoopbackHostname(""), true);
	assert.equal(isLoopbackHostname("localhost"), true);
	assert.equal(isLoopbackHostname("LOCALHOST"), true);
	assert.equal(isLoopbackHostname("127.0.0.1"), true);
	assert.equal(isLoopbackHostname("::1"), true);
	assert.equal(isLoopbackHostname("[::1]"), true);
	assert.equal(isLoopbackHostname("nomibot-app.vercel.app"), false);
	assert.equal(isLoopbackHostname("example.com"), false);
});

test("isPrivacyRestricted respects offline, Global Privacy Control, and Do Not Track", () => {
	assert.equal(isPrivacyRestricted(undefined), false);
	assert.equal(
		isPrivacyRestricted({ onLine: true, globalPrivacyControl: false, doNotTrack: "0" }),
		false,
	);
	assert.equal(
		isPrivacyRestricted({ onLine: false, globalPrivacyControl: false, doNotTrack: "0" }),
		true,
	);
	assert.equal(
		isPrivacyRestricted({ onLine: true, globalPrivacyControl: true, doNotTrack: "0" }),
		true,
	);
	assert.equal(
		isPrivacyRestricted({ onLine: true, globalPrivacyControl: false, doNotTrack: "1" }),
		true,
	);
});

test("captureEvent skips requests when disabled by environment, loopback host, or privacy flags", () => {
	const devRun = createProdRuntime({ env: { prod: false } });
	assert.equal(
		captureEvent("nomibot_install_copy", { character_id: "twig" }, devRun.runtime),
		false,
	);
	assert.equal(devRun.calls.length, 0);

	const emptyKey = createProdRuntime({ env: { apiKey: "   " } });
	assert.equal(
		captureEvent("nomibot_install_copy", { character_id: "twig" }, emptyKey.runtime),
		false,
	);
	assert.equal(emptyKey.calls.length, 0);

	for (const hostname of ["localhost", "127.0.0.1", "::1"]) {
		const localRun = createProdRuntime({ runtime: { hostname } });
		assert.equal(
			captureEvent("nomibot_install_copy", { character_id: "twig" }, localRun.runtime),
			false,
		);
		assert.equal(localRun.calls.length, 0);
	}

	const offlineRun = createProdRuntime({ navigator: { onLine: false } });
	assert.equal(
		captureEvent("nomibot_install_copy", { character_id: "twig" }, offlineRun.runtime),
		false,
	);
	assert.equal(offlineRun.calls.length, 0);

	const gpcRun = createProdRuntime({ navigator: { globalPrivacyControl: true } });
	assert.equal(
		captureEvent("nomibot_install_copy", { character_id: "twig" }, gpcRun.runtime),
		false,
	);
	assert.equal(gpcRun.calls.length, 0);

	const dntRun = createProdRuntime({ navigator: { doNotTrack: "1" } });
	assert.equal(
		captureEvent("nomibot_install_copy", { character_id: "twig" }, dntRun.runtime),
		false,
	);
	assert.equal(dntRun.calls.length, 0);
});

test("captureEvent sends stateless privacy-hardened POST payload with strict fetch options", () => {
	const { calls, runtime } = createProdRuntime({
		runtime: { isStandalonePwa: true },
	});

	trackInstallCopy("twig", runtime);
	trackInstallCopy("orbit", runtime);

	assert.equal(calls.length, 2);

	const first = calls[0];
	assert.equal(first.endpoint, "/ph/capture");
	assert.equal(first.init.method, "POST");
	assert.deepEqual(first.init.headers, { "Content-Type": "application/json" });
	assert.equal(first.init.keepalive, true);
	assert.equal(first.init.credentials, "omit");
	assert.equal(first.init.referrerPolicy, "no-referrer");
	assert.equal(first.init.redirect, "error");

	const firstBody = JSON.parse(first.init.body);
	const secondBody = JSON.parse(calls[1].init.body);

	assert.equal(firstBody.api_key, "phc_nomibot_test_key");
	assert.equal(firstBody.event, "nomibot_install_copy");
	assert.notEqual(firstBody.distinct_id, secondBody.distinct_id);
	assert.deepEqual(firstBody.properties, {
		app: "nomibot",
		$process_person_profile: false,
		$geoip_disable: true,
		is_standalone_pwa: true,
		character_id: "twig",
	});
});

test("typed event helpers emit expected schema without PII", () => {
	const { calls, runtime } = createProdRuntime({
		env: { host: "https://eu.i.posthog.com/" },
	});

	trackSnippetCopy(
		{
			characterId: "orbit",
			language: "react",
			surface: "dark",
			creditVisible: true,
			hasLink: true,
			seasonal: true,
			hasCustomColors: false,
			fontSize: "20",
		},
		runtime,
	);
	trackCharacterSelect("echo", runtime);
	trackSignatureTrigger("twig", runtime);
	trackPresetApply("twig", "mint-terminal", runtime);
	trackOutboundClick("npm", runtime);

	assert.equal(calls.length, 5);
	assert.equal(calls[0].endpoint, "https://eu.i.posthog.com/i/v0/e/");

	const payloads = calls.map((entry) => JSON.parse(entry.init.body));

	assert.equal(payloads[0].event, "nomibot_snippet_copy");
	assert.deepEqual(payloads[0].properties, {
		app: "nomibot",
		$process_person_profile: false,
		$geoip_disable: true,
		is_standalone_pwa: false,
		character_id: "orbit",
		language: "react",
		surface: "dark",
		credit_visible: true,
		has_link: true,
		seasonal: true,
		has_custom_colors: false,
		font_size: "20",
	});
	assert.equal("label" in payloads[0].properties, false);
	assert.equal("url" in payloads[0].properties, false);
	assert.equal("credit" in payloads[0].properties, false);

	assert.equal(payloads[1].event, "nomibot_character_select");
	assert.equal(payloads[1].properties.character_id, "echo");

	assert.equal(payloads[2].event, "nomibot_signature_trigger");
	assert.equal(payloads[2].properties.character_id, "twig");

	assert.equal(payloads[3].event, "nomibot_preset_apply");
	assert.equal(payloads[3].properties.character_id, "twig");
	assert.equal(payloads[3].properties.preset_id, "mint-terminal");

	assert.equal(payloads[4].event, "nomibot_outbound_click");
	assert.equal(payloads[4].properties.destination, "npm");
});

test("buildCapturePayload includes required stateless anonymous properties", () => {
	const payload = buildCapturePayload(
		"phc_abc",
		"nomibot_outbound_click",
		{ destination: "github" },
		{ isStandalonePwa: false, distinctId: "uuid-123" },
	);
	assert.deepEqual(payload, {
		api_key: "phc_abc",
		event: "nomibot_outbound_click",
		distinct_id: "uuid-123",
		properties: {
			app: "nomibot",
			$process_person_profile: false,
			$geoip_disable: true,
			is_standalone_pwa: false,
			destination: "github",
		},
	});
});

test("captureEvent swallows both rejected promises and synchronous fetch throws", () => {
	const rejecting = createProdRuntime({
		fetchHandler: () => Promise.reject(new Error("Blocked by content blocker")),
	});
	assert.doesNotThrow(() => {
		const sent = captureEvent("nomibot_install_copy", { character_id: "twig" }, rejecting.runtime);
		assert.equal(sent, true);
	});
	assert.equal(rejecting.calls.length, 1);

	const throwing = createProdRuntime({
		fetchHandler: () => {
			throw new Error("Synchronous security block");
		},
	});
	assert.doesNotThrow(() => {
		const sent = captureEvent("nomibot_install_copy", { character_id: "twig" }, throwing.runtime);
		assert.equal(sent, false);
	});
	assert.equal(throwing.calls.length, 1);
});
