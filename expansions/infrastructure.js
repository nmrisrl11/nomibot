import { databases } from "./infrastructure/databases.js";
import { observability } from "./infrastructure/observability.js";

export const publishable = true;
export const version = "1.0.0";
export const collections = { databases, observability };
