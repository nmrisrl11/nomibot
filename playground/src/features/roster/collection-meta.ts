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
	Arcade: Gamepad2Icon,
	Cafe: CoffeeIcon,
	Cyber: TerminalIcon,
	Everyday: LampIcon,
	Fantasy: WandSparklesIcon,
	Nature: LeafIcon,
	Ocean: WavesIcon,
	Space: RocketIcon,
	Studio: PaletteIcon,
	Transit: TrainFrontIcon,
};

export function collectionLabel(filter: CollectionFilter): string {
	return filter === "all" ? "All" : filter;
}
