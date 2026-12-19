// Layered pixel-art meadow renderer with offscreen static terrain caching.
// Static sky/hills/trees/meadow are cached per (width, height, night) so
// animation frames only redraw lightweight drifting clouds, twinkling stars,
// and swaying wildflowers while respecting prefers-reduced-motion & visibility.

const NIGHT_COLORS: Readonly<Record<string, string>> = {
	"#fff6bc": "#fbf0c1",
	"#ffdf82": "#fffbde",
	"#fffcf0": "#544c88",
	"#91c9ca": "#675898",
	"#5eb3aa": "#41477a",
	"#378f82": "#283b66",
	"#22665d": "#151f40",
	"#3d9971": "#323e69",
	"#31826b": "#23305b",
	"#7dbd68": "#505785",
	"#98d755": "#596393",
	"#bde86f": "#3d527f",
	"#d6ed82": "#536695",
	"#97d45b": "#2f4166",
	"#e3f694": "#7c87ae",
	"#a9db5f": "#546494",
	"#6db543": "#5d7396",
	"#468858": "#25315c",
};

interface SparkleStar {
	x: number;
	y: number;
	phase: number;
}

interface Cloud {
	baseX: number;
	y: number;
	radius: number;
	speed: number;
}

interface Flower {
	x: number;
	y: number;
	color: string;
	phase: number;
}

interface StaticLayerCache {
	key: string;
	width: number;
	height: number;
	night: boolean;
	skyCanvas: HTMLCanvasElement;
	terrainCanvas: HTMLCanvasElement;
	sparkleStars: SparkleStar[];
	clouds: Cloud[];
	flowers: Flower[];
}

const MEADOW_HEIGHT = 128;
const FRAME_INTERVAL_MS = 1000 / 12;
const INITIAL_LOOP_DELAY_MS = 350;
const MAX_CACHED_LAYERS = 4;
const CLOUD_PUFFS: readonly [number, number, number][] = [
	[0, 0, 1],
	[1, -0.5, 1.35],
	[2, 0, 0.9],
	[3, 0.2, 0.55],
];

const staticLayerCache = new Map<string, StaticLayerCache>();
const activeLayerRefs = new Map<StaticLayerCache, number>();

function retainLayer(layer: StaticLayerCache | null): void {
	if (!layer) return;
	activeLayerRefs.set(layer, (activeLayerRefs.get(layer) ?? 0) + 1);
}

function releaseLayer(layer: StaticLayerCache | null): void {
	if (!layer) return;
	const next = (activeLayerRefs.get(layer) ?? 0) - 1;
	if (next > 0) {
		activeLayerRefs.set(layer, next);
	} else {
		activeLayerRefs.delete(layer);
		if (!staticLayerCache.has(layer.key)) {
			layer.skyCanvas.width = 0;
			layer.terrainCanvas.width = 0;
		}
	}
}

function createRng(initialSeed = 143) {
	let seed = initialSeed;
	return {
		next(max: number) {
			seed = (seed * 16807) % 2147483647;
			return Math.floor((seed / 2147483647) * max);
		},
		reset(nextSeed = initialSeed) {
			seed = nextSeed;
		},
	};
}

function resolveColor(color: string, night: boolean): string {
	return night ? (NIGHT_COLORS[color] ?? color) : color;
}

function drawBox(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	width: number,
	height: number,
	color: string,
	night: boolean,
) {
	ctx.fillStyle = resolveColor(color, night);
	ctx.fillRect(Math.round(x), Math.round(y), width, height);
}

function fillDisc(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
	const rx = Math.round(x);
	const ry = Math.round(y);
	for (let i = -radius; i <= radius; i++) {
		const span = Math.round(Math.sqrt(radius * radius - i * i));
		ctx.fillRect(rx - span, ry + i, 2 * span + 1, 1);
	}
}

function drawDisc(
	ctx: CanvasRenderingContext2D,
	x: number,
	y: number,
	radius: number,
	color: string,
	night: boolean,
) {
	ctx.fillStyle = resolveColor(color, night);
	fillDisc(ctx, x, y, radius);
}

function drawCloud(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number) {
	for (const [dx, dy, scale] of CLOUD_PUFFS) {
		fillDisc(ctx, x + dx * radius, y + dy * radius, Math.round(scale * radius));
	}
	const rx = Math.round(x);
	const ry = Math.round(y);
	ctx.fillRect(rx - radius - 4, ry + 2, 5 * radius + 8, 2);
	ctx.fillRect(rx - 2 * radius, ry + 6, 3 * radius, 1);
}

function buildStaticLayer(width: number, height: number, night: boolean): StaticLayerCache {
	const key = `${width}x${height}:${night ? "night" : "day"}`;
	const existing = staticLayerCache.get(key);
	if (existing) {
		// Refresh LRU recency on hit.
		staticLayerCache.delete(key);
		staticLayerCache.set(key, existing);
		return existing;
	}

	const skyCanvas = document.createElement("canvas");
	skyCanvas.width = width;
	skyCanvas.height = height;
	const skyCtx = skyCanvas.getContext("2d", { alpha: false })!;

	const terrainCanvas = document.createElement("canvas");
	terrainCanvas.width = width;
	terrainCanvas.height = height;
	const terrainCtx = terrainCanvas.getContext("2d")!;

	const rng = createRng(143);

	// Sky gradient
	const sky = skyCtx.createLinearGradient(0, 0, 0, 85);
	sky.addColorStop(0, night ? "#191940" : "#8ed3fb");
	sky.addColorStop(1, night ? "#b681ba" : "#fdf7ce");
	skyCtx.fillStyle = sky;
	skyCtx.fillRect(0, 0, width, height);

	// Night stars metadata (static dots painted on sky, only sparkling stars tracked for animation)
	const sparkleStars: SparkleStar[] = [];
	if (night) {
		skyCtx.fillStyle = "#fff5c9";
		for (let i = 0; i < 60; i++) {
			const x = rng.next(width);
			const y = rng.next(60);
			if (i % 9 === 0) {
				sparkleStars.push({ x, y, phase: (i * 0.7) % (Math.PI * 2) });
			}
			skyCtx.fillRect(x, y, 1, 1);
		}
		rng.reset(143);
	}

	// Sun or moon
	drawDisc(skyCtx, width * 0.24, 30, 13, "#fff6bc", night);
	drawDisc(skyCtx, width * 0.24, 30, 11, "#ffdf82", night);

	// Cloud metadata (drifts smoothly behind hills, in front of sky)
	const clouds: Cloud[] = [
		{ baseX: 4, y: 33, radius: 8, speed: 1.4 },
		{ baseX: width * 0.3, y: 41, radius: 4, speed: 0.9 },
		{ baseX: width * 0.68, y: 24, radius: 6, speed: 1.15 },
		{ baseX: width - 18, y: 47, radius: 10, speed: 1.65 },
	];

	// Layered hills (on terrain layer so clouds drift naturally behind hills)
	const hills: readonly [number, string, number][] = [
		[67, "#91c9ca", 0],
		[80, "#5eb3aa", 5],
		[92, "#378f82", 9],
	];
	for (const [baseY, color, offset] of hills) {
		terrainCtx.fillStyle = resolveColor(color, night);
		for (let x = 0; x < width; x += 2) {
			const z =
				Math.round(
					(baseY +
						Math.sin(x * 0.05 + offset) * 7 +
						Math.sin(x * 0.13 + offset) * 2 -
						12 * Math.abs(x / width - 0.5)) /
						2,
				) * 2;
			terrainCtx.fillRect(x, z, 2, 112 - z);
			if (rng.next(4) === 0) {
				terrainCtx.fillRect(x, z - rng.next(4), 2, 5);
			}
		}
	}

	// Pine trees framing left & right edges (batched per-tree by color to minimize fillStyle churn)
	const pineTrunkColor = resolveColor("#385961", night);
	const pineBackColor = resolveColor("#22665d", night);
	const pineLightColor = resolveColor("#3d9971", night);
	const pineShadeColor = resolveColor("#31826b", night);
	const pineTipColor = resolveColor("#7dbd68", night);

	function drawPine(x: number, baseY: number, radius: number) {
		const backRects: [number, number, number, number][] = [];
		const lightRects: [number, number, number, number][] = [];
		const shadeRects: [number, number, number, number][] = [];
		const tipRects: [number, number, number, number][] = [];

		for (let tier = 0; tier < 3; tier++) {
			const rows = Math.round(radius * (0.23 + tier * 0.05));
			const topY = baseY - radius * 2 + tier * radius * 0.43;
			for (let j = 0; j < rows; j++) {
				const half = Math.floor(j * 0.75) + 1;
				const rx = Math.round(x - half);
				const ry = Math.round(topY + j * 2);
				backRects.push([rx, ry, 2 * half + 1, 3]);
				const frontRect: [number, number, number, number] = [rx, ry, half + rng.next(3), 2];
				if (j < rows * 0.7) {
					lightRects.push(frontRect);
				} else {
					shadeRects.push(frontRect);
				}
				if (j % 3 === 0) {
					tipRects.push([rx, ry, 3, 1]);
				}
			}
		}

		terrainCtx.fillStyle = pineTrunkColor;
		terrainCtx.fillRect(Math.round(x - 1), Math.round(baseY - radius), 3, radius);
		terrainCtx.fillStyle = pineBackColor;
		for (const [rx, ry, rw, rh] of backRects) terrainCtx.fillRect(rx, ry, rw, rh);
		terrainCtx.fillStyle = pineLightColor;
		for (const [rx, ry, rw, rh] of lightRects) terrainCtx.fillRect(rx, ry, rw, rh);
		terrainCtx.fillStyle = pineShadeColor;
		for (const [rx, ry, rw, rh] of shadeRects) terrainCtx.fillRect(rx, ry, rw, rh);
		terrainCtx.fillStyle = pineTipColor;
		for (const [rx, ry, rw, rh] of tipRects) terrainCtx.fillRect(rx, ry, rw, rh);
	}

	for (const side of [0, 1]) {
		for (let i = 0; i < 8; i++) {
			drawPine(side ? width - i * 7 : i * 7, 99, 8 + rng.next(10));
		}
		drawPine(side ? width - 24 : 23, 103, 22);
		drawPine(side ? width - 6 : 4, 105, 31);
	}

	// Meadow ground planes
	drawBox(terrainCtx, 0, 99, width, 29, "#98d755", night);
	drawBox(terrainCtx, 0, 103, width, 25, "#bde86f", night);
	drawBox(terrainCtx, 0, 106, width, 3, "#d6ed82", night);

	const grassTones = [
		resolveColor("#97d45b", night),
		resolveColor("#e3f694", night),
		resolveColor("#a9db5f", night),
	] as const;
	const grassBuckets: [number, number, number][][] = [[], [], []];
	for (let i = 0; i < width; i++) {
		const gx = rng.next(width);
		const gy = 99 + rng.next(28);
		const gw = rng.next(5) + 1;
		grassBuckets[rng.next(3)]!.push([gx, gy, gw]);
	}
	for (let tone = 0; tone < grassTones.length; tone++) {
		terrainCtx.fillStyle = grassTones[tone]!;
		for (const [gx, gy, gw] of grassBuckets[tone]!) {
			terrainCtx.fillRect(gx, gy, gw, 1);
		}
	}

	// Grass blades & swaying wildflower metadata
	const flowerColors = ["#fffbe9", "#ff8464", "#ffcf32"] as const;
	const blades: [number, number][] = [];
	const flowers: Flower[] = [];
	for (let i = 0; i < width / 3; i++) {
		const x = rng.next(width);
		const y = 98 + rng.next(29);
		if (Math.abs(x - width / 2) < width * 0.22 && y < 117) continue;

		blades.push([x, y]);

		if (rng.next(3) === 0) {
			flowers.push({
				x,
				y,
				color: flowerColors[rng.next(3)]!,
				phase: (x * 0.17 + y * 0.11) % (Math.PI * 2),
			});
		}
	}
	terrainCtx.fillStyle = resolveColor("#468858", night);
	for (const [bx, by] of blades) {
		terrainCtx.fillRect(bx, by, 1, 4);
	}
	terrainCtx.fillStyle = resolveColor("#6db543", night);
	for (const [bx, by] of blades) {
		terrainCtx.fillRect(bx - 1, by + 2, 3, 1);
	}
	flowers.sort((a, b) => a.color.localeCompare(b.color));

	if (staticLayerCache.size >= MAX_CACHED_LAYERS) {
		const oldestKey = staticLayerCache.keys().next().value;
		if (oldestKey !== undefined) {
			const evicted = staticLayerCache.get(oldestKey);
			staticLayerCache.delete(oldestKey);
			if (evicted && !activeLayerRefs.has(evicted)) {
				evicted.skyCanvas.width = 0;
				evicted.terrainCanvas.width = 0;
			}
		}
	}

	const layer: StaticLayerCache = {
		key,
		width,
		height,
		night,
		skyCanvas,
		terrainCanvas,
		sparkleStars,
		clouds,
		flowers,
	};
	staticLayerCache.set(key, layer);
	return layer;
}

function renderMeadowFrame(
	ctx: CanvasRenderingContext2D,
	layer: StaticLayerCache,
	elapsedSeconds: number,
) {
	const { width, night, skyCanvas, terrainCanvas, sparkleStars, clouds, flowers } = layer;

	// 1. Static sky + sun/moon
	ctx.drawImage(skyCanvas, 0, 0);

	// 2. Twinkling night stars
	if (night && sparkleStars.length > 0) {
		ctx.fillStyle = "#fff5c9";
		for (const star of sparkleStars) {
			const glow = Math.sin(elapsedSeconds * 1.9 + star.phase);
			if (glow > -0.15) {
				ctx.fillRect(star.x - 1, star.y, 3, 1);
				ctx.fillRect(star.x, star.y - 1, 1, 3);
			}
		}
	}

	// 3. Gentle drifting clouds behind hills
	ctx.fillStyle = resolveColor("#fffcf0", night);
	const wrapSpan = width + 72;
	for (const cloud of clouds) {
		const drifted = ((cloud.baseX + 36 + elapsedSeconds * cloud.speed) % wrapSpan) - 36;
		drawCloud(ctx, drifted, cloud.y, cloud.radius);
	}

	// 4. Cached static hills, pines, and meadow terrain
	ctx.drawImage(terrainCanvas, 0, 0);

	// 5. Gently swaying pixel wildflowers (petals batched by color, then centers in one fillStyle)
	let activeFlowerColor = "";
	const flowerPositions: [number, number][] = [];
	for (const flower of flowers) {
		const sway =
			elapsedSeconds === 0 ? 0 : Math.round(Math.sin(elapsedSeconds * 1.5 + flower.phase) * 0.65);
		const fx = flower.x + sway;
		if (flower.color !== activeFlowerColor) {
			activeFlowerColor = flower.color;
			ctx.fillStyle = activeFlowerColor;
		}
		ctx.fillRect(fx - 1, flower.y - 1, 3, 1);
		ctx.fillRect(fx, flower.y - 2, 1, 3);
		flowerPositions.push([fx, flower.y - 1]);
	}
	if (flowerPositions.length > 0) {
		ctx.fillStyle = "#ffb538";
		for (const [fx, fy] of flowerPositions) {
			ctx.fillRect(fx, fy, 1, 1);
		}
	}
}

function computeCanvasWidth(cssWidth: number, cssHeight: number): number {
	if (!cssWidth || !cssHeight) return 0;
	return Math.round((MEADOW_HEIGHT * cssWidth) / cssHeight);
}

export interface MeadowAnimatorOptions {
	night: boolean;
	reducedMotion?: boolean;
	paused?: boolean;
}

export interface MeadowAnimator {
	start(): void;
	setNight(night: boolean): void;
	setPaused(paused: boolean): void;
	setReducedMotion(reducedMotion: boolean): void;
	destroy(): void;
}

/**
 * Animated meadow controller with offscreen terrain caching, IntersectionObserver
 * offscreen pausing, tab visibility pausing, and prefers-reduced-motion support.
 */
export function createMeadowAnimator(
	meadow: HTMLCanvasElement,
	options: MeadowAnimatorOptions,
): MeadowAnimator {
	const ctx = meadow.getContext("2d", { alpha: false });
	let night = options.night;
	let reducedMotion = options.reducedMotion ?? false;
	let paused = options.paused ?? false;
	let visible = true;
	let running = false;
	let loopArmed = false;
	let rafId = 0;
	let frameTimerId = 0;
	let fallbackRafId = 0;
	let startDelayId = 0;
	let lastFrameTime = 0;
	let elapsedSeconds = 0;
	let observedWidth = 0;
	let observedHeight = 0;
	let currentLayer: StaticLayerCache | null = null;

	function setCurrentLayer(nextLayer: StaticLayerCache | null) {
		if (currentLayer === nextLayer) return;
		retainLayer(nextLayer);
		releaseLayer(currentLayer);
		currentLayer = nextLayer;
	}

	function syncSize(cssWidth?: number, cssHeight?: number): StaticLayerCache | null {
		if (!ctx) return null;
		const nextCssWidth = cssWidth ?? (observedWidth || meadow.clientWidth);
		const nextCssHeight = cssHeight ?? (observedHeight || meadow.clientHeight);
		const width = computeCanvasWidth(nextCssWidth, nextCssHeight);
		if (!width) return null;

		if (!observedWidth && !observedHeight) {
			observedWidth = nextCssWidth;
			observedHeight = nextCssHeight;
		}
		if (meadow.width !== width || meadow.height !== MEADOW_HEIGHT) {
			meadow.width = width;
			meadow.height = MEADOW_HEIGHT;
		}
		if (currentLayer && currentLayer.width === width && currentLayer.night === night) {
			return currentLayer;
		}
		setCurrentLayer(buildStaticLayer(width, MEADOW_HEIGHT, night));
		return currentLayer;
	}

	function drawNow(seconds: number) {
		if (!ctx || !currentLayer) return;
		renderMeadowFrame(ctx, currentLayer, seconds);
	}

	function shouldAnimate() {
		return (
			running && !reducedMotion && !paused && visible && !document.hidden && currentLayer !== null
		);
	}

	function cancelLoop() {
		if (startDelayId) {
			window.clearTimeout(startDelayId);
			startDelayId = 0;
		}
		if (frameTimerId) {
			window.clearTimeout(frameTimerId);
			frameTimerId = 0;
		}
		if (rafId) {
			window.cancelAnimationFrame(rafId);
			rafId = 0;
		}
		if (fallbackRafId) {
			window.cancelAnimationFrame(fallbackRafId);
			fallbackRafId = 0;
		}
	}

	function scheduleNextFrame() {
		if (!shouldAnimate() || rafId || frameTimerId) return;
		frameTimerId = window.setTimeout(() => {
			frameTimerId = 0;
			if (!shouldAnimate() || rafId) return;
			rafId = window.requestAnimationFrame(tick);
		}, FRAME_INTERVAL_MS);
	}

	function tick(now: number) {
		rafId = 0;
		if (!shouldAnimate()) return;

		const delta = lastFrameTime ? Math.min((now - lastFrameTime) / 1000, 0.25) : 0;
		lastFrameTime = now;
		elapsedSeconds += delta;
		drawNow(elapsedSeconds);
		scheduleNextFrame();
	}

	function syncLoop() {
		if (shouldAnimate()) {
			if (!loopArmed) {
				if (!startDelayId) {
					startDelayId = window.setTimeout(() => {
						startDelayId = 0;
						loopArmed = true;
						if (shouldAnimate() && !rafId && !frameTimerId) {
							lastFrameTime = 0;
							rafId = window.requestAnimationFrame(tick);
						}
					}, INITIAL_LOOP_DELAY_MS);
				}
				return;
			}
			if (!rafId && !frameTimerId) {
				lastFrameTime = 0;
				rafId = window.requestAnimationFrame(tick);
			}
		} else {
			cancelLoop();
		}
	}

	function handleVisibilityChange() {
		syncLoop();
	}

	const resizeObserver =
		typeof ResizeObserver !== "undefined"
			? new ResizeObserver((entries) => {
					const entry = entries[entries.length - 1];
					if (!entry) return;
					const { width, height } = entry.contentRect;
					if (!width || !height) return;
					observedWidth = width;
					observedHeight = height;
					syncSize(width, height);
					if (running) {
						drawNow(reducedMotion ? 0 : elapsedSeconds);
						syncLoop();
					}
				})
			: null;

	const intersectionObserver =
		typeof IntersectionObserver !== "undefined"
			? new IntersectionObserver((entries) => {
					const entry = entries[entries.length - 1];
					if (!entry) return;
					visible = entry.isIntersecting;
					syncLoop();
				})
			: null;

	resizeObserver?.observe(meadow);
	intersectionObserver?.observe(meadow);
	document.addEventListener("visibilitychange", handleVisibilityChange);

	return {
		start() {
			running = true;
			if (currentLayer) {
				drawNow(reducedMotion ? 0 : elapsedSeconds);
				syncLoop();
			} else if (observedWidth && observedHeight) {
				syncSize(observedWidth, observedHeight);
				drawNow(reducedMotion ? 0 : elapsedSeconds);
				syncLoop();
			} else if (!resizeObserver && !fallbackRafId) {
				fallbackRafId = window.requestAnimationFrame(() => {
					fallbackRafId = 0;
					if (!running) return;
					syncSize();
					drawNow(reducedMotion ? 0 : elapsedSeconds);
					syncLoop();
				});
			}
		},
		setNight(nextNight: boolean) {
			if (night === nextNight) return;
			night = nextNight;
			setCurrentLayer(null);
			if (observedWidth && observedHeight) {
				syncSize(observedWidth, observedHeight);
			} else if (!resizeObserver) {
				syncSize();
			}
			if (running && currentLayer) {
				drawNow(reducedMotion ? 0 : elapsedSeconds);
				syncLoop();
			}
		},
		setPaused(nextPaused: boolean) {
			if (paused === nextPaused) return;
			paused = nextPaused;
			syncLoop();
		},
		setReducedMotion(nextReduced: boolean) {
			if (reducedMotion === nextReduced) return;
			reducedMotion = nextReduced;
			if (reducedMotion && currentLayer) {
				drawNow(0);
			}
			syncLoop();
		},
		destroy() {
			running = false;
			setCurrentLayer(null);
			cancelLoop();
			resizeObserver?.disconnect();
			intersectionObserver?.disconnect();
			document.removeEventListener("visibilitychange", handleVisibilityChange);
		},
	};
}
