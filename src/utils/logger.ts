type LogLevel = "INFO" | "WARN" | "ERROR" | "DEBUG";

const log = (level: LogLevel, message: string, meta?: unknown) => {
  const time = new Date().toISOString();

  if (meta) {
    console.log(`[${time}] [${level}] ${message}`, meta);
  } else {
    console.log(`[${time}] [${level}] ${message}`);
  }
};

export const logger = {
  info: (msg: string, meta?: unknown) => log("INFO", msg, meta),
  warn: (msg: string, meta?: unknown) => log("WARN", msg, meta),
  error: (msg: string, meta?: unknown) => log("ERROR", msg, meta),
  debug: (msg: string, meta?: unknown) => {
    if (process.env.NODE_ENV !== "production") {
      log("DEBUG", msg, meta);
    }
  }
};
