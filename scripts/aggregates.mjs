const PIXEL_STRING = /"([ksbwhypradcovmgtlu./]{4,})"/g;

function compressPatterns(source) {
	return source.replace(PIXEL_STRING, (match, inner, offset) => {
		// A pattern sliced before drawing needs its original column offsets.
		const end = source.indexOf("\n", offset + match.length);
		const rest = source.slice(offset + match.length, end === -1 ? undefined : end);
		if (/\.(?:slice|split|reverse)\s*\(/.test(rest)) return match;
		const trimmed = inner.includes("/") ? inner.replace(/\.+(?=\/|$)/g, "") : inner;
		const rled = trimmed.replace(/([ksbwhypradcovmgtlu.])\1{3,}/g, (run, ch) => ch + run.length);
		return `"${rled}"`;
	});
}

// Serialize self-contained callbacks at build time. The browser receives plain
// JavaScript functions, with one binding per distinct lift across source modules.
export function prepare(bots) {
	const lifts = new Map();
	// Group correlated values (behavior, palette and copy) for gzip.
	const fields = [
		"hello",
		"tap",
		"badge",
		"accent",
		"eyes",
		"shade",
		"personality",
		"name",
		"signature",
		"trait",
		"actions",
	];
	const math = new Set();
	const rows = bots.map(({ profile, head, animate }) => {
		const { lift, ...values } = profile;
		const id = profile.name.toLowerCase();
		if (!/^[a-z]+$/.test(id)) throw new Error("Invalid companion ID: " + id);
		if (
			Object.keys(values).length !== fields.length ||
			fields.some((key) => typeof values[key] !== "string")
		) {
			throw new Error("Unexpected profile fields for " + id);
		}
		const motion = lift?.toString();
		if (motion && !lifts.has(motion)) lifts.set(motion, "lift" + lifts.size);
		// A consistent argument order lets the minifier reuse local names.
		const signature = compressPatterns(animate.toString().replaceAll("\r\n", "\n"))
			.replace(/^animate\(\{[\w,\s]+\}\)/, "animate({f,pulse,beat,put,part})")
			.replace(/\bMath\.(floor|round|sin|abs|max|min|PI|cos)\b/g, (_, op) => {
				math.add(op);
				return "math_" + op;
			});
		if (!signature.startsWith("animate(")) throw new Error("Expected animate method for " + id);
		const shell = head.shell === "round" || head.shell === 1 ? 1 : undefined;
		return {
			id: id === "void" ? "voidBot" : id,
			values,
			lift: lifts.get(motion),
			head: compressPatterns(JSON.stringify({ ...head, shell })),
			signature,
		};
	});
	const helpers = Array.from(lifts, ([source, id]) => `const ${id}=${source};`).join("\n");
	const aliases = Array.from(math, (op) => `const math_${op}=Math.${op};`).join("\n");
	return { helpers: helpers + aliases, fields, rows };
}

function separatorFor(fields, rows) {
	const separator = [",", "|", "~", "\x1f"].find((delimiter) =>
		rows.every(({ values }) => fields.every((key) => !values[key].includes(delimiter))),
	);
	if (!separator) throw new Error("No unambiguous profile separator");
	return separator;
}

// Keep the palette lossless and local to each export. A catalog-wide lookup
// table would pull other characters' colors into single-character bundles.
function profileSource(fields, rows) {
	const separator = separatorFor(fields, rows);
	const colors = ["accent", "eyes", "shade"];
	const columns = fields.flatMap((key) =>
		key === "accent" ? ["palette"] : colors.includes(key) ? [] : [key],
	);
	const items = rows.map(({ values, lift, id }) => {
		const palette = colors
			.map((key) => {
				if (!/^#[\da-f]{6}$/i.test(values[key])) throw new Error("Unexpected palette for " + id);
				return values[key].slice(1);
			})
			.join("");
		const parts = columns.map((key) => (key === "palette" ? palette : values[key]));
		return JSON.stringify(parts.join(separator)) + (lift ? "," + lift : "");
	});
	const helper = `function profile(text,lift){
		const [${columns}]=text.split(${JSON.stringify(separator)});
		const [${colors}]=palette.match(/.{6}/g).map(c=>"#"+c);
		return {${fields},...(lift && {lift})};
	}`;
	return { helper, items };
}

function profileRows(fields, rows) {
	const profiles = rows.map(({ values, lift }) => {
		const items = fields.map((key) => JSON.stringify(values[key]));
		if (lift) items.push(lift);
		return "[" + items.join(",") + "]";
	});
	return `const bots=[${profiles}].map(([${fields},lift],i)=>({
		profile:{${fields},...(lift && {lift})},head:heads[i],animate:animations[i]
	}));`;
}

// Registration always consumes every row. Group like strings within gzip's
// window and split once per field, without touching the drawing loop.
function profileColumns(fields, rows) {
	const separator = separatorFor(fields, rows);
	const columns = fields.map((key) => {
		const text = rows.map(({ values }) => values[key]).join(separator);
		return `${key}List=${JSON.stringify(text)}.split(${JSON.stringify(separator)})`;
	});
	const properties = fields.map((key) => `${key}:${key}List[i]`);
	return `const ${columns},lifts=[${rows.map((row) => row.lift)}];
		const bots=heads.map((head,i)=>({
			profile:{${properties},...(lifts[i] && {lift:lifts[i]})},head,animate:animations[i]
		}));`;
}

export function packSource({ helpers, fields, rows }, columnar = false) {
	const animations = rows.map(({ signature }) => signature.replace(/^animate/, "function"));
	return `
  ${helpers}
  const heads=[${rows.map((r) => r.head)}];
  const animations=[${animations}];
  ${columnar ? profileColumns(fields, rows) : profileRows(fields, rows)}
  const key=Symbol.for("nomibot.registry");
  const register=globalThis[key];
  if(typeof register==="function") register(bots);
  else globalThis[key]=(register||[]).concat(bots);
 `;
}

function voidAlias(rows) {
	return rows.some(({ id }) => id === "voidBot") ? "export { voidBot as void };" : "";
}

// Group similarly sized sprites. Individual exports retain only their own
// profile call and artwork, even when consumers bundle a single character.
export function namedSource({ helpers, fields, rows }) {
	const weight = (row) => row.head.length + 2 * row.signature.length;
	const sorted = rows.toSorted((a, b) => weight(a) - weight(b));
	const { helper, items } = profileSource(fields, sorted);
	const profiles = items.map((item, i) => `const p${i}=profile(${item});`);
	const definitions = sorted.map(
		({ id, head, signature }, i) => `${id}={profile:p${i},head:${head},${signature}}`,
	);
	return `${helpers}
 ${helper}
 ${profiles.join("\n")}
 export const ${definitions.join(",\n")};
 ${voidAlias(rows)}`;
}

// Whitespace minification strips pure annotations. Restore them only on
// the generated top-level calls, before the first exported definition.
export function annotateProfiles(code, count) {
	const end = code.indexOf("export const ");
	const prefix = code.slice(0, end);
	const calls = /=(\w+)\("/g;
	if (end < 0 || prefix.match(calls)?.length !== count)
		throw new Error("Unexpected profile output");
	return prefix.replace(calls, '=/*@__PURE__*/$1("') + code.slice(end);
}

export function namedTypes({ rows }, runtime = "./index.js") {
	return [
		`import type { NomiBotDefinition } from "${runtime}";`,
		"",
		...rows.map(({ id }) => "export declare const " + id + ": NomiBotDefinition;"),
		voidAlias(rows),
		"",
	].join("\n");
}
