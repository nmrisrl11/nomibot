import {
	createContext,
	useCallback,
	useContext,
	useEffect,
	useMemo,
	useState,
	type ComponentProps,
	type MouseEvent,
	type ReactNode,
} from "react";
import { FrameworkProvider, type Router } from "fumadocs-core/framework";
import { SITE_CONFIG } from "@/config/site";
import { trackOutboundClick } from "@/lib/analytics";

interface DocsRouterActions {
	readonly push: (url: string) => void;
	readonly refresh: () => void;
}

const DocsPathnameContext = createContext<string | null>(null);
const DocsRouterActionsContext = createContext<DocsRouterActions | null>(null);

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function normalizeDocsPath(rawPath: string): string {
	const [withoutHash] = rawPath.split("#", 1);
	const [withoutQuery] = withoutHash.split("?", 1);
	if (withoutQuery === "/docs.html" || withoutQuery === "/docs/") {
		return "/docs";
	}
	if (withoutQuery.length > 1 && withoutQuery.endsWith("/")) {
		return withoutQuery.slice(0, -1);
	}
	return withoutQuery || "/docs";
}

function isInternalDocsUrl(href: string): boolean {
	if (href.startsWith("#")) return true;
	if (!href.startsWith("/")) return false;
	const normalized = normalizeDocsPath(href);
	return normalized === "/docs" || normalized.startsWith("/docs/");
}

function readCurrentPathname(): string {
	if (typeof window === "undefined") return "/docs";
	return normalizeDocsPath(window.location.pathname);
}

function decodeHashId(rawHash: string): string {
	const stripped = rawHash.startsWith("#") ? rawHash.slice(1) : rawHash;
	if (!stripped) return "";
	try {
		return decodeURIComponent(stripped);
	} catch {
		return stripped;
	}
}

function getScrollBehavior(instant?: boolean): ScrollBehavior {
	if (instant || typeof window === "undefined") return "auto";
	return window.matchMedia(REDUCED_MOTION_QUERY).matches ? "auto" : "smooth";
}

function activateOwningTabIfHidden(target: HTMLElement): boolean {
	const hiddenPanel = target.closest<HTMLElement>(
		'[role="tabpanel"][hidden], [role="tabpanel"][data-inactive]',
	);
	if (!hiddenPanel) return false;

	const labelledBy = hiddenPanel.getAttribute("aria-labelledby");
	const trigger =
		(labelledBy ? document.getElementById(labelledBy) : null) ??
		(hiddenPanel.id
			? document.querySelector<HTMLElement>(`[role="tab"][aria-controls="${hiddenPanel.id}"]`)
			: null);

	if (trigger) {
		trigger.click();
		return true;
	}
	return false;
}

/**
 * Scrolls reliably to a heading or fragment target in the active doc page.
 * Handles inactive tab activation, prefers-reduced-motion, and same-hash re-clicks.
 */
export function scrollToHashTarget(
	rawHash: string,
	options?: { readonly instant?: boolean },
): boolean {
	const id = decodeHashId(rawHash);
	if (!id) return false;

	const target = document.getElementById(id);
	if (!target) return false;

	const behavior = getScrollBehavior(options?.instant);
	const didSwitchTab = activateOwningTabIfHidden(target);

	const performScroll = () => {
		target.scrollIntoView({ behavior, block: "start", inline: "nearest" });
	};

	if (didSwitchTab) {
		window.requestAnimationFrame(performScroll);
	} else {
		performScroll();
	}
	return true;
}

function extractTextFromChildren(children: ReactNode): string {
	if (typeof children === "string" || typeof children === "number") {
		return String(children).trim();
	}
	if (Array.isArray(children)) {
		return children.map(extractTextFromChildren).filter(Boolean).join(" ").trim();
	}
	return "";
}

function resolveLinkTitle(
	explicitTitle: string | undefined,
	ariaLabel: string | undefined,
	children: ReactNode,
	href: string | undefined,
): string | undefined {
	if (explicitTitle?.trim()) return explicitTitle;
	if (ariaLabel?.trim()) return ariaLabel;
	const text = extractTextFromChildren(children);
	if (text) return text;
	if (href) return href;
	return undefined;
}

function useDocsPathname(): string {
	const pathname = useContext(DocsPathnameContext);
	if (pathname === null) {
		throw new Error("useDocsPathname must be used inside DocsRouterProvider");
	}
	return pathname;
}

function useDocsRouterActions(): DocsRouterActions {
	const actions = useContext(DocsRouterActionsContext);
	if (!actions) {
		throw new Error("useDocsRouter must be used inside DocsRouterProvider");
	}
	return actions;
}

function useDocsParams(): Record<string, string | string[]> {
	const pathname = useDocsPathname();
	return useMemo<Record<string, string | string[]>>(() => {
		const slug = pathname
			.replace(/^\/docs\/?/, "")
			.split("/")
			.filter(Boolean);
		const params: Record<string, string | string[]> = {};
		if (slug.length > 0) {
			params.slug = slug;
		}
		return params;
	}, [pathname]);
}

function useDocsRouter(): Router {
	return useDocsRouterActions();
}

function DocsLink({
	href,
	title,
	onClick,
	target,
	download,
	prefetch: _prefetch,
	children,
	...rest
}: ComponentProps<"a"> & { prefetch?: boolean }) {
	const { push } = useDocsRouterActions();

	const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
		onClick?.(event);
		if (href === SITE_CONFIG.links.npm) {
			trackOutboundClick("npm");
		} else if (href === SITE_CONFIG.links.repository) {
			trackOutboundClick("github");
		}
		if (
			event.defaultPrevented ||
			event.button !== 0 ||
			event.metaKey ||
			event.ctrlKey ||
			event.shiftKey ||
			event.altKey ||
			target === "_blank" ||
			download !== undefined ||
			!href ||
			!isInternalDocsUrl(href)
		) {
			return;
		}
		event.preventDefault();
		push(href);
	};

	const resolvedTitle = resolveLinkTitle(title, rest["aria-label"], children, href);

	return (
		<a
			href={href}
			title={resolvedTitle}
			target={target}
			download={download}
			onClick={handleClick}
			{...rest}
		>
			{children}
		</a>
	);
}

export function DocsRouterProvider({ children }: { children: ReactNode }) {
	const [pathname, setPathname] = useState<string>(readCurrentPathname);

	useEffect(() => {
		let popStateFrame = 0;

		const onPopState = () => {
			const nextPath = readCurrentPathname();
			setPathname(nextPath);
			if (popStateFrame) {
				window.cancelAnimationFrame(popStateFrame);
				popStateFrame = 0;
			}
			if (window.location.hash) {
				popStateFrame = window.requestAnimationFrame(() => {
					popStateFrame = 0;
					scrollToHashTarget(window.location.hash, { instant: true });
				});
			}
		};

		const onHashChange = () => {
			if (window.location.hash) {
				scrollToHashTarget(window.location.hash);
			}
		};

		// Intercept plain <a href="#..."> clicks inside TOC, SkipToContent, and headings
		// so same-hash re-clicks, inactive-tab headings, and focus transfer always work.
		const onDocumentClick = (event: globalThis.MouseEvent) => {
			if (
				event.defaultPrevented ||
				event.button !== 0 ||
				event.metaKey ||
				event.ctrlKey ||
				event.shiftKey ||
				event.altKey
			) {
				return;
			}
			const targetEl = event.target instanceof Element ? event.target : null;
			const anchor = targetEl?.closest<HTMLAnchorElement>('a[href^="#"]');
			if (!anchor) return;

			const href = anchor.getAttribute("href");
			if (!href || href === "#") return;

			const inManagedRegion = Boolean(
				anchor.closest("#nd-toc, [data-toc-popover], #nd-page") || href === "#nd-page",
			);
			if (!inManagedRegion) return;

			const id = decodeHashId(href);
			if (!id) return;

			const heading = document.getElementById(id);
			if (!heading) return;

			event.preventDefault();
			const nextUrl = `${window.location.pathname}${window.location.search}#${encodeURIComponent(id)}`;
			if (
				window.location.hash !== `#${encodeURIComponent(id)}` &&
				window.location.hash !== `#${id}`
			) {
				window.history.pushState(null, "", nextUrl);
			}

			if (href === "#nd-page") {
				heading.focus({ preventScroll: true });
				window.scrollTo({ top: 0, behavior: getScrollBehavior() });
				return;
			}

			scrollToHashTarget(href);
		};

		window.addEventListener("popstate", onPopState);
		window.addEventListener("hashchange", onHashChange);
		document.addEventListener("click", onDocumentClick);

		return () => {
			if (popStateFrame) {
				window.cancelAnimationFrame(popStateFrame);
			}
			window.removeEventListener("popstate", onPopState);
			window.removeEventListener("hashchange", onHashChange);
			document.removeEventListener("click", onDocumentClick);
		};
	}, []);

	const push = useCallback((url: string) => {
		if (!isInternalDocsUrl(url)) {
			window.location.assign(url);
			return;
		}

		if (url.startsWith("#")) {
			const id = decodeHashId(url);
			if (id) {
				const encodedHash = `#${encodeURIComponent(id)}`;
				if (window.location.hash !== encodedHash && window.location.hash !== `#${id}`) {
					window.history.pushState(null, "", encodedHash);
				}
				scrollToHashTarget(url);
			}
			return;
		}

		const [pathPart, hashPart] = url.split("#", 2);
		const nextPath = normalizeDocsPath(pathPart);
		const samePage = nextPath === readCurrentPathname();
		const nextUrl = hashPart ? `${nextPath}#${hashPart}` : nextPath;

		if (window.location.pathname + window.location.hash !== nextUrl) {
			window.history.pushState(null, "", nextUrl);
		}

		if (!samePage) {
			setPathname(nextPath);
		}

		if (hashPart) {
			// If already mounted (same page or cached module), scroll immediately;
			// otherwise ActiveDocsContent's post-mount effect completes the jump.
			if (!scrollToHashTarget(`#${hashPart}`)) {
				window.requestAnimationFrame(() => {
					scrollToHashTarget(`#${hashPart}`);
				});
			}
		} else {
			window.scrollTo({ top: 0, behavior: "auto" });
		}
	}, []);

	const refresh = useCallback(() => {
		setPathname(readCurrentPathname());
	}, []);

	const actions = useMemo<DocsRouterActions>(() => ({ push, refresh }), [push, refresh]);

	return (
		<DocsRouterActionsContext.Provider value={actions}>
			<DocsPathnameContext.Provider value={pathname}>
				<FrameworkProvider
					usePathname={useDocsPathname}
					useParams={useDocsParams}
					useRouter={useDocsRouter}
					Link={DocsLink}
				>
					{children}
				</FrameworkProvider>
			</DocsPathnameContext.Provider>
		</DocsRouterActionsContext.Provider>
	);
}

export { useDocsPathname, useDocsRouter };
