// Draw once on a small grid. Resizing changes the horizon width, never the robot.
export function landscape(meadow: HTMLCanvasElement, night: boolean) {
	const nightColors: Record<string, string> = {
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
	const ctx = meadow.getContext("2d")!;
	if (!meadow.clientHeight) return;
	const h = 128,
		w = Math.round((h * meadow.clientWidth) / meadow.clientHeight);
	if (!w) return;
	meadow.width = w;
	meadow.height = h;
	let seed = 143;
	function rand(n: number) {
		seed = (seed * 16807) % 2147483647;
		return Math.floor((seed / 2147483647) * n);
	}
	function box(x: number, y: number, a: number, b: number, c: string) {
		ctx.fillStyle = night ? (nightColors[c] ?? c) : c;
		ctx.fillRect(Math.round(x), Math.round(y), a, b);
	}
	function disc(x: number, y: number, r: number, c: string) {
		for (let i = -r; i <= r; i++) {
			const a = Math.round(Math.sqrt(r * r - i * i));
			box(x - a, y + i, 2 * a + 1, 1, c);
		}
	}
	const sky = ctx.createLinearGradient(0, 0, 0, 85);
	sky.addColorStop(0, night ? "#191940" : "#8ed3fb");
	sky.addColorStop(1, night ? "#b681ba" : "#fdf7ce");
	ctx.fillStyle = sky;
	ctx.fillRect(0, 0, w, h);
	if (night) {
		for (let i = 0; i < 60; i++) {
			const x = rand(w),
				y = rand(60);
			box(x, y, 1, 1, "#fff5c9");
			if (i % 9 === 0) {
				box(x - 1, y, 3, 1, "#fff5c9");
				box(x, y - 1, 1, 3, "#fff5c9");
			}
		}
		seed = 143;
	}
	disc(w * 0.24, 30, 13, "#fff6bc");
	disc(w * 0.24, 30, 11, "#ffdf82");
	function cloud(x: number, y: number, r: number) {
		for (const [dx, dy, k] of [
			[0, 0, 1],
			[1, -0.5, 1.35],
			[2, 0, 0.9],
			[3, 0.2, 0.55],
		])
			disc(x + dx * r, y + dy * r, Math.round(k * r), "#fffcf0");
		box(x - r - 4, y + 2, 5 * r + 8, 2, "#fffcf0");
		box(x - 2 * r, y + 6, 3 * r, 1, "#fffcf0");
	}
	cloud(4, 33, 8);
	cloud(w * 0.3, 41, 4);
	cloud(w * 0.68, 24, 6);
	cloud(w - 18, 47, 10);
	for (const [y, c, d] of [
		[67, "#91c9ca", 0],
		[80, "#5eb3aa", 5],
		[92, "#378f82", 9],
	] as const) {
		for (let x = 0; x < w; x += 2) {
			const z =
				Math.round(
					(y +
						Math.sin(x * 0.05 + d) * 7 +
						Math.sin(x * 0.13 + d) * 2 -
						12 * Math.abs(x / w - 0.5)) /
						2,
				) * 2;
			box(x, z, 2, 112 - z, c);
			if (rand(4) === 0) box(x, z - rand(4), 2, 5, c);
		}
	}
	function pine(x: number, b: number, r: number) {
		box(x - 1, b - r, 3, r, "#385961");
		for (let i = 0; i < 3; i++) {
			const k = Math.round(r * (0.23 + i * 0.05)),
				y = b - r * 2 + i * r * 0.43;
			for (let j = 0; j < k; j++) {
				const a = Math.floor(j * 0.75) + 1;
				box(x - a, y + j * 2, 2 * a + 1, 3, "#22665d");
				box(x - a, y + j * 2, a + rand(3), 2, j < k * 0.7 ? "#3d9971" : "#31826b");
				if (j % 3 === 0) box(x - a, y + j * 2, 3, 1, "#7dbd68");
			}
		}
	}
	for (const side of [0, 1]) {
		for (let i = 0; i < 8; i++) pine(side ? w - i * 7 : i * 7, 99, 8 + rand(10));
		pine(side ? w - 24 : 23, 103, 22);
		pine(side ? w - 6 : 4, 105, 31);
	}
	box(0, 99, w, 29, "#98d755");
	box(0, 103, w, 25, "#bde86f");
	box(0, 106, w, 3, "#d6ed82");
	for (let i = 0; i < w; i++)
		box(rand(w), 99 + rand(28), rand(5) + 1, 1, ["#97d45b", "#e3f694", "#a9db5f"][rand(3)]);
	for (let i = 0; i < w / 3; i++) {
		const x = rand(w),
			y = 98 + rand(29);
		if (Math.abs(x - w / 2) < w * 0.22 && y < 117) continue;
		box(x, y, 1, 4, "#468858");
		box(x - 1, y + 2, 3, 1, "#6db543");
		if (rand(3) === 0) {
			const c = ["#fffbe9", "#ff8464", "#ffcf32"][rand(3)];
			box(x - 1, y - 1, 3, 1, c);
			box(x, y - 2, 1, 3, c);
			box(x, y - 1, 1, 1, "#ffb538");
		}
	}
}
