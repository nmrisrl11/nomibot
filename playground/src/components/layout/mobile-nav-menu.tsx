import { useRef, useState } from "react";
import {
	ArrowUpRightIcon,
	BookOpenIcon,
	CompassIcon,
	MenuIcon,
	SlidersHorizontalIcon,
	XIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { SITE_CONFIG } from "@/config/site";
import { trackOutboundClick } from "@/lib/analytics";

const menuItemClass =
	"flex min-h-10 w-full items-center justify-between gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium text-foreground transition-colors duration-150 ease-out hover:bg-muted focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring";

export function MobileNavMenu() {
	const [open, setOpen] = useState(false);
	const skipRestoreFocusRef = useRef(false);

	function handleNavigate() {
		skipRestoreFocusRef.current = true;
		setOpen(false);
	}

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger asChild>
				<Button
					type="button"
					variant="outline"
					size="icon"
					aria-label={open ? "Close navigation menu" : "Open navigation menu"}
					className="size-9 shrink-0 rounded-lg border-border/80 bg-card/80 text-foreground hover:bg-muted md:hidden"
				>
					{open ? (
						<XIcon className="size-4" aria-hidden="true" />
					) : (
						<MenuIcon className="size-4" aria-hidden="true" />
					)}
				</Button>
			</PopoverTrigger>

			<PopoverContent
				align="end"
				sideOffset={8}
				collisionPadding={12}
				onCloseAutoFocus={(event) => {
					if (skipRestoreFocusRef.current) {
						skipRestoreFocusRef.current = false;
						event.preventDefault();
					}
				}}
				className="w-56 md:hidden"
			>
				<nav aria-label="Mobile navigation" className="flex flex-col gap-0.5">
					<a
						href="#footer-studio"
						title="Try companions in light and dark footers"
						onClick={handleNavigate}
						className={menuItemClass}
					>
						<span className="inline-flex items-center gap-2.5">
							<SlidersHorizontalIcon className="size-4 text-muted-foreground" aria-hidden="true" />
							<span>Studio</span>
						</span>
					</a>

					<a
						href="#how-it-works"
						title="Learn how NomiBot interactions and privacy work"
						onClick={handleNavigate}
						className={menuItemClass}
					>
						<span className="inline-flex items-center gap-2.5">
							<CompassIcon className="size-4 text-muted-foreground" aria-hidden="true" />
							<span>Guide</span>
						</span>
					</a>

					<a
						href={SITE_CONFIG.links.docs}
						title="Read the NomiBot documentation"
						onClick={handleNavigate}
						className={menuItemClass}
					>
						<span className="inline-flex items-center gap-2.5">
							<BookOpenIcon className="size-4 text-muted-foreground" aria-hidden="true" />
							<span>Docs</span>
						</span>
					</a>

					<Separator className="my-1" />

					<a
						href={SITE_CONFIG.links.repository}
						title="View the NomiBot repository on GitHub"
						target="_blank"
						rel="noreferrer noopener"
						onClick={() => {
							trackOutboundClick("github");
							handleNavigate();
						}}
						className={menuItemClass}
					>
						<span>GitHub</span>
						<ArrowUpRightIcon className="size-3.5 text-muted-foreground" aria-hidden="true" />
					</a>
				</nav>
			</PopoverContent>
		</Popover>
	);
}
