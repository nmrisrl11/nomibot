import { camping } from "./adventure/camping.js";
import { exploration } from "./adventure/exploration.js";
import { survival } from "./adventure/survival.js";
import { extreme } from "./adventure/extreme.js";

export const publishable = true;
export const version = "0.1.0";
export const collections = { camping, exploration, survival, extreme };
