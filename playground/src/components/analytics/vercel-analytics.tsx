import { Analytics } from "@vercel/analytics/react";
import { isLoopbackHostname } from "@/lib/analytics";

export function VercelAnalytics() {
	if (!import.meta.env.PROD || typeof window === "undefined") {
		return null;
	}

	if (isLoopbackHostname(window.location.hostname)) {
		return null;
	}

	return <Analytics />;
}
