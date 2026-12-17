import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "@/App";
import { VercelAnalytics } from "@/components/analytics/vercel-analytics";
import "./index.css";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
		<VercelAnalytics />
	</StrictMode>,
);
