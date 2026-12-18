import { character } from "../shared/character.js";

export const dinosaurs = [
	character({
		name: "Rexel",
		trait: "Tyrannosaurus rex",
		personality: "Boisterous",
		signature: "Thunderjaw",
		colors: "ef6545 9d3644 ffd466",
		face: 4,
		actions: "proud shake hop",
		tap: "excited",
		badge: "yrry/.yy.",
		design: "Red snout, ivory teeth and tiny arms",
		motion: "Opens its jaws and sends out two roar waves",
		moving: 0,
		gear: [
			[
				6,
				5,
				"...kkkkkkk/..khaaaaaa/.kaakaaaaa/kaaaaaaaka/kddddddddd/kkkkkkkkkk/.kwk.kwk.k/..k...k",
				true,
			],
			[5, 21, ".kkk/kaak/kwwk", true],
		],
		animate({ f, pulse, put, part }) {
			part(0, -pulse);
			for (let i = 0; i < 2; i++) {
				const t = (f + 10 * i) % 20;
				put(5 - Math.floor(t / 4), 10, t < 9 ? "y/.y/y" : "y/.y/..y/.y/y", true);
			}
		},
	}),
	character({
		name: "Triro",
		trait: "Triceratops",
		personality: "Protective",
		signature: "Three point guard",
		colors: "35c9b2 207d82 ffe58a",
		face: 2,
		actions: "catch proud nod",
		tap: "wave",
		badge: "y..y/.yy.",
		design: "Turquoise frill and three gold horns",
		motion: "Dips its horns and braces behind its frill",
		moving: 0,
		gear: [
			[
				4,
				1,
				"....k/...kyk/...khyk/..kkhyk.kkk/.kaaaykkaaa/khaaaahaaaaa/kaaadaaaaaky/kdaaaaaaaaky/kdaaaaaaaaky/.kdaaaaadddd/..kkkkkkkkkk",
				true,
			],
			[14, 9, ".kk/khyk/kyyk/kddk"],
		],
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(14, 8 + Math.floor(pulse / 2), ".kk/khyk/kyyk/kddk");
			if (pulse > 2) put(3, 16 + beat, "yh/yy/yy/yh", true);
		},
	}),
	character({
		name: "Stegga",
		trait: "Stegosaurus",
		personality: "Easygoing",
		signature: "Sunset relay",
		colors: "82b958 416846 fff6ab",
		face: 8,
		actions: "nap stretch walk",
		tap: "love",
		badge: "oyoy/yyyy",
		design: "Moss hood with a sawtooth row of sunset plates",
		motion: "Lights the plates in sequence",
		gear: [
			[
				5,
				3,
				"........kk/.......kyyk/..kk..kooyk/.kyyk.kooork/kyoorkkorrrk/korrkkkrrrkk/.kkkaaaaaaa/.kdaaaaaaaa/..kdddddddd",
				true,
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 4; i++) {
				const t = f - i * 8;
				if (t < 0 || t > 13) continue;
				const x = [6, 12, 17, 23][i],
					y = i === 0 || i === 3 ? 6 : 3;
				put(x, y, t < 9 ? ".h/yhy/yyy/ooo" : ".y/oyo/ooo");
				if (t > 2 && t < 10) put(x, y - 3, ".y/yhy/.y");
			}
		},
	}),
	character({
		name: "Mace",
		trait: "Ankylosaurus",
		personality: "Stubborn",
		signature: "Clubquake",
		colors: "d7954a 875037 9cffff",
		face: 0,
		actions: "sit shake proud",
		tap: "wink",
		badge: "krrk/oyyo",
		design: "Bronze armor with a heavy side club",
		motion: "Slams the club and raises dust",
		moving: 0,
		gear: [
			[22, 15, ".....kkk/....khyyk/..kkkyaykk/kkaaaydddk/kddkkkddk/.....kkk"],
			[5, 6, ".kk..kkk.kk/kyykkhyykhy/kaaaadaaaaa/.kdddadddda/..kkkkkkkkk", true],
		],
		animate({ f, beat, put, part }) {
			const hit = Math.min(6, Math.max(0, f - 10), 39 - f);
			part(0, hit);
			if (f > 16 && f < 31)
				put(24, 26 - Math.floor((f - 16) / 4), beat ? "t..t.t/.tt" : "..l.l/t...t");
		},
	}),
	character({
		name: "Piperino",
		trait: "Parasaurolophus",
		personality: "Musical",
		signature: "Crest concerto",
		colors: "ff9079 b64562 ffe68b",
		face: 9,
		actions: "dance wave nod",
		tap: "dance",
		badge: "p..p/pppp",
		design: "Swept coral tube crest and a cream throat",
		motion: "Pipes two rising notes from the tip",
		moving: 0,
		gear: [
			[
				4,
				4,
				"kkkkkkkkkk/khhhhhhaaak/.kddddkaaaak/..kkkk.kaaaak/........kaaaakk/.........kaaaadk/..........kkkkk",
			],
			[12, 22, "kwwwwwwk/.kddddk"],
		],
		animate({ f, beat, put, part }) {
			part(beat, 0);
			for (let i = 0; i < 2; i++) {
				const t = (f + i * 10) % 20;
				put(1 + Math.floor(t / 4), 7 - Math.floor(t / 3), i ? ".yy/.y/yy" : ".cc/.c/cc");
			}
		},
	}),
	character({
		name: "Brach",
		trait: "Brachiosaurus",
		personality: "Gentle",
		signature: "Canopy snack",
		colors: "e2b45d 936936 b9ffdc",
		face: 11,
		actions: "look stretch love",
		tap: "love",
		badge: "oorr/rooo",
		design: "Spotted ochre neck with a tiny blunt head",
		motion: "Stretches up to nibble a leaf",
		moving: 0,
		gear: [
			[12, 4, "..kkkkkk/.khaaaka/.kaaaaaak/..kaakkk/..kdak/..kaak/..kadk/..kaak/..kddk"],
			[5, 17, "kaak/kadk/.kk", true],
		],
		animate({ pulse, put, part }) {
			part(0, -pulse);
			put(14, 8, "kaak/kkdk/kaak");
			put(21, 1, pulse === 4 ? "..g/..g" : ".gggg/gglg/gg");
		},
	}),
	character({
		name: "Diplo",
		trait: "Diplodocus",
		personality: "Mischievous",
		signature: "Lasso tail",
		colors: "62b7e9 385499 fff383",
		face: 7,
		actions: "walk shy dance",
		tap: "wink",
		badge: "c..c/.cc.",
		design: "Blue scales with a long tapering tail",
		motion: "Whips the tail around a loop",
		moving: 0,
		gear: [
			[22, 12, ".......k/......ka/......ka/......ka/.....kad/....kad/..kkadd/kaaaad/kddkk"],
			[7, 7, "..kk.kkk/..kakhaa/.kaaaada/kadddaaa/kkkkkkkk", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < 26; i++) {
				const t = i * (0.13 + 0.06 * Math.sin((f * Math.PI) / 19.5));
				const x = 26 - Math.round(4 * Math.cos(t));
				const y = 15 + Math.round(5 * Math.sin(t)) - Math.floor(i / 5);
				put(x, y, i < 12 ? "ka/kd" : "a/k");
			}
		},
	}),
	character({
		name: "Velvi",
		trait: "Velociraptor",
		personality: "Alert",
		signature: "Feather feint",
		colors: "cb774d 7d3946 b6ffbe",
		face: 12,
		actions: "catch look hop",
		tap: "excited",
		badge: "o..o/oooo",
		design: "Russet cheek feathers and curved talons",
		motion: "Darts sideways behind streaks of feathers",
		moving: 0,
		gear: [
			[2, 11, "kk/kwaakk/.khaaakk/..kdaaaa/.kaadddk/..kddkk/....kk", true],
			[6, 21, ".kkk/kwak/kwk/.k", true],
			[11, 7, "..kkk/kkhaak/.kdaakk/..kkddkk"],
		],
		animate({ f, pulse, beat, put, part }) {
			const d = f < 19 ? 1 : -1;
			part(d * Math.floor(pulse / 2), 0);
			put(d === 1 ? 1 : 24, 7 + beat, "oooooo/..ww/oooo");
		},
		lift: (f) => Math.round(2 * Math.abs(Math.sin((f * Math.PI) / 19.5))),
	}),
	character({
		name: "Spindle",
		trait: "Spinosaurus",
		personality: "Patient",
		signature: "Lagoon dip",
		colors: "4299a1 254c73 ffbb62",
		face: 3,
		actions: "sit look catch",
		tap: "shy",
		badge: "ococ/kkkk",
		design: "Striped fan sail and a narrow jaw",
		motion: "Lowers its snout while ripples widen",
		moving: 0,
		gear: [
			[20, 9, "kkkkkkkkkk/khaaaaaaak/kaadaaaakk/kddkkkkkk"],
			[
				5,
				2,
				".......kkkk/....kkkykayk/...kaykykayk/..kkaykykayk/.kaykykykayk/kkaykykykayk/kaaaaaaaaaak/kkdddddddddkk/.kkkkkkkkkkkk",
			],
		],
		animate({ pulse, beat, put, part }) {
			part(0, pulse);
			if (pulse > 1) put(24, 18 + beat, pulse === 4 ? "m....m/.mmmm" : ".mmmm/.h..h");
		},
	}),
	character({
		name: "Carno",
		trait: "Carnotaurus",
		personality: "Competitive",
		signature: "Ember rush",
		colors: "db5042 792f46 fff296",
		face: 4,
		actions: "walk shake catch",
		tap: "excited",
		badge: "krrk/ryyr",
		design: "Black brow horns on ember-red scales",
		motion: "Feints left and lunges right",
		moving: 0,
		gear: [
			[
				5,
				4,
				"kk/kksk/.kssk/..kssk.kkk/...kkkkaaa/..khaaaaaaa/..kaadaaaaa/...kddddddd/....kkkkkkk",
				true,
			],
			[4, 16, ".kk/kdak/.kk", true],
		],
		animate({ f, beat, put, part }) {
			const d =
				f < 12 ? -Math.floor(f / 4) : f < 27 ? Math.min(3, f - 14) : Math.floor((39 - f) / 4);
			part(d, 0);
			if (d) put(d > 0 ? 0 : 26, 14 + beat, d > 0 ? "oo..yy/..ooo" : "yy..oo/..yyy");
		},
	}),
	character({
		name: "Dome",
		trait: "Pachycephalosaurus",
		personality: "Fearless",
		signature: "Star header",
		colors: "b28bdc 674298 ffe785",
		face: 9,
		actions: "hop proud love",
		tap: "excited",
		badge: ".vv./yvvk",
		design: "Lavender dome rimmed with bony studs",
		motion: "Bumps a star into a bouncing arc",
		moving: 1,
		gear: [
			[5, 12, ".kk/kyyk/.kk/kyk", true],
			[
				6,
				5,
				"......kkkk/....kkhhha/...khaaaaa/..khaaaaaa/.kaaaaaaaa/.kaddddddd/kwwkwwkwwk/kkkkkkkkkk",
				true,
			],
		],
		animate({ f, put, part }) {
			const impact = Math.max(0, 3 - Math.abs(f - 13));
			part(0, impact > 1 ? 1 : 0);
			const y = f <= 13 ? Math.floor(f / 4) : Math.round(3 * Math.abs(Math.cos((f - 13) * 0.19)));
			put(6 + Math.floor(f / 2), y, "..y/.yhy/yyhyy/..y");
			if (impact) put(5, 5 - impact, "y/.h/..y", true);
		},
		lift: (f) => (f >= 9 && f <= 16 ? 1 : 0),
	}),
	character({
		name: "Iggy",
		trait: "Iguanodon",
		personality: "Helpful",
		signature: "Thumb salute",
		colors: "9db859 53682e ffe58e",
		face: 11,
		actions: "wave nod love",
		tap: "wave",
		badge: ".oo./owwo",
		design: "Olive beak and paired ivory thumb spikes",
		motion: "Pops both thumbs up with a glint",
		moving: 0,
		gear: [
			[3, 18, "..k/.kwk/.kwk/khaak/kaadkk/.kdddk/..kkk", true],
			[10, 9, ".kkkkkkkkkk/kyyyyyyyyyyk/.kttttttttk/..kkkkkkkk"],
		],
		animate({ pulse, beat, put, part }) {
			part(0, -pulse);
			if (pulse > 2) put(3, 11 + beat, ".h/yhy/.h", true);
		},
	}),
	character({
		name: "Rake",
		trait: "Therizinosaurus",
		personality: "Meticulous",
		signature: "Fern comb",
		colors: "789d93 344f60 ffe7a5",
		face: 2,
		actions: "inspect type nod",
		tap: "wink",
		badge: "w.w./w.w.",
		design: "Shaggy cuffs with long silver claws",
		motion: "Combs three paths through leaves",
		moving: 0,
		gear: [
			[1, 13, "..kakak/.kaaaak/kaaaddk/kwkwkwk/kwkwkw/.w.w.w/.w.w.w/.b.b.b", true],
			[12, 6, "k..kk..k/kaakaaka/.khaaak/.kddadk/..kkkk"],
		],
		animate({ pulse, put, part }) {
			put(0, 23, pulse > 2 ? "g.g.g.g/g.g.g.g" : "ggggggg/glglglg", true);
			part(0, pulse);
		},
	}),
	character({
		name: "Fletch",
		trait: "Microraptor",
		personality: "Acrobatic",
		signature: "Four wing glide",
		colors: "5564a4 2b375d 6af6da",
		face: 13,
		actions: "hop dance stretch",
		tap: "dance",
		badge: "cvvk/kvvc",
		design: "Four iridescent feather fans",
		motion: "Spreads both pairs and glides",
		moving: 0,
		gear: [
			[2, 10, "kk/kmkk/.kvamkk/.kkvvaak/..kmvvak/...kkkk", true],
			[3, 20, "..kkkkk/kkmmvak/.kkvva/.kmvk/.kkk", true],
			[10, 7, "kk.k.k/kvkaka/.kavaa/..kdda", true],
		],
		animate({ pulse, beat, put, part }) {
			part(-Math.floor(pulse / 2), -pulse);
			put(2, 21 + beat, "...mmm/.vvv/mm", true);
		},
		lift: (f) => Math.round(3 * Math.sin((f * Math.PI) / 39)),
	}),
	character({
		name: "Twinny",
		trait: "Dilophosaurus",
		personality: "Expressive",
		signature: "Crest double take",
		colors: "ffb54f af513e abffff",
		face: 6,
		actions: "look shake dance",
		tap: "dance",
		badge: "oyyo/kook",
		design: "Two amber crests edged in charcoal",
		motion: "Turns twice as the two crests flash in turn",
		moving: 0,
		gear: [
			[7, 3, "..kkkk/.khyook/khyyoork/koyyorrk/korrdddk/.kddddk/..kkkk/..kaaaak/..kkkkkk", true],
		],
		animate({ f, beat, put, part }) {
			part(Math.round(2 * Math.sin(f * 0.34)), beat);
			put(beat ? 10 : 19, 4 + (f % 3), ".h/yhy/.h");
		},
	}),
	character({
		name: "Strut",
		trait: "Gallimimus",
		personality: "Impatient",
		signature: "Gravel sprint",
		colors: "e4a76f 975752 fff69c",
		face: 8,
		actions: "walk hop shake",
		tap: "wink",
		badge: "ykyk/oooo",
		design: "Slim beak with a striped runner’s plume",
		motion: "Sprints in place and sprays grit",
		moving: 0,
		gear: [
			[4, 4, "kkyykk/..kkookk/...kkyykk/.....kkookk/.......kkyyk/.........kakk/..........kkkk"],
			[18, 10, "kkkkkkkk/kyyyyyyyk/kddkkkkk"],
		],
		animate({ f, beat, put, part }) {
			part(-beat, beat);
			put(3 + (f % 5), 23 + beat, beat ? "t..l/.tt" : "l.t/..t", true);
			put(beat ? 7 : 20, 26, beat ? "kkkyy" : "yykkk");
		},
		lift: (f) => (f > 0 && f % 6 < 3 ? 1 : 0),
	}),
	character({
		name: "Frill",
		trait: "Styracosaurus",
		personality: "Showy",
		signature: "Frill fireworks",
		colors: "be69ac 713e77 ffd875",
		face: 1,
		actions: "proud dance wave",
		tap: "love",
		badge: "vpvp/pwpp",
		design: "Plum shield with radiating ivory spikes",
		motion: "Fans its spikes into a sunburst",
		moving: 0,
		gear: [
			[
				3,
				3,
				".......k....k/...k...kwk.kw/...kwk.khwkkw/k..khwkkwwkaa/kwkkwwaapaaap/.khwaaaaaappp/..kaaapaaaaap/..kdaaaaaaddd/.kwkdddddddkk/kwk.kkkkkkk",
				true,
			],
			[14, 8, ".kk/.kwk/kwwk/kkkk"],
		],
		animate({ pulse, beat, put, part }) {
			part(0, -Math.floor(pulse / 2));
			put(3 - Math.floor(pulse / 2), 6 + beat, "h/.w/..w/..ya", true);
			put(4, 11 + beat, "yhh/.p/..p", true);
			if (pulse > 1) put(5, 4 - pulse, "y...y/.h...h/..w...w", true);
		},
	}),
	character({
		name: "Amara",
		trait: "Amargasaurus",
		personality: "Thoughtful",
		signature: "Spine tide",
		colors: "70cde5 4365a0 fffde4",
		face: 10,
		actions: "nod look stretch",
		tap: "shy",
		badge: "vcvv/cvcc",
		design: "Twin rows of ice-blue neck spines",
		motion: "Sends a traveling wave along both rows",
		gear: [
			[
				5,
				4,
				".........k/......k..kc/......kc.kc/...k..kc.kc/...kc.kc.kc/k..kc.kc.kc/kc.kc.kc.kc/kcakcakcakc/kdddddddddd",
				true,
			],
		],
		animate({ f, put }) {
			for (let i = 0; i < 4; i++)
				put(5 + 3 * i, 8 - i * 2 + Math.round(Math.sin(f * 0.32 - i)), "h/m/m/a", true);
		},
	}),
	character({
		name: "Crest",
		trait: "Corythosaurus",
		personality: "Dignified",
		signature: "Jade bow",
		colors: "39bd93 226d68 fff4ac",
		face: 5,
		actions: "proud nod wave",
		tap: "wave",
		badge: "oooo/yyyy",
		design: "Rounded jade helmet with a gold band",
		motion: "Bows under a sweeping highlight",
		moving: 1,
		gear: [
			[6, 11, "kk/kyk/kaak/kddk/.kk", true],
			[
				8,
				3,
				".....kkkkk/...kkhaaaakk/..khaaaaaaak/.kaaaaaaaaak/.kaaaaaaaaadk/kaaaaaaaadddk/kyyyyyyyyyyyyk/kkkkkkkkkkkkkk",
			],
		],
		animate({ f, pulse, put, part }) {
			part(0, Math.floor(pulse / 2));
			put(11 + Math.floor(f / 5), 6 + Math.floor(pulse / 2), "..h/.h/h");
		},
	}),
	character({
		name: "Nibble",
		trait: "Psittacosaurus",
		personality: "Inquisitive",
		signature: "Seed splitter",
		colors: "ef9963 99504c bbffdb",
		face: 15,
		actions: "inspect shy catch",
		tap: "love",
		badge: "oyyo/.oo.",
		design: "Parrot beak and ivory cheek tusks",
		motion: "Cracks a seed and scatters the husks",
		moving: 0,
		gear: [
			[12, 9, "..kkkk/.kyyyyk/kyhhyyyk/kyyyyddk/.kydkk/..kk"],
			[4, 15, "...kk/..kwk/.kwhk/kkk", true],
		],
		animate({ f, beat, put, part }) {
			part(0, beat);
			if (f < 17) put(14, 13 - Math.floor(f / 6), "ttt/tyt/.t");
			else put(12 - Math.floor((f - 17) / 3), 12 + Math.floor((f - 17) / 2), "t/.y", true);
		},
	}),
];
