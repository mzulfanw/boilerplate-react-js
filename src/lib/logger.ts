type LogLevel = "info" | "warn" | "error";

interface LogPayload {
  message: string;
  timestamp: string;
  context?: string;
  data?: unknown;
  level: LogLevel;
}

class Logger {
  private format(payload: LogPayload) {
    const base = {
      timestamp: payload.timestamp,
      level: payload.level.toUpperCase(),
      context: payload.context,
      message: payload.message,
      data: payload.data,
    };

    if (import.meta.env.DEV) {
      // Pretty Print (dev mode)
      const color =
        payload.level === "error"
          ? "\x1b[31m"
          : payload.level === "warn"
            ? "\x1b[33m"
            : "\x1b[32m";

      console.log(
        color,
        `[${base.timestamp}] [${base.level}]${base.context ? ` [${base.context}]` : ""}`,
        "\x1b[0m",
        base.message,
        base.data ? `\n=> ${JSON.stringify(base.data, null, 2)}` : "",
      );
    } else {
      console.log(JSON.stringify(base));
    }
  }

  private create(
    level: LogLevel,
    message: string,
    context?: string,
    data?: unknown,
  ) {
    this.format({
      message,
      context,
      data,
      level,
      timestamp: new Date().toISOString(),
    });
  }

  info(message: string, context?: string, data?: unknown) {
    this.create("info", message, context, data);
  }

  warn(message: string, context?: string, data?: unknown) {
    this.create("warn", message, context, data);
  }

  error(message: string, context?: string, data?: unknown) {
    this.create("error", message, context, data);
  }
}

export const logger = new Logger();
