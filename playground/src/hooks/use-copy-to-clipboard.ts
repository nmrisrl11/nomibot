import { useCallback, useEffect, useRef, useState } from "react";

export type CopyStatus = "idle" | "copied" | "fallback";

export interface UseCopyToClipboardOptions {
	timeoutMs?: number;
	fallbackSelector?: string;
	promptLabel?: string;
}

export interface UseCopyToClipboardResult {
	status: CopyStatus;
	copied: boolean;
	copy: (text: string) => Promise<CopyStatus>;
	reset: () => void;
}

export function useCopyToClipboard(
	options: UseCopyToClipboardOptions = {},
): UseCopyToClipboardResult {
	const { timeoutMs = 1800, fallbackSelector, promptLabel } = options;
	const [status, setStatus] = useState<CopyStatus>("idle");
	const timerRef = useRef<number | null>(null);

	const clearTimer = useCallback(() => {
		if (timerRef.current !== null) {
			window.clearTimeout(timerRef.current);
			timerRef.current = null;
		}
	}, []);

	useEffect(() => clearTimer, [clearTimer]);

	const reset = useCallback(() => {
		clearTimer();
		setStatus("idle");
	}, [clearTimer]);

	const copy = useCallback(
		async (text: string): Promise<CopyStatus> => {
			if (!text) return "idle";
			clearTimer();

			try {
				await navigator.clipboard.writeText(text);
				setStatus("copied");
				timerRef.current = window.setTimeout(() => {
					setStatus("idle");
					timerRef.current = null;
				}, timeoutMs);
				return "copied";
			} catch {
				if (fallbackSelector) {
					const target = document.querySelector<HTMLElement>(fallbackSelector);
					if (target) {
						target.focus();
						window.getSelection()?.selectAllChildren(target);
					}
				} else if (promptLabel) {
					window.prompt(promptLabel, text);
				}
				setStatus("fallback");
				return "fallback";
			}
		},
		[clearTimer, fallbackSelector, promptLabel, timeoutMs],
	);

	return {
		status,
		copied: status === "copied",
		copy,
		reset,
	};
}
