import "dotenv/config";

export default class Config {
  static #instance = null;

  static getInstance() {
    if (!Config.#instance) Config.#instance = new Config();
    return Config.#instance;
  }

  constructor() {
    this.port = Number(process.env.PORT);
    this.jwtSecret = process.env.JWT_SECRET;
    this.jwtExpiresIn = process.env.JWT_EXPIRES_IN ?? "1h";
    this.dbHost = process.env.DB_HOST;
    this.dbPort = Number(process.env.DB_PORT);
    this.dbUser = process.env.DB_USER;
    this.dbPassword = process.env.DB_PASSWORD;
    this.dbName = process.env.DB_NAME;
    this.dbConnLimit = Number(process.env.DB_CONNECTION_LIMIT ?? "10");
    this.dbQueueLimit = Number(process.env.DB_QUEUE_LIMIT ?? "0");
    this.logLevel = process.env.LOG_LEVEL ?? "INFO";

    this.#validate();
  }

  #validate() {
    const required = [
      ["PORT", this.port],
      ["JWT_SECRET", this.jwtSecret],
      ["DB_HOST", this.dbHost],
      ["DB_PORT", this.dbPort],
      ["DB_USER", this.dbUser],
      ["DB_PASSWORD", this.dbPassword],
      ["DB_NAME", this.dbName],
    ];

    for (const [name, value] of required) {
      if (typeof value === "number" && Number.isNaN(value)) {
        throw new Error(`Missing required config: ${name}`);
      }
      if (typeof value !== "number" && (!value || String(value).trim() === "")) {
        throw new Error(`Missing required config: ${name}`);
      }
    }

    if (Number.isNaN(this.dbConnLimit)) {
      throw new Error("Invalid config: DB_CONNECTION_LIMIT must be a number");
    }
    if (Number.isNaN(this.dbQueueLimit)) {
      throw new Error("Invalid config: DB_QUEUE_LIMIT must be a number");
    }
  }
}

