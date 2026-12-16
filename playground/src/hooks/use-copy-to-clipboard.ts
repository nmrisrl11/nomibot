import { useCallback, useEffect, useRef, useState } from "react";

export type CopyStatus = "idle" | "copied" | "failed";

export interface UseCopyToClipboardResult {
	status: CopyStatus;
	copied: boolean;
	failed: boolean;
	copy: (text: string, fallbackElementId?: string) => Promise<boolean>;
	reset: () => void;
}

export function useCopyToClipboard(resetDelayMs = 1800): UseCopyToClipboardResult {
	const [status, setStatus] = useState<CopyStatus>("idle");
	const timerRef = useRef<number | null>(null);
	const requestIdRef = useRef(0);
	const mountedRef = useRef(true);

	const clearTimer = useCallback(() => {
		if (timerRef.current !== null) {
			window.clearTimeout(timerRef.current);
			timerRef.current = null;
		}
	}, []);

	useEffect(() => {
		mountedRef.current = true;
		return () => {
			mountedRef.current = false;
			clearTimer();
		};
	}, [clearTimer]);

	const scheduleReset = useCallback(
		(requestId: number) => {
			if (resetDelayMs <= 0) return;
			timerRef.current = window.setTimeout(() => {
				if (mountedRef.current && requestIdRef.current === requestId) {
					setStatus("idle");
					timerRef.current = null;
				}
			}, resetDelayMs);
		},
		[resetDelayMs],
	);

	const reset = useCallback(() => {
		requestIdRef.current += 1;
		clearTimer();
		setStatus("idle");
	}, [clearTimer]);

	const copy = useCallback(
		async (text: string, fallbackElementId?: string): Promise<boolean> => {
			if (!text) return false;
			const requestId = ++requestIdRef.current;
			clearTimer();

			try {
				if (!navigator.clipboard?.writeText) {
					throw new Error("Clipboard API unavailable");
				}
				await navigator.clipboard.writeText(text);
				if (!mountedRef.current || requestIdRef.current !== requestId) {
					return false;
				}
				setStatus("copied");
				scheduleReset(requestId);
				return true;
			} catch {
				if (!mountedRef.current || requestIdRef.current !== requestId) {
					return false;
				}
				if (fallbackElementId) {
					const target = document.getElementById(fallbackElementId.replace(/^#/, ""));
					if (target) {
						target.focus();
						window.getSelection()?.selectAllChildren(target);
					}
				}
				setStatus("failed");
				scheduleReset(requestId);
				return false;
			}
		},
		[clearTimer, scheduleReset],
	);

	return {
		status,
		copied: status === "copied",
		failed: status === "failed",
		copy,
		reset,
	};
}
