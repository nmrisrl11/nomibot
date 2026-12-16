import { useState } from "react";
import { StarIcon, ArrowLeftIcon } from "lucide-react";
import { roster, read, remember } from "@/lib/bot";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { Portrait } from "./stage";
const key = "nomibot.gallery.stars";
function saved(): string[] {
	try {
		const list = JSON.parse(read(key) ?? "[]");
		return roster
			.slice(1)
			.map((c) => c.name)
			.filter((n) => Array.isArray(list) && list.includes(n));
	} catch {
		return [];
	}
}
export function Gallery() {
	const [stars, setStars] = useState(saved),
		[only, setOnly] = useState(false),
		[credit, setCredit] = useState(false),
		[frame, setFrame] = useState(0);
	return (
		<main className="gallery">
			<a
				href={location.pathname + location.search}
				className="inline-flex items-center gap-2 text-sm"
			>
				<ArrowLeftIcon size={16} /> Playground
			</a>
			<h1>Visitor gallery</h1>
			<p>From Nomer’s visitor lobby to your footer. Select a name to play.</p>
			<div className="my-6 flex flex-wrap items-center gap-5 text-sm">
				<NativeSelect
					value={frame}
					onChange={(e) => setFrame(Number(e.target.value))}
					aria-label="Expression"
				>
					{["Default", "Blink", "Happy", "Signature"].map((n, i) => (
						<NativeSelectOption key={n} value={i}>
							{n}
						</NativeSelectOption>
					))}
				</NativeSelect>
				<label>
					<Switch checked={credit} onCheckedChange={setCredit} />
					Show credit
				</label>
				<label>
					<Switch checked={only} onCheckedChange={setOnly} />
					Favorites ({stars.length})
				</label>
			</div>
			{only && !stars.length && (
				<p>
					Star a companion to save it here. <button onClick={() => setOnly(false)}>Show all</button>
				</p>
			)}
			<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
				{roster.slice(1).map((who) => {
					const favorite = stars.includes(who.name);
					if (only && !favorite) return null;
					return (
						<article key={who.id}>
							<div className="mb-3 flex items-center justify-between">
								<div>
									<h2>
										<a href={"?character=" + who.id}>{who.name}</a>
									</h2>
									<p>
										{who.personality} · {who.signature}
									</p>
								</div>
								<button
									className="p-2"
									aria-label={"Star " + who.name}
									aria-pressed={favorite}
									onClick={() => {
										const next = favorite
											? stars.filter((x) => x !== who.name)
											: [...stars, who.name];
										setStars(next);
										remember(key, JSON.stringify(next));
									}}
								>
									<StarIcon size={18} fill={favorite ? "#ffbc55" : "none"} />
								</button>
							</div>
							{["light", "dark"].map((theme) => (
								<div className={"sample " + theme} key={theme}>
									<span className="original">
										<img
											src={"originals/" + who.id + ".webp"}
											alt={who.name + " original"}
											style={{
												transform:
													"translate(" +
													-36 * (frame % 2) +
													"px," +
													-36 * Math.floor(frame / 2) +
													"px)",
											}}
										/>
									</span>
									{credit && (
										<span>
											Created by <strong>Nomer</strong>
										</span>
									)}
									<Portrait who={who} frame={frame} />
								</div>
							))}
						</article>
					);
				})}
			</div>
		</main>
	);
}
