import {
	CoffeeIcon,
	CpuIcon,
	Gamepad2Icon,
	LampIcon,
	LayoutGridIcon,
	LeafIcon,
	type LucideIcon,
	PaletteIcon,
	RocketIcon,
	TerminalIcon,
	TrainFrontIcon,
	WandSparklesIcon,
	WavesIcon,
} from "lucide-react";
import type { CompanionCollection } from "@/lib/collections";

export type CollectionFilter = "all" | CompanionCollection;

export const COLLECTION_ICONS: Readonly<Record<CollectionFilter, LucideIcon>> = {
	all: LayoutGridIcon,
	Core: CpuIcon,
	Fantasy: WandSparklesIcon,
	Everyday: LampIcon,
	Space: RocketIcon,
	Nature: LeafIcon,
	Ocean: WavesIcon,
	Cafe: CoffeeIcon,
	Arcade: Gamepad2Icon,
	Studio: PaletteIcon,
	Transit: TrainFrontIcon,
	Cyber: TerminalIcon,
};

export function collectionLabel(filter: CollectionFilter): string {
	return filter === "all" ? "All" : filter;
}
