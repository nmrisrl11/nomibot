import { HomeIcon, RotateCcwIcon } from "lucide-react";
import { Component, type ErrorInfo, type ReactNode } from "react";
import { ErrorState } from "@/components/states/error-state";

export interface AppErrorBoundaryProps {
	children: ReactNode;
	resetKey?: string;
}

interface AppErrorBoundaryState {
	readonly error: Error | null;
	readonly prevResetKey: string | undefined;
}

function isChunkLoadError(error: Error): boolean {
	const message = error.message.toLowerCase();
	return (
		error.name === "ChunkLoadError" ||
		message.includes("failed to fetch dynamically imported module") ||
		message.includes("importing a module script failed") ||
		message.includes("loading chunk")
	);
}

export class AppErrorBoundary extends Component<AppErrorBoundaryProps, AppErrorBoundaryState> {
	override state: AppErrorBoundaryState = {
		error: null,
		prevResetKey: this.props.resetKey,
	};

	static getDerivedStateFromError(error: Error): Partial<AppErrorBoundaryState> {
		return { error };
	}

	static getDerivedStateFromProps(
		props: AppErrorBoundaryProps,
		state: AppErrorBoundaryState,
	): Partial<AppErrorBoundaryState> | null {
		if (props.resetKey !== state.prevResetKey) {
			return { error: null, prevResetKey: props.resetKey };
		}
		return null;
	}

	override componentDidCatch(_error: Error, _errorInfo: ErrorInfo): void {
		// Error state is rendered via ErrorState without leaking internals to the UI.
	}

	private readonly handleRetry = () => {
		this.setState({ error: null });
	};

	private readonly handleReload = () => {
		window.location.reload();
	};

	override render(): ReactNode {
		const { error } = this.state;
		if (!error) {
			return this.props.children;
		}

		const isChunkError = isChunkLoadError(error);

		return (
			<ErrorState
				headingLevel="h1"
				headingId="app-error-heading"
				statusLabel={isChunkError ? "UPDATE READY" : "RUNTIME ERROR"}
				title={isChunkError ? "Refresh needed" : "Something tripped in the meadow"}
				description={
					isChunkError
						? "A newer build of NomiBot Playground just landed. Refresh to load the latest companions and styles."
						: "An unexpected error interrupted this view. Your companion trust and theme preference are still safe in your browser."
				}
				primaryAction={
					isChunkError
						? {
								kind: "button",
								label: "Refresh playground",
								onClick: this.handleReload,
								icon: <RotateCcwIcon data-icon="inline-start" aria-hidden="true" />,
							}
						: {
								kind: "button",
								label: "Try again",
								onClick: this.handleRetry,
								icon: <RotateCcwIcon data-icon="inline-start" aria-hidden="true" />,
							}
				}
				secondaryAction={{
					kind: "link",
					label: "Back to home",
					href: "/",
					title: "Return to the NomiBot Playground home page",
					icon: <HomeIcon data-icon="inline-start" aria-hidden="true" />,
				}}
			/>
		);
	}
}
