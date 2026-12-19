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

interface DocsRouterContextValue {
	readonly pathname: string;
	readonly push: (url: string) => void;
	readonly refresh: () => void;
}

const DocsRouterContext = createContext<DocsRouterContextValue | null>(null);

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

function useDocsRouterContext(): DocsRouterContextValue {
	const ctx = useContext(DocsRouterContext);
	if (!ctx) {
		throw new Error("DocsRouterContext must be used inside DocsRouterProvider");
	}
	return ctx;
}

function useDocsPathname(): string {
	return useDocsRouterContext().pathname;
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
	const { push, refresh } = useDocsRouterContext();
	return useMemo(() => ({ push, refresh }), [push, refresh]);
}

function DocsLink({
	href,
	onClick,
	target,
	download,
	prefetch: _prefetch,
	...rest
}: ComponentProps<"a"> & { prefetch?: boolean }) {
	const { push } = useDocsRouterContext();

	const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
		onClick?.(event);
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

	return <a href={href} target={target} download={download} onClick={handleClick} {...rest} />;
}

export function DocsRouterProvider({ children }: { children: ReactNode }) {
	const [pathname, setPathname] = useState<string>(readCurrentPathname);

	useEffect(() => {
		const onPopState = () => {
			setPathname(readCurrentPathname());
		};
		window.addEventListener("popstate", onPopState);
		return () => window.removeEventListener("popstate", onPopState);
	}, []);

	const push = useCallback((url: string) => {
		if (!isInternalDocsUrl(url)) {
			window.location.assign(url);
			return;
		}

		if (url.startsWith("#")) {
			window.history.pushState(null, "", url);
			const target = document.getElementById(url.slice(1));
			target?.scrollIntoView();
			return;
		}

		const [pathPart, hashPart] = url.split("#", 2);
		const nextPath = normalizeDocsPath(pathPart);
		const nextUrl = hashPart ? `${nextPath}#${hashPart}` : nextPath;

		if (window.location.pathname + window.location.hash !== nextUrl) {
			window.history.pushState(null, "", nextUrl);
		}
		setPathname(nextPath);

		if (hashPart) {
			window.requestAnimationFrame(() => {
				document.getElementById(hashPart)?.scrollIntoView();
			});
		} else {
			window.scrollTo({ top: 0, behavior: "auto" });
		}
	}, []);

	const refresh = useCallback(() => {
		setPathname(readCurrentPathname());
	}, []);

	const value = useMemo<DocsRouterContextValue>(
		() => ({ pathname, push, refresh }),
		[pathname, push, refresh],
	);

	return (
		<DocsRouterContext.Provider value={value}>
			<FrameworkProvider
				usePathname={useDocsPathname}
				useParams={useDocsParams}
				useRouter={useDocsRouter}
				Link={DocsLink}
			>
				{children}
			</FrameworkProvider>
		</DocsRouterContext.Provider>
	);
}

export { useDocsPathname, useDocsRouter };
