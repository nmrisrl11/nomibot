import { cn } from "@/lib/utils";

export interface NomiBotMarkProps {
	size?: number;
	className?: string;
	accent?: string;
	eyes?: string;
	decorative?: boolean;
	label?: string;
}

/**
 * Bespoke pixel-crisp SVG logo mark for NomiBot's Twig mascot:
 * warm CRT monitor body, glowing terminal mint `>_` prompt,
 * terracotta leaf sprout, and fluttering scarf.
 */
export function NomiBotMark({
	size = 32,
	className,
	accent = "#ff7335",
	eyes = "#68f6e2",
	decorative = true,
	label = "NomiBot Twig mascot",
}: NomiBotMarkProps) {
	return (
		<svg
			xmlns="http://www.w3.org/2000/svg"
			viewBox="0 0 24 24"
			width={size}
			height={size}
			shapeRendering="crispEdges"
			className={cn("shrink-0", className)}
			aria-hidden={decorative ? "true" : undefined}
			role={decorative ? undefined : "img"}
			aria-label={decorative ? undefined : label}
		>
			{!decorative && <title>{label}</title>}
			{/* Terracotta sprout stem & twin leaves */}
			<rect x="11" y="4" width="2" height="2" fill="#202034" />
			<rect x="7" y="2" width="4" height="2" fill={accent} />
			<rect x="13" y="1" width="4" height="2" fill={accent} />
			<rect x="14" y="2" width="2" height="1" fill="#ffcb63" />

			{/* CRT monitor outer midnight-indigo silhouette */}
			<path fill="#202034" d="M5 6h14v1h1v1h1v9h-1v1h-1v1H5v-1H4v-1H3V8h1V7h1z" />

			{/* Warm cream CRT shell & top highlight */}
			<rect x="5" y="7" width="14" height="11" fill="#fff3d9" />
			<rect x="6" y="7" width="12" height="1" fill="#fffef2" />
			<rect x="5" y="17" width="14" height="1" fill="#e5d4b7" />

			{/* Recessed dark CRT screen */}
			<rect x="6" y="9" width="12" height="7" fill="#202034" />

			{/* Glowing terminal mint `>_` prompt inside screen */}
			<rect x="8" y="10" width="1" height="1" fill={eyes} />
			<rect x="9" y="11" width="1" height="1" fill={eyes} />
			<rect x="10" y="12" width="1" height="1" fill={eyes} />
			<rect x="9" y="13" width="1" height="1" fill={eyes} />
			<rect x="8" y="14" width="1" height="1" fill={eyes} />
			<rect x="12" y="14" width="4" height="1" fill={eyes} />

			{/* Fluttering terracotta scarf below monitor */}
			<rect x="6" y="19" width="12" height="2" fill={accent} />
			<rect x="15" y="20" width="5" height="2" fill={accent} />
			<rect x="18" y="21" width="3" height="1" fill="#cc4230" />
			<rect x="8" y="21" width="8" height="1" fill="#202034" />
		</svg>
	);
}
