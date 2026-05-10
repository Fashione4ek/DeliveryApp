import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Config from "./Config.mjs";

const __dirName = path.dirname(fileURLToPath(import.meta.url));
const LEVELS = { DEBUG: 0, INFO: 1, WARN: 2, ERROR: 3 };

export default class Logger {
  #level;
  #logFile;

  constructor() {
    const config = Config.getInstance();
    const configured = String(config.logLevel || "INFO").toUpperCase();
    this.#level = LEVELS[configured] !== undefined ? configured : "INFO";

    const logsDir = path.resolve(__dirName, "../Logs");
    fs.mkdirSync(logsDir, { recursive: true });
    this.#logFile = fs.createWriteStream(path.join(logsDir, "app.log"), { flags: "a" });
  }

  #write(level, message) {
    if (LEVELS[level] < LEVELS[this.#level]) return;

    const line = `[${new Date().toISOString()}] [${level}] ${message}`;
    console.log(line);
    this.#logFile.write(`${line}\n`);
  }

  debug(message) {
    this.#write("DEBUG", message);
  }

  info(message) {
    this.#write("INFO", message);
  }

  warn(message) {
    this.#write("WARN", message);
  }

  error(message) {
    this.#write("ERROR", message);
  }
}

export const logger = new Logger();

