import { character } from "../shared/character.js";
export const mythology = [
	character({
		name: "Mino",
		trait: "Minotaur",
		personality: "Obstinate",
		signature: "Labyrinth run",
		colors: "dd8555 88394b ffd765",
		face: 4,
		actions: "proud shake walk",
		tap: "excited",
		badge: "y..y/oyyo",
		design: "Bronze bull horns and a square maze",
		motion: "A gold spark races through three maze turns",
		gear: [
			[2, 1, "/.kk/.kyk/.kyyk/..kyyk/...kyykk/....kkkk/", true],
			[
				9,
				2,
				"/.kkkkkkkkkkkk/.kttttttttttk/.ktkkkkkkkktk/.ktktk..kktkk/.ktktkkktkttk/.ktktktttkktk/.ktkkkkkkkkkk/.kaaaaaaaaaak/..kkkkkkkkkk",
			],
			[4, 11, "..kk/.kayk/kaytk/.kytk/..kk", true],
		],
		animate({ f, put }) {
			const n = f % 19;
			put(10, 2, "y".repeat(2 + Math.floor(n / 2)));
			put(11 + Math.min(8, n, 18 - n), n < 9 ? 4 : n < 12 ? 4 + n - 8 : 8, ".y/yhy/.y");
		},
	}),
	character({
		name: "Garu",
		trait: "Garuda",
		personality: "Valiant",
		signature: "Sunwing ascent",
		colors: "f6bc43 b45a34 fff8c6",
		face: 2,
		actions: "stretch proud hop",
		tap: "wave",
		lift: (f) => Math.round(2 * Math.sin((f * Math.PI) / 39)),
		badge: ".yy./yyyo",
		design: "Gold hooked beak and crimson pinions",
		motion: "Fans its feathers as a sun disk rises",
		gear: [
			[1, 9, ".kk/krrkk/.koyrkk/..koyrrk/...kyyrrk/...korrak/....kyrrk/.....kkk", true],
			[12, 9, "/.kkkkk/.kyyyk/..kyk/...k/"],
			[3, 13, ".kk/kyyk/.kryk/.koyyk/..krrk/...kk", true],
		],
		moving: 0,
		animate({ pulse, put, part }) {
			part(0, -pulse);
			put(12, 6 - pulse, "..yyy/.yyhyy/yyhhyyy/yyyyyyy/.yyyyy/..yyy");
		},
	}),
	character({
		name: "Anu",
		trait: "Anubis",
		personality: "Watchful",
		signature: "Feather weighing",
		colors: "6297af 365669 f6ceff",
		face: 6,
		actions: "inspect nod sit",
		tap: "shy",
		badge: "yoyo/oyoy",
		design: "Tall jackal ears with gold bands",
		motion: "Balances a heart against a feather",
		gear: [
			[5, 0, "/.kk/.kak/.kaak/.kayk/.kaayk/.kddak/.kyyyk/.kdddk/.kaadk/.kkkkk/", true],
			[10, 8, ".kkkkkkkkkk/kyyyyyyyyyyk/ktttkyyktttk/.kkk.kk.kkk"],
			[4, 13, ".kk/kuyk/kyuk/kuyk/kyuk/kuyk/kyuk/.kk", true],
		],
		animate({ f, put }) {
			const d = Math.round(3 * Math.sin(f * 0.22));
			put(1, 13 + d, "p.p/ppp/.p");
			put(27, 13 - d, "..w/.ww/ww/w");
			put(1, 17 + d, "yyyy");
			put(27, 17 - d, "yyyy");
		},
	}),
	character({
		name: "Ari",
		trait: "Ariadne",
		personality: "Resourceful",
		signature: "Thread of return",
		colors: "ef5e73 923358 ffe78d",
		face: 9,
		actions: "look wave catch",
		tap: "love",
		badge: "yyy./..yy",
		design: "Crimson spool and winding gold path",
		motion: "Unwinds a red thread and reels it home",
		gear: [
			[5, 2, ".kkkkkkk/kyyyyyyyk/.krrrrrk/.krprrrk/.krrrrrk/.krprrrk/.krrrrrk/kyyyyyyyk/.kkkkkkk"],
			[13, 4, ".kkkkkkkkkkkk/kyyyyyyyyyyyyk/kykkykkykkykyk/kyyyyyyyyyyyyk/.kkkkkkkkkkkk"],
			[5, 10, ".kkk/krrrk/kryrk/.krrk/.kprk/..kk", true],
		],
		animate({ f, pulse, put }) {
			for (let i = 0; i < 4 * pulse; i++)
				put(10 + i, 6 + Math.round(2 * Math.sin(i * 0.6 + f * 0.18)), "pr/rr");
		},
	}),
	character({
		name: "Medra",
		trait: "Medusa",
		personality: "Defiant",
		signature: "Serpent chorus",
		colors: "57bf87 206854 fff597",
		face: 0,
		actions: "look shake proud",
		tap: "wink",
		badge: "y..y/.yy.",
		design: "Emerald snake heads above a stone brow",
		motion: "Three snakes sway and flick their tongues in turn",
		gear: [
			[4, 5, "..kkk/.kgggk/kgkggk/.kggk/..kgk/..kggk/...kgk/....k", true],
			[12, 1, "/..kkkk/.kghggk/.kgkkgk/..kggk/..kggk/..kggk/..kggk/..kggk/..kggk/...kk"],
			[3, 9, ".kkk/kgggk/kgkyk/.kggk/.kggk/kggk/.kk", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) {
				const x = 5 + i * 9 + Math.round(Math.sin(f * 0.35 + i));
				put(x, i === 1 ? 1 : 5, "gggg/gkyk");
				if (Math.floor(f / 4) % 3 === i) put(x - 1, i === 1 ? 3 : 7, "p/p.p");
			}
		},
	}),
	character({
		name: "Kerbo",
		trait: "Cerberus",
		personality: "Loyal",
		signature: "Triple bark",
		colors: "dd8555 88394b ffd765",
		face: 3,
		actions: "shake proud catch",
		tap: "excited",
		lift: (f) => (f > 18 && f < 32 ? 1 : 0),
		badge: "yyyy/y..y",
		design: "Two coal pups flanking a copper collar",
		motion: "Side muzzles trade barks before a central howl",
		gear: [
			[0, 8, "/.k...k/.kk.kk/.ksksk/.kykyk/.ksssk/.kkkkk/", true],
			[7, 11, ".kkkkkkkkkkkkkkkk/ktyytyytyytyytyytk/.kkkkkkkkkkkkkkkk"],
			[3, 12, ".kkkk/ktttyk/.kktyk/..kttk/...kk", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(0, beat);
			put(1, 5 + (f % 5), "y/.y/y", true);
			put(1, 15, beat ? "www/rrr/kkk" : "kkk/ww", false);
			put(28, 15, beat ? "kkk/ww" : "www/rrr/kkk");
			if (f > 18) put(12, 6 - beat, "y..yy..y/.y....y/..yyyy");
		},
	}),
	character({
		name: "Icaro",
		trait: "Icarus",
		personality: "Daring",
		signature: "Waxfall",
		colors: "d9b173 825b4c 8bf6e9",
		face: 10,
		actions: "hop stretch walk",
		tap: "excited",
		lift: (f) => Math.round(3 * Math.sin((f * Math.PI) / 39)),
		badge: ".yy./y..y",
		design: "Ivory flight feathers with honey wax seams",
		motion: "Glides upward as wax drips from the tips",
		gear: [
			[2, 8, "w/ww/whw/wwww/wwhww/.wwwww/..yyww/....yy", true],
			[9, 7, "..kkkkkkkkkk/.kyyyyyyyyyyk/.kyyyyyyyyyyk/..kkkkkkkkkk"],
			[4, 12, "..kk/.kywk/kwwwk/.kwwk/.kwk/..k", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, -pulse);
			put(3 + beat, 11 + (f % 11), "y/y/yy", true);
		},
	}),
	character({
		name: "Pano",
		trait: "Pan",
		personality: "Impish",
		signature: "Reed dance",
		colors: "83ba48 436634 fdffae",
		face: 11,
		actions: "dance wave sit",
		tap: "dance",
		badge: "yy../..yy",
		design: "Uneven bamboo pipes and leaf tips",
		motion: "A puff travels along pipes of different lengths",
		gear: [
			[
				6,
				2,
				"/.kk..kk/.kykkyyk..kk/.ktkkyykkkyyk.kk/.kyktyykkyykkkyyk.kk/.ktkyyyktyykkyykkkyyk/.kyktyyktyyktyykkyyk/.ktktyyktyyktyyktyyk/.kkkkkkkkkkkkkkkkkkk/",
			],
			[4, 7, ".kkk/kgggk/.kgggk/..kggk/...kk", true],
			[5, 10, ".kk/kggk/kgygk/.kggk/..kk", true],
		],
		animate({ f, put }) {
			const i = Math.floor(f / 4) % 6;
			put(7 + i * 3, 1 + i, ".m/mhm/.m/yy");
			put(7 + i * 3, 5 + i, "yy/hh");
		},
	}),
	character({
		name: "Kitsu",
		trait: "Kitsune",
		personality: "Cunning",
		signature: "Foxfire fandango",
		colors: "f78641 ae4538 fffacf",
		face: 13,
		actions: "peek wink hop",
		tap: "wink",
		badge: "y.y./.y.y",
		design: "Rust fox ears and white-tipped tails",
		motion: "Blue flames weave between the ears",
		gear: [
			[4, 1, "/.kkk/.kwwk/.kwawk/.kaapwk/.kdaapk/.kddakk/.kkkkkk/", true],
			[1, 14, ".kk/kwwk/kwawk/kwaak/.kaak/..kdk/...k", true],
			[5, 9, ".kk/krrk/.kryk/.kayk/..kk", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < 2; i++)
				put(
					9 + Math.round(5 * Math.sin(f * 0.2 + i * 3)) + 5,
					4 + Math.round(3 * Math.cos(f * 0.3 + i * 3)),
					".u/umm/uhm/.u",
				);
		},
	}),
	character({
		name: "Kappa",
		trait: "Kappa folklore",
		personality: "Polite",
		signature: "Water bow",
		colors: "83ba48 436634 fdffae",
		face: 8,
		actions: "nod sit look",
		tap: "shy",
		badge: "yyy./.yyy",
		design: "Green bowl crest and yellow bill",
		motion: "Bows and catches a splash in its dish",
		gear: [
			[
				6,
				4,
				"/.kkkkkkkkkkkkkkkk.k/.kmhhhhhhhhhhhhhmk/..kmmmmmmmmmmmmmk/...kgggggggggggk/....kkkkkkkkkkk/",
			],
			[12, 11, ".kkkkkk/kyyyyyyk/.kttttk/..kkkk"],
			[3, 11, ".kkk/kgggk/kgmgk/.kggk/..kk", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, Math.floor(pulse / 2));
			for (let i = 0; i < 3; i++) put(9 + i * 6, 6 - pulse + (i % 2) - beat, ".u/umm");
		},
	}),
	character({
		name: "Tengu",
		trait: "Tengu folklore",
		personality: "Haughty",
		signature: "Fan squall",
		colors: "ef5e73 923358 ffe78d",
		face: 4,
		actions: "proud walk shake",
		tap: "excited",
		badge: ".y../yyy.",
		design: "Red mask with a long nose and ribbed fan",
		motion: "Sweeps its fan and sends leaves sideways",
		gear: [
			[1, 8, ".r.r.r/ryryryr/.rryrr/..ryr/...y/...t"],
			[14, 10, "/.kkkkkkkkkkkkkkk/.khaaaaaaaaaaaak/.kdddddddddddddk/..kkkkkkkkkkkkk"],
			[4, 12, ".kk/krrk/krwrk/.krrk/..kk", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(pulse, -beat);
			for (let i = 0; i < 3; i++) put(7 + ((f + i * 7) % 22), 3 + i * 3 + beat, "ggg/.g");
		},
	}),
	character({
		name: "Anansi",
		trait: "Anansi",
		personality: "Witty",
		signature: "Story spinner",
		colors: "f6bc43 b45a34 fff8c6",
		face: 12,
		actions: "inspect type peek",
		tap: "wink",
		badge: ".y.y/y.y.",
		design: "Eight hooked legs with an amber web",
		motion: "Spins diagonal threads into a web",
		gear: [
			[2, 5, "/..kkkkkk/.k.....k/..kkkk.k/.k...kkk/...kkk.k/..k....k/.k.....k/", true],
			[11, 3, "/...kkk/..kyyyk/.kyhyhyk/.ktyyytk/..ktttk/...kkk/"],
			[8, 6, ".kkkkkkkkkkkkkk/kytytytytytytytk/.ktttkkkkkktttk/..kkk......kkk"],
		],
		animate({ pulse, beat, put }) {
			for (let i = 0; i < 3 * pulse; i++) put(4 + i, Math.floor(i / 2) + 2, "yy", true);
			put(6, 8 + beat, "yyyyyyyyyyyyyyyyyyyy");
		},
	}),
	character({
		name: "Skadi",
		trait: "Skaði",
		personality: "Fearless",
		signature: "Ski traverse",
		colors: "65d8cf 2d7186 fffbdc",
		face: 2,
		actions: "walk hop proud",
		tap: "wave",
		badge: ".yy./.yy.",
		design: "Crossed silver skis and a fur band",
		motion: "Skis uncross and carve a trail of powder",
		gear: [
			[
				5,
				0,
				".kk/kyuk/kyyyk/.kyyk/..kyyk/...kyyk/....kyyk/.....kyyk/......kyyk/.......kyyk/........kyyk/.........kyyk/..........kk",
				true,
			],
			[5, 10, ".kkkkkkkkkkkkkkkkkk/kbwwbbwwbbwwbbwwbbwk/.kkkkkkkkkkkkkkkkkk"],
			[4, 11, ".kkkkk/kbwwwwk/.kkbbwwk/...kkkk", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			if (pulse < 2) part(0, 0);
			else
				put(4, 5 + beat, "...whhhhhhhhhhhhhhhhhhh/.whhhhhhhhhhhhhhhhhhhh/ww..................ww");
			put(2 + (f % 5), 9 - beat, "w.w..w/.ww", true);
		},
	}),
	character({
		name: "Thorri",
		trait: "Thor",
		personality: "Bold",
		signature: "Hammer recall",
		colors: "9cb2cb 445479 91fbff",
		face: 0,
		actions: "catch shake proud",
		tap: "excited",
		badge: "y.y./yyyy",
		design: "Blocky iron hammer with a leather grip",
		motion: "Throws the hammer through an arc and calls it back",
		gear: [
			[10, 3, ".kkkkkkkkkk/kbwwwwwwwwbk/kbbbbbbbbbbk/.kkkkttkkkk/.....tt/.....tt/.....yt/.....tt"],
			[3, 10, "...k/..kbk/.kbhk/kbbk/.kyyk/..kk", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(8 * Math.sin(f * 0.16)), 2 - pulse);
			put(4 + (f % 23), 8 + beat, "yy/.h/..y");
		},
	}),
	character({
		name: "Fen",
		trait: "Fenrir",
		personality: "Restless",
		signature: "Ribbon break",
		colors: "6297af 365669 f6ceff",
		face: 4,
		actions: "shake peek walk",
		tap: "shy",
		badge: "y..y/yyyy",
		design: "Slate wolf ears and a bright binding",
		motion: "Pulls a ribbon taut until it parts",
		gear: [
			[4, 0, "/.kk/.kbk/.ksbk/.ksbbk/.ksbbsk/.ksssssk/.kkkkkkk/", true],
			[
				4,
				9,
				".kkkkkkkkkkkkkkkkkkkkkk/kyyyyyyyyyyyyyyyyyyyyyyk/kttttttttttttttttttttttk/.kkkkkkkkkkkkkkkkkkkkkk",
			],
			[4, 10, ".kkk/kyyak/.kkaak/kwkwwk/.kwkk/..k", true],
		],
		animate({ pulse, beat, put }) {
			put(5, 10, "kkkkkkkkkkkkkkkkkkkkkk/kkkkkkkkkkkkkkkkkkkkkk");
			put(5, 10 - beat, "y".repeat(11 - pulse), true);
			put(13 - pulse, 11, ".y/y/y", true);
		},
	}),
	character({
		name: "Raia",
		trait: "Ra",
		personality: "Radiant",
		signature: "Solar barque",
		colors: "f78641 ae4538 fffacf",
		face: 9,
		actions: "wave stretch walk",
		tap: "wave",
		badge: "yy.y/y.yy",
		design: "Red sun disk in a curved gold boat",
		motion: "Sails the sun across a blue horizon",
		gear: [
			[11, 1, "...kkk/..krrrk/.kryyyrk/kryyyyyrk/kryyhyyrk/kryyyyyrk/.kryyyrk/..krrrk/...kkk"],
			[
				3,
				6,
				".k......................k/kykk..................kkyk/.kyykkkkkkkkkkkkkkkkkkyyk/..kyyyyyyyyyyyyyyyyyyyyk/...kttttttttttttttttttk/....kkkkkkkkkkkkkkkkkk",
			],
			[5, 11, ".kkk/kyuyk/kuyuk/kyuyk/kuyuk/.kkk", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			part(Math.round(7 * Math.sin(f * 0.16)), 0);
			put(3 + (f % 4), 11, "uuummmuuummmuuummmuuu");
		},
	}),
	character({
		name: "Basti",
		trait: "Bastet",
		personality: "Poised",
		signature: "Sistrum shake",
		colors: "a677dd 563672 ffdf83",
		face: 11,
		actions: "nod dance love",
		tap: "love",
		badge: "yy../yyy.",
		design: "Black cat ears and a gold rattle",
		motion: "Tilts the rattle as its crossbars jingle",
		gear: [
			[0, 7, "..kkkk/.kyyyyk/kykkkyk/kyk.kyk/kykkkyk/.kyyyk/..ktk/..ktk/...k"],
			[6, 2, "/.kk/.kak/.kaak/.kpaak/.kppak/.kkkkk/", true],
			[5, 11, ".kk/kyak/kaak/kayk/kyyk/.kk", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(beat, -beat);
			for (let i = 0; i < 3; i++) put(beat, 9 + i + beat, "yhyhy");
			put(3 + beat, 4 + (f % 3), "y.y/.y");
		},
	}),
	character({
		name: "Hermi",
		trait: "Hermes",
		personality: "Fleet",
		signature: "Messenger spiral",
		colors: "38a9e1 1d588e fff78a",
		face: 1,
		actions: "walk wave hop",
		tap: "wave",
		badge: ".yyy/..yy",
		design: "A gold messenger staff between white wings",
		motion: "Blue and gold ribbons wind around the staff as both wings flare",
		gear: [
			[2, 6, ".kk/kwwk/kwwwkk/.kwwwwk/..kwwwyk/..kyyyyyk/...kkkkk", true],
			[13, 1, "..kk/.kyyk/kyhyyk/.kyyk/..yt/..yt/..yt/..yt/..yt/..yt/..yt"],
			[3, 11, ".kkk/kyyhk/.kywwk/..kywwk/...kkk", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -pulse);
			for (let i = 0; i < 8; i++) {
				const dx = Math.round(3 * Math.sin(i * 0.85 - f * 0.32));
				put(15 + dx, 4 + i, "um");
				put(15 - dx, 4 + i, "yh");
			}
		},
	}),
	character({
		name: "Sisy",
		trait: "Sisyphus",
		personality: "Tenacious",
		signature: "Endless incline",
		colors: "d9b173 825b4c 8bf6e9",
		face: 6,
		actions: "walk stretch yawn",
		tap: "shy",
		badge: "yyy./y.y.",
		design: "Ochre slope beneath a mottled boulder",
		motion: "Pushes the rock uphill and watches it roll back",
		gear: [
			[4, 7, "/..kkk/.kbbsk/.khbbk/..kkk/"],
			[
				6,
				4,
				".............kkkk/...........kkttttk/.........kkttttttk/.......kkttttttttk/.....kkttttttttttk/...kkttttttttttttk/.kkttttttttttttttk/kttttttttttttttttk/.kkkkkkkkkkkkkkkk",
			],
			[3, 11, "..kk/.kttk/ktttk/.kyytk/..kkk"],
			[21, 8, ".kk/kttk/ktytk/kttttk/.kkkk"],
		],
		moving: 0,
		animate({ f, put, part }) {
			const x = f < 26 ? Math.floor(f / 2) : 39 - f;
			part(x, -Math.floor(x / 2));
			put(3 + x, 10 - Math.floor(x / 2), "t..t/.t");
		},
	}),
	character({
		name: "Maui",
		trait: "Māui",
		personality: "Inventive",
		signature: "Island haul",
		colors: "65d8cf 2d7186 fffbdc",
		face: 5,
		actions: "catch hop wink",
		tap: "wink",
		badge: ".y.y/.yyy",
		design: "Ivory fishhook on a braided line",
		motion: "Reels a little green island out of the waves",
		gear: [
			[12, 1, "..kk/.kttk/..ktk/.kttk/..ktk/.kktk/kwktk/kwkwk/.kwwk/..kk"],
			[4, 9, ".kkkkkkkkkkkkkkkkkkkkkk/kmmmuuummmuuummmuuummmuk/.kkkkkkkkkkkkkkkkkkkkkk"],
			[3, 11, ".kkk/kuuukk/.kuummk/..kukk/...k", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(0, 3 - pulse);
			for (let i = 0; i < pulse; i++) put(10 + i, 10 - i, "g".repeat(12 - 2 * i));
			put(5 + beat, 11, "uuhuu", true);
		},
	}),
];
