import { loadConfig } from "./config.js";
import { start } from "./server.js";

await start(loadConfig(process.env));
