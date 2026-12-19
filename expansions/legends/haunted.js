import { character } from "../shared/character.js";
export const haunted = [
	character({
		name: "Latchley",
		trait: "Self-opening door",
		personality: "Hesitant",
		signature: "Midnight knock",
		colors: "8a81cf 443873 c6fcff",
		face: 3,
		actions: "peek shy nod",
		tap: "shy",
		badge: "c..c/occo",
		design: "Crooked vioconst doorway with a brass knob",
		motion: "Door narrows to a sliver and reveals two eyes",
		gear: [
			[
				9,
				0,
				".kkkkkkkkkkkk/kbbbbbbbbbbbbk/kbkkkkkkkkkkbk/kbkkkkkkkkkkbk/kbkkkkkkkkkkbk/kbkkkkkkkkkkbk/kbkkkkkkkkkkbk/kbkkkkkkkkkkbk/kbkkkkkkkkkkbk/kbkkkkkkkkkkbk/kbkkkkkkkkkkbk/kbbbbbbbbbbbbk/.kkkkkkkkkkkk",
			],
			[5, 7, "...kkk/..ktttk/.kttytk/kttttyk/.kktttk/...kkk"],
			[19, 7, ".kkkk/kttytk/ktyttk/kttttk/kttkk/.kk"],
		],
		animate({ pulse, beat, put }) {
			for (let i = 0; i < 10 - 2 * pulse; i++) put(11 + i, 2, "a/a/a/a/a/a/a/a/a");
			put(19 - 2 * pulse, 7, "y/y");
			if (pulse > 2) put(15, 4 + beat, "m..m/m..m");
		},
	}),
	character({
		name: "Glim",
		trait: "Blinking portrait",
		personality: "Suspicious",
		signature: "Portrait peek",
		colors: "d9b173 825b4c 8bf6e9",
		face: 4,
		actions: "look inspect wink",
		tap: "wink",
		badge: ".cc./ccco",
		design: "Gilded oval frame and a pale sitter",
		motion: "Portrait eyes follow a passing speck and blink",
		gear: [
			[
				7,
				0,
				"....kkkkkkkkkk/..kkyyyyyyyyyykk/.kyyttttttttttyyk/kyytkkwwwwwwkktyyk/kytkkwwwwwwwwkktyk/kytkkwkkwwkkwkktyk/kytkkwwwwwwwwkktyk/kyytkkwwwwwwkktyyk/.kyyttttttttttyyk/..kkyyyyyyyyyykk/....kkkkkkkkkk",
			],
			[5, 8, "..kkk/.kytyk/ktyytk/.kttk/..kk", true],
		],
		animate({ f, beat, put }) {
			const x = Math.floor(f / 8);
			put(12, 5, "wwwwwwww");
			put(12 + x, 5, beat ? "k..k" : "k..k/k..k");
			put(5 + (f % 22), 2 + beat, ".m/mhm/.m/uu");
		},
	}),
	character({
		name: "Tread",
		trait: "Invisible footsteps",
		personality: "Sneaky",
		signature: "Empty hallway",
		colors: "6297af 365669 f6ceff",
		face: 5,
		actions: "walk peek look",
		tap: "shy",
		badge: "coco/ococ",
		design: "Checkerboard corridor in forced perspective",
		motion: "Alternating footprints creep toward the viewer",
		gear: [
			[
				5,
				0,
				"/.kkkkkkkkkkkkkkkkkkkk/.kbk...k......k...kbk/.kkbk..k......k..kbkk/.k.kbkkkkkkkkkkkkbk.k/.k..kbbbbbbbbbbbbk..k/.k.kbkkskkkkkkskkbk.k/.kkbkkkksssssskkkkbkk/.kbkkssskkkkkkssskkbk/.kssskkk......kkksssk/.kkkkkkkkkkkkkkkkkkkk/",
			],
			[3, 10, ".kk/kbbkk/kbbssk/.kbkssk/..k.kk", true],
		],
		animate({ f, put }) {
			for (let i = 0; i <= Math.floor(f / 6); i++) put(14 + (i % 2) * 3, 3 + i, "mm/.m");
		},
	}),
	character({
		name: "Wisp",
		trait: "Will-o’-the-wisp",
		personality: "Elusive",
		signature: "Bog lantern",
		colors: "65d8cf 2d7186 fffbdc",
		face: 8,
		actions: "hop peek love",
		tap: "love",
		lift: (f) => Math.round(2 * Math.sin((f * Math.PI) / 39)),
		badge: "ccc./..cc",
		design: "Teal flame above dark reeds",
		motion: "A wandering flame splits and rejoins",
		gear: [
			[13, 4, "...m/..mh/.mmhm/umhhu/.uuu"],
			[4, 6, ".k..k/kgkkgk/.kgggk/..kggk/..kggk/...kk", true],
			[6, 9, "..k/.kmk/kmumk/kumk/.kk", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(Math.round(5 * Math.sin(f * 0.17)), -Math.floor(pulse / 2));
			put(12 - 2 * pulse, 9 - pulse + beat, ".m/mhu/.u");
		},
	}),
	character({
		name: "Chilly",
		trait: "Cold spot",
		personality: "Timid",
		signature: "Frost breath",
		colors: "38a9e1 1d588e fff78a",
		face: 2,
		actions: "nap shy stretch",
		tap: "shy",
		badge: "c..c/.cc.",
		design: "Frosted arched window and copper latch",
		motion: "Ice branches crawl in from the corners",
		gear: [
			[
				7,
				0,
				"/......kkkkkk/....kkuaauuukk/...kuuuubuuuuk/..kuuuuubuuuuukk/.kbbbbbbbbbbbbbbk/.kuuuuuubuuuuuuuk/.kuuuuuuyuuuuuuuk/.kuuuuuubuuuuuuuk/.kkkkkkkkkkkkkkkk/",
			],
			[4, 9, ".kkkkk/kmmmwwk/kmwkwk/.kwkk/..k", true],
		],
		animate({ pulse, beat, put }) {
			put(12, 4 + beat, "u..u/h..h");
			for (let i = 0; i < 2 * pulse; i++) {
				put(9 + i, 8 - i, "h", true);
				if (i % 2) put(9 + i, 6 - i + 1, "w/w", true);
			}
		},
	}),
	character({
		name: "Rattle",
		trait: "Phantom chains",
		personality: "Noisy",
		signature: "Link recoil",
		colors: "9cb2cb 445479 91fbff",
		face: 6,
		actions: "shake stretch catch",
		tap: "excited",
		lift: (f) => (f % 8 === 4 ? 1 : 0),
		badge: "cccc/c..c",
		design: "Iron links and a broken cuff",
		motion: "A chain whips taut then sags into a loop",
		gear: [
			[1, 5, "/.kkk/.kbk/.kbk/.kbk/.kkk/", true],
			[4, 7, ".kkkkkkkkkkkkkkkkkkkkkk/kbbbbbbbbbbbbbbbbbbbbbbk/.kkkkkkkkkkkkkkkkkkkkkk"],
			[4, 9, ".kk/kbbkk/kbkbbk/kbbkk/.kkbbk/...kk", true],
		],
		animate({ pulse, beat, put }) {
			for (let i = 0; i < 6; i++)
				put(
					4 + i * 4,
					5 + Math.round((4 - pulse) * Math.sin(i * 0.6)),
					(i + beat) % 2 ? "bbbb/b..b/bbbb" : "hhhh/bbbb",
				);
		},
	}),
	character({
		name: "Shady",
		trait: "Moving shadow",
		personality: "Mischievous",
		signature: "Shadow delay",
		colors: "a677dd 563672 ffdf83",
		face: 1,
		actions: "peek wave wink",
		tap: "wink",
		badge: ".cc./c..c",
		design: "Pointed shadow behind a pale hood",
		motion: "The shadow leans away and waves independently",
		gear: [
			[
				7,
				2,
				"/.k..............k/.kkk..........kkk/.kkkkkkkkkkkkkkkk/.kkkmkkkkkkkkmkkk/.kkkkkkkkkkkkkkkk/.kkkkkkkkkkkkkkkk/.kkkkkkkkkkkkkkkk/.kkkkkkkkkkkkkkkk/",
			],
			[
				5,
				8,
				"..kkkkkkkkkkkkkkkkkk/.kwwwwwwwwwwwwwwwwwwk/.kwbbbbbbbbbbbbbbbbwk/..kkkkkkkkkkkkkkkkkk",
			],
			[4, 7, "/.kk/.kvk/.kkk/..kk/..kk/", true],
		],
		moving: 0,
		animate({ pulse, beat, put, part }) {
			part(pulse, 0);
			put(23 + pulse, 3 + beat, "k.k/kkk/.kk/.k/.k");
		},
	}),
	character({
		name: "Knell",
		trait: "Unplayed piano",
		personality: "Melancholy",
		signature: "Minor refrain",
		colors: "8a81cf 443873 c6fcff",
		face: 7,
		actions: "dance sit nod",
		tap: "dance",
		badge: "cc../..cc",
		design: "Dusty ivory keyboard and curled ends",
		motion: "Three keys depress themselves in a minor chord",
		gear: [
			[
				4,
				3,
				"/.kkkkkkkkkkkkkkkkkkkkkk/.kwkbwkwkbwkwkbwkwkbkwk/.kwkbwkwkbwkwkbwkwkbkwk/.kwwbwwwwbwwwwbwwwwbwwk/.kwwbwwwwbwwwwbwwwwbwwk/.kwwbwwwwbwwwwbwwwwbwwk/.kkkkkkkkkkkkkkkkkkkkkk/",
			],
			[3, 6, ".kkk/kttyk/ktttk/ktttk/.kkttk/...kk", true],
		],
		animate({ f, beat, put }) {
			for (let i = 0; i <= Math.min(2, Math.floor(f / 6)); i++) {
				put(6 + i * 5, 7, "mm/mm/ss");
				put(6 + i * 5, 2 - beat, ".vv/.v/vv");
			}
		},
	}),
	character({
		name: "Murmur",
		trait: "Whispering walls",
		personality: "Secretive",
		signature: "Wallpaper hush",
		colors: "da88bd 884883 fff4a2",
		face: 3,
		actions: "look shy peek",
		tap: "shy",
		badge: "c.c./.c.c",
		design: "Torn striped wallpaper exposing brick",
		motion: "A rip opens into whispering lips",
		gear: [
			[
				5,
				1,
				".kkkkkkkkkkkkkkkkkkkk/kpptpptpptpptpptpptppk/kpptpptpptpptpptpptppk/kpptrrrkrrrrkrrrrptppk/kpptkkkkkkkkkkkkkptppk/kpptkrrrrkrrrrkrrptppk/kpptkkkkkkkkkkkkkptppk/kpptpptpptpptpptpptppk/kpptpptpptpptpptpptppk/.kkkkkkkkkkkkkkkkkkkk",
			],
			[2, 6, ".kkk/ktttk/.kkttk/ktttk/.kktk/...k"],
			[20, 10, ".kk/kppkk/kppttk/.kkkttk/....kk"],
		],
		animate({ pulse, beat, put }) {
			put(14 - pulse, 4, "k".repeat(4 + 2 * pulse));
			put(13, 5, beat ? "pppppp/pkkkkp/.pppp" : "pppppp/kkkkkk");
			put(19 + pulse, 3, "m/.m/m");
		},
	}),
	character({
		name: "Loopin",
		trait: "Endless staircase",
		personality: "Persistent",
		signature: "Impossible landing",
		colors: "6297af 365669 f6ceff",
		face: 0,
		actions: "walk hop inspect",
		tap: "excited",
		badge: "ccc./.ccc",
		design: "Two stair flights joined at the corners",
		motion: "A light climbs the steps and returns below",
		gear: [
			[
				5,
				1,
				"..........kkkkkkkkkkk/........kkbbbbbbbbbbbk/......kkbbbkkkkkkkbbk/....kkbbbkk...kkbbkk/..kkbbbkk...kkbbkk/.kbbbkk...kkbbkk/kbbkkkkkkkbbkk/kbbbbbbbbbbbk/kbbbbbbbbbbbk/.kkkkkkkkkkk",
			],
			[3, 10, "....kk/...kbbk/..kbbk/.kbbk/kbbk/.kk"],
		],
		animate({ f, put }) {
			const x = (f * 2) % 36;
			put(11, 6, "yy".repeat(1 + Math.floor(x / 12)));
			put(
				6 + (x < 18 ? x : 35 - x),
				x < 18 ? 7 - Math.floor(x / 3) : 2 + Math.floor((35 - x) / 3),
				"yh/yy",
			);
		},
	}),
	character({
		name: "Gloam",
		trait: "Phantom mirror",
		personality: "Contrary",
		signature: "Mirror lag",
		colors: "9cb2cb 445479 91fbff",
		face: 13,
		actions: "wink look dance",
		tap: "wink",
		badge: ".c../ccc.",
		design: "Silver hand mirror and a cracked rim",
		motion: "A reflected smile appears one beat late",
		gear: [
			[
				9,
				0,
				"...kkkkkkkk/..kbbbbbbbbk/.kbmmmmmmmmbk/kbmuuuuuuuumbk/kbmkkmuukkmmbk/kbmuuuuuuuumbk/.kbmmmmmmmmbk/..kbbbbbbbbk/...kkkkkkkk/.....ktk/.....ktk/......k",
			],
			[5, 11, "..kk/.kbbk/kbmbk/.kbbk/..kk", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			part(beat, 0);
			put(12, 5, f > 9 ? "h....h/.hhhh" : "..hh");
			put(9 + (f % 13), 2, "w/.w/..w");
		},
	}),
	character({
		name: "Rocker",
		trait: "Empty rocking chair",
		personality: "Patient",
		signature: "Porch sway",
		colors: "d9b173 825b4c 8bf6e9",
		face: 11,
		actions: "sit nap nod",
		tap: "love",
		badge: ".c.c/c.c.",
		design: "Slatted oak chair with curved runners",
		motion: "Rocks back and forth as dust stirs",
		gear: [
			[
				8,
				2,
				"ktktktk/ktktktk/ktktktk/ktktktk/ttttttttttttt/tt.......tt/.t.......t/t..........t/.tttttttttt",
			],
			[4, 10, ".kkkkk/ktttttk/.ktttk/..kkk", true],
		],
		moving: 0,
		animate({ f, beat, put, part }) {
			const d = Math.round(2 * Math.sin(f * 0.23));
			part(d, Math.abs(d) - 1);
			put(5 + beat, 10, "t.t/.l", true);
		},
	}),
	character({
		name: "Whiff",
		trait: "Phantom handprint",
		personality: "Bashful",
		signature: "Glass imprint",
		colors: "65d8cf 2d7186 fffbdc",
		face: 5,
		actions: "wave shy peek",
		tap: "shy",
		badge: ".cc./.cc.",
		design: "Blue misted glass in an iron sash",
		motion: "A palm and five fingers print into the mist",
		gear: [
			[
				6,
				0,
				".kkkkkkkkkkkkkkkkkk/kbbbbbbbbbbbbbbbbbbk/kbssssssssssssssssbk/kbssssssssssssssssbk/kbssssssssssssssssbk/kbssssssssssssssssbk/kbssssssssssssssssbk/kbssssssssssssssssbk/kbssssssssssssssssbk/kbssssssssssssssssbk/kbbbbbbbbbbbbbbbbbbk/.kkkkkkkkkkkkkkkkkk",
			],
			[3, 9, "..kk/.kumk/kummmk/.kuuk/.kmk/..k"],
			[23, 7, ".kk/kuuk/.kmk/..kuk/...k"],
		],
		animate({ f, put }) {
			put(13, 6, "mmmmmm/mmhhmm/.mmmm");
			for (let i = 0; i < Math.min(5, Math.floor(f / 3) + 1); i++)
				put(12 + i * 2, 4 - Math.min(i, 4 - i), "m/m/m");
		},
	}),
	character({
		name: "Quake",
		trait: "Poltergeist",
		personality: "Rowdy",
		signature: "Shelf revolt",
		colors: "ef5e73 923358 ffe78d",
		face: 2,
		actions: "shake hop dance",
		tap: "excited",
		badge: "c.c./cccc",
		design: "Three uneven books on a wooden ledge",
		motion: "Books leap off the shelf in a staggered wave",
		gear: [
			[4, 2, ".kkkk/krrrrk/kryrrk/krrrrk/krrrrk/krrrrk/kryrrk/krrrrk/.kkkk"],
			[9, 4, ".kkkkk/kmmmmmk/kmwwwmk/kmmmmmk/kmmmmmk/kmmmmmk/.kkkkk"],
			[15, 3, ".kkkkkkk/kvvvvvvvk/kvvvvyvvk/kvvvvvvvk/kvvvvvvvk/kvvvvvvvk/kvvvvvvvk/.kkkkkkk"],
			[3, 9, ".kkkkkkkkkkkkkkkkkkkkkkk/ktttttttttttttttttttttttk/.kkkkkkkkkkkkkkkkkkkkkkk"],
			[4, 10, ".kk/kttk/.kttk/.kttk/..kk", true],
		],
		moving: 0,
		animate({ f, pulse, put, part }) {
			part(0, -Math.min(2, pulse));
			for (let i = 0; i < 2; i++)
				put(
					10 + i * 6,
					5 - i - Math.round(3 * Math.abs(Math.sin(f * 0.15 - i))),
					i ? "vvvvvvv/vvvvyvv/vvvvvvv" : "mmmmm/mwwwm/mmmmm",
				);
		},
	}),
	character({
		name: "Flicker",
		trait: "Flickering chandelier",
		personality: "Theatrical",
		signature: "Blackout waltz",
		colors: "f6bc43 b45a34 fff8c6",
		face: 9,
		actions: "dance wink proud",
		tap: "dance",
		badge: "c..c/cccc",
		design: "Three hanging crystal lamps on brass arms",
		motion: "Lamps swing and wink out in succession",
		gear: [
			[
				6,
				0,
				".........kk/........kttk/.k......kttk......k/kykkkkkkkttkkkkkkkyk/.kyyyyyyyyyyyyyyyyk/..ktkkkkkttkkkkktk/..ktk...kttk...ktk/.kyyyk.kyyyyk.kyyyk/..kkk...kkkk...kkk",
			],
			[4, 9, ".k/kyk/kyyk/.kyyk/.kyk/..k", true],
		],
		moving: 0,
		animate({ f, put, part }) {
			const x = Math.round(2 * Math.sin(f * 0.2));
			part(x, 0);
			for (let i = 0; i < 3; i++)
				put(8 + x + i * 6, 8, (i + Math.floor(f / 5)) % 4 < 2 ? "whw/yyy/.y" : "sss/bbb/.b");
		},
	}),
	character({
		name: "Ouvi",
		trait: "Spirit board",
		personality: "Inquisitive",
		signature: "Planchette answer",
		colors: "a677dd 563672 ffdf83",
		face: 6,
		actions: "inspect peek nod",
		tap: "wink",
		badge: "cc.c/c.cc",
		design: "Triangular pointer over curved rows of marks",
		motion: "Pointer circles a reply and taps twice",
		gear: [
			[
				4,
				1,
				".kkkkkkkkkkkkkkkkkkkkkk/kttttttttttttttttttttttk/ktykykykykykykykykykyytk/ktkykykykykykykykykykytk/kttttttttttttttttttttttk/ktykykykykykykykykykyytk/kttttttttttttttttttttttk/.kkkkkkkkkkkkkkkkkkkkkk",
			],
			[4, 8, ".kkk/ktyyk/ktyyk/.kktk/...k", true],
		],
		animate({ f, beat, put }) {
			const a = Math.min(28, f) * 0.23;
			put(
				13 + Math.round(6 * Math.cos(a)),
				5 + Math.round(2 * Math.sin(a)) + (f > 28 ? beat : 0),
				"..w/.www/wwkww/www",
			);
		},
	}),
	character({
		name: "Stowe",
		trait: "Haunted wardrobe",
		personality: "Guarded",
		signature: "Closet breach",
		colors: "dd8555 88394b ffd765",
		face: 3,
		actions: "peek look yawn",
		tap: "shy",
		badge: "cc../ccc.",
		design: "Twin walnut doors with a scalloped cornice",
		motion: "Two tiny hands pry the doors apart",
		gear: [
			[
				6,
				0,
				"...kkkkkkkkkkkkkk/..kttttttttttttttk/.ktyyyyyyyyyyyyyytk/kttttttttkkttttttttk/kttllllttkkttllllttk/kttllllttkkttllllttk/kttllllttkkttllllttk/kttttttyykkyyttttttk/kttllllttkkttllllttk/kttllllttkkttllllttk/kttttttttkkttttttttk/.kkkkkkkk..kkkkkkkk",
			],
			[3, 6, "...k/..ktk/.ktyk/ktttk/ktttk/ktytk/ktttk/.kktk/...k", true],
		],
		animate({ pulse, beat, put }) {
			for (let i = 0; i <= pulse; i++) put(15 - i, 3, "k/k/k/k/k/k/k", true);
			put(13 - pulse, 5 + beat, "m.m/mm/mm", true);
		},
	}),
	character({
		name: "Cob",
		trait: "Unseen attic dweller",
		personality: "Skittish",
		signature: "Attic scuttle",
		colors: "6297af 365669 f6ceff",
		face: 7,
		actions: "peek shake walk",
		tap: "shy",
		badge: ".ccc/..cc",
		design: "Low rafters with hanging cobwebs",
		motion: "Eyes dart between rafters as a web trembles",
		gear: [
			[
				3,
				0,
				"............kk/..........kkttkk/.......kkkttttttkkk/....kkkttttkkkkttttkkk/.kkkttttkkkkkkkkkkttttkkk/kttttttttttttttttttttttttk/.ktkkbkkkkkkkkkkkkkbkkktk/.ktkkbbkk.......kbbbk.ktk/.ktkkbkbbkk...kkbkkbk.ktk/.ktkkbbbbbbk.kbbbbbbk.ktk/..k..kkkkkk...kkkkkk...k",
			],
			[6, 8, ".kkk/ktttk/kttk/kbk/.k", true],
		],
		animate({ f, beat, put }) {
			put(7 + Math.floor(f / 4), 6, "yy..yy/yh..yh");
			put(21 + beat, 6, "b/b/b/bb");
		},
	}),
	character({
		name: "Veera",
		trait: "Floating veil",
		personality: "Dreamy",
		signature: "Empty procession",
		colors: "8a81cf 443873 c6fcff",
		face: 10,
		actions: "dance stretch shy",
		tap: "love",
		lift: (f) => Math.round(2 * Math.sin((f * Math.PI) / 39)),
		badge: "ccc./c.c.",
		design: "Lace veil over a vioconst headband",
		motion: "A breeze lifts the scallops one after another",
		gear: [
			[
				4,
				2,
				"....kkkkkkkkkkkkkkkk/..kkvvvvvvvvvvvvvvvvkk/.kvvwwwwwwwwwwwwwwwwvvk/kwbwwbwwbwwbwwbwwbwwbwwk/kwwwwwwwwwwwwwwwwwwwwwwk/.kkkkkkkkkkkkkkkkkkkkkk",
			],
			[5, 7, "..kk/.kvvk/kvwvk/.kwwk/kvwk/kvkvk/.kvk/..k", true],
		],
		animate({ f, put }) {
			for (let i = 0; i < 7; i++)
				put(5 + i * 3, 7 + Math.round(2 * Math.sin(f * 0.25 + i)), "www/wbw/.w");
		},
	}),
	character({
		name: "Rook",
		trait: "Ghost train crossing",
		personality: "Punctual",
		signature: "Vanishing express",
		colors: "ef5e73 923358 ffe78d",
		face: 0,
		actions: "walk catch wave",
		tap: "wave",
		badge: ".c.c/.ccc",
		design: "Striped crossing gate and two warning lights",
		motion: "Gate drops as ghost windows pass through the mist",
		gear: [
			[4, 2, ".kkkkkkkkkkkkkkkkkkkkkk/krrwwrrwwrrwwrrwwrrwwrrk/.kkkkkkkkkkkkkkkkkkkkkk"],
			[3, 5, "/.kk/krrk/krrk/.kk/kttk/kttk/.kk", true],
			[4, 7, ".kk/krrk/kwwk/krrk/kwwk/.kk", true],
		],
		moving: 0,
		animate({ f, pulse, beat, put, part }) {
			part(0, pulse);
			put(4, 5, beat ? "yy/yy" : "rr/rr", true);
			for (let i = 0; i < 4; i++) put(6 + ((f + 5 * i) % 19), 9, "mmm/mhm");
		},
	}),
];
