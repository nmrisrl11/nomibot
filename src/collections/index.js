import { frameworksBots } from "./frameworks.js";
import { aiBots } from "./ai.js";
import { cloudBots } from "./cloud.js";
import { devtoolsBots } from "./devtools.js";
import { arcadeA } from "./arcade-a.js";
import { arcadeB } from "./arcade-b.js";
import { cafeA } from "./cafe-a.js";
import { cafeB } from "./cafe-b.js";
import { cyberA } from "./cyber-a.js";
import { cyberB } from "./cyber-b.js";
import { everydayWave1 } from "./everyday-wave1.js";
import { everydayWave2 } from "./everyday-wave2.js";
import { fantasyWave1 } from "./fantasy-wave1.js";
import { fantasyWave2 } from "./fantasy-wave2.js";
import { languageBots } from "./languages.js";
import { natureBots } from "./nature.js";
import { oceanBots } from "./ocean.js";
import { spaceWave1 } from "./space-wave1.js";
import { spaceWave2 } from "./space-wave2.js";
import { studioA } from "./studio-a.js";
import { studioB } from "./studio-b.js";
import { transitA } from "./transit-a.js";
import { transitB } from "./transit-b.js";

const fantasyBots = [...fantasyWave1, ...fantasyWave2];
const everydayBots = [...everydayWave1, ...everydayWave2];
const spaceBots = [...spaceWave1, ...spaceWave2];
const cafeBots = [...cafeA, ...cafeB];
const arcadeBots = [...arcadeA, ...arcadeB];
const studioBots = [...studioA, ...studioB];
const transitBots = [...transitA, ...transitB];
const cyberBots = [...cyberA, ...cyberB];

export const allThemedBots = [
	...fantasyBots,
	...everydayBots,
	...spaceBots,
	...natureBots,
	...oceanBots,
	...cafeBots,
	...arcadeBots,
	...studioBots,
	...transitBots,
	...cyberBots,
	...languageBots,
	...frameworksBots,
	...aiBots,
	...cloudBots,
	...devtoolsBots,
];
