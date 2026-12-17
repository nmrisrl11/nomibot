import { ChevronLeftIcon, ChevronRightIcon, SearchIcon, ShuffleIcon, XIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export interface CompanionToolbarProps {
	collections: readonly string[];
	searchQuery: string;
	onSearchChange: (value: string) => void;
	onShuffle: () => void;
	onStep: (delta: -1 | 1) => void;
	canStep: boolean;
}

export function CompanionToolbar({
	collections,
	searchQuery,
	onSearchChange,
	onShuffle,
	onStep,
	canStep,
}: CompanionToolbarProps) {
	return (
		<div className="flex flex-col gap-2 px-0.5 pt-0.5 md:flex-row md:items-center md:justify-between md:gap-3">
			<TabsList
				aria-label="Filter by collection"
				className="flex h-9 w-full justify-between p-0.5 sm:w-fit sm:justify-start"
			>
				{collections.map((collection) => (
					<TabsTrigger
						key={collection}
						value={collection}
						className="h-7.5 flex-initial px-1.5 text-xs sm:px-2.5"
					>
						{collection === "all" ? "All" : collection}
					</TabsTrigger>
				))}
			</TabsList>

			<div className="flex min-w-0 items-center gap-1.5 md:w-auto">
				<div className="relative min-w-0 flex-1 md:w-56 md:flex-initial">
					<label htmlFor="companion-search" className="sr-only">
						Search companions
					</label>
					<SearchIcon
						aria-hidden="true"
						className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
					/>
					<Input
						id="companion-search"
						name="companionSearch"
						type="text"
						role="searchbox"
						inputMode="search"
						enterKeyHint="search"
						autoComplete="off"
						spellCheck={false}
						value={searchQuery}
						onChange={(event) => onSearchChange(event.target.value)}
						placeholder="Search…"
						className="h-9 bg-background pr-8 pl-8 text-sm"
					/>
					{searchQuery ? (
						<Button
							type="button"
							variant="ghost"
							size="icon-xs"
							aria-label="Clear search"
							onClick={() => onSearchChange("")}
							className="absolute top-1/2 right-1.5 -translate-y-1/2 text-muted-foreground hover:text-foreground"
						>
							<XIcon aria-hidden="true" />
						</Button>
					) : null}
				</div>

				<div className="flex shrink-0 items-center gap-1">
					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								id="roster-shuffle"
								type="button"
								variant="outline"
								size="icon"
								aria-label="Surprise me with a random companion"
								onClick={onShuffle}
								className="size-9 bg-background"
							>
								<ShuffleIcon aria-hidden="true" />
							</Button>
						</TooltipTrigger>
						<TooltipContent side="bottom">Surprise me</TooltipContent>
					</Tooltip>

					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								id="roster-prev"
								type="button"
								variant="outline"
								size="icon"
								disabled={!canStep}
								aria-label="Previous companion in list"
								onClick={() => onStep(-1)}
								className="size-9 bg-background"
							>
								<ChevronLeftIcon aria-hidden="true" />
							</Button>
						</TooltipTrigger>
						<TooltipContent side="bottom">Previous</TooltipContent>
					</Tooltip>

					<Tooltip>
						<TooltipTrigger asChild>
							<Button
								id="roster-next"
								type="button"
								variant="outline"
								size="icon"
								disabled={!canStep}
								aria-label="Next companion in list"
								onClick={() => onStep(1)}
								className="size-9 bg-background"
							>
								<ChevronRightIcon aria-hidden="true" />
							</Button>
						</TooltipTrigger>
						<TooltipContent side="bottom">Next</TooltipContent>
					</Tooltip>
				</div>
			</div>
		</div>
	);
}
