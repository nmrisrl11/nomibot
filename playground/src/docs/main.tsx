import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./docs.css";
import { DocsApp } from "@/docs/docs-app";

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<DocsApp />
	</StrictMode>,
);
