import {
	ActivityIcon,
	AnchorIcon,
	AppleIcon,
	AwardIcon,
	BirdIcon,
	BlocksIcon,
	BoneIcon,
	BotIcon,
	BracesIcon,
	BriefcaseIcon,
	BugIcon,
	CakeSliceIcon,
	CameraIcon,
	CarrotIcon,
	ClapperboardIcon,
	CloudIcon,
	CloudLightningIcon,
	CoffeeIcon,
	CogIcon,
	CompassIcon,
	CpuIcon,
	CrownIcon,
	DatabaseIcon,
	FlameIcon,
	FlaskConicalIcon,
	Gamepad2Icon,
	GemIcon,
	GhostIcon,
	GlobeIcon,
	HardHatIcon,
	HeartHandshakeIcon,
	LampIcon,
	LandmarkIcon,
	LayoutGridIcon,
	LeafIcon,
	type LucideIcon,
	MessageSquareIcon,
	MountainIcon,
	MusicIcon,
	PackageIcon,
	PaletteIcon,
	PartyPopperIcon,
	PawPrintIcon,
	RocketIcon,
	ShieldIcon,
	ShovelIcon,
	SparklesIcon,
	StarIcon,
	TentIcon,
	TerminalIcon,
	TrainFrontIcon,
	TrophyIcon,
	TurtleIcon,
	UtensilsIcon,
	WandSparklesIcon,
	WavesIcon,
	WrenchIcon,
	ZapIcon,
} from "lucide-react";
import { packageMetaFor, type CompanionCollection, type PackageSlug } from "@/lib/collections";

export type PackageFilter = "all" | PackageSlug;
export type CollectionFilter = "all" | CompanionCollection;

export const PACKAGE_ICONS: Readonly<Record<PackageFilter, LucideIcon>> = {
	all: LayoutGridIcon,
	nomibot: PackageIcon,
	adventure: TentIcon,
	ancient: LandmarkIcon,
	arts: MusicIcon,
	celebration: PartyPopperIcon,
	culinary: UtensilsIcon,
	digital: GlobeIcon,
	discovery: FlaskConicalIcon,
	earth: MountainIcon,
	engineering: CogIcon,
	infrastructure: DatabaseIcon,
	legends: CrownIcon,
	skills: TrophyIcon,
	wildlife: PawPrintIcon,
};

export const COLLECTION_ICONS: Readonly<Record<CollectionFilter, LucideIcon>> = {
	all: LayoutGridIcon,
	// Base (nomibot)
	Core: CpuIcon,
	"AI Agents": BotIcon,
	Arcade: Gamepad2Icon,
	Cafe: CoffeeIcon,
	Cloud: CloudIcon,
	Cyber: TerminalIcon,
	DevTools: WrenchIcon,
	Everyday: LampIcon,
	Fantasy: WandSparklesIcon,
	Frameworks: BlocksIcon,
	Languages: BracesIcon,
	Nature: LeafIcon,
	Ocean: WavesIcon,
	Space: RocketIcon,
	Studio: PaletteIcon,
	Transit: TrainFrontIcon,
	// @nomibot/adventure
	Camping: TentIcon,
	Exploration: CompassIcon,
	Survival: ShieldIcon,
	Extreme: AwardIcon,
	// @nomibot/ancient
	Civilizations: LandmarkIcon,
	Archaeology: ShovelIcon,
	Wonders: AnchorIcon,
	// @nomibot/arts
	Instruments: MusicIcon,
	Performance: ClapperboardIcon,
	Photography: CameraIcon,
	// @nomibot/celebration
	Festivals: PartyPopperIcon,
	Holidays: SparklesIcon,
	Traditions: HeartHandshakeIcon,
	// @nomibot/culinary
	Cuisine: UtensilsIcon,
	Desserts: CakeSliceIcon,
	Fruits: AppleIcon,
	Vegetables: CarrotIcon,
	// @nomibot/digital
	Systems: CpuIcon,
	Browsers: GlobeIcon,
	Communication: MessageSquareIcon,
	Productivity: BriefcaseIcon,
	// @nomibot/discovery
	Dinosaurs: BoneIcon,
	Science: FlaskConicalIcon,
	Weather: CloudLightningIcon,
	Celestial: StarIcon,
	// @nomibot/earth
	Minerals: GemIcon,
	Formations: MountainIcon,
	Volcanoes: FlameIcon,
	Fossils: BoneIcon,
	// @nomibot/engineering
	Robotics: BotIcon,
	Machinery: CogIcon,
	Construction: HardHatIcon,
	Energy: ZapIcon,
	// @nomibot/infrastructure
	Databases: DatabaseIcon,
	Observability: ActivityIcon,
	// @nomibot/legends
	Mythology: CrownIcon,
	Haunted: GhostIcon,
	// @nomibot/skills
	Sports: TrophyIcon,
	Professions: BriefcaseIcon,
	// @nomibot/wildlife
	Mammals: PawPrintIcon,
	Birds: BirdIcon,
	Insects: BugIcon,
	Reptiles: TurtleIcon,
};

export function collectionLabel(filter: CollectionFilter): string {
	return filter === "all" ? "All" : filter;
}

export function packageLabel(filter: PackageFilter): string {
	return filter === "all" ? "All packages" : packageMetaFor(filter).label;
}
