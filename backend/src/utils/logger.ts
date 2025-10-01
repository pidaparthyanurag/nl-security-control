import { config } from "../config"

type LogLevel = "info" | "warn" | "error" | "debug"

interface LogData {
  level: LogLevel
  message: string
  timestamp: string
  correlationId?: string
  [key: string]: unknown
}

class Logger {
  private shouldLog(level: LogLevel): boolean {
    const levels: LogLevel[] = ["error", "warn", "info", "debug"]
    const configLevel = config.logLevel as LogLevel
    return levels.indexOf(level) <= levels.indexOf(configLevel)
  }

  private log(level: LogLevel, message: string, meta: Record<string, unknown> = {}) {
    if (!this.shouldLog(level)) return

    const logData: LogData = {
      level,
      message,
      timestamp: new Date().toISOString(),
      ...meta,
    }

    // Mask PINs in logs for security
    const sanitized = this.sanitize(logData)

    const output = JSON.stringify(sanitized)

    if (level === "error") {
      console.error(output)
    } else if (level === "warn") {
      console.warn(output)
    } else {
      console.log(output)
    }
  }

  private sanitize(data: unknown): unknown {
    if (typeof data === "string") {
      // Mask PIN patterns (4 digits)
      return data.replace(/\b\d{4}\b/g, "****")
    }

    if (Array.isArray(data)) {
      return data.map((item) => this.sanitize(item))
    }

    if (data && typeof data === "object") {
      const sanitized: Record<string, unknown> = {}
      for (const [key, value] of Object.entries(data)) {
        if (key.toLowerCase().includes("pin")) {
          sanitized[key] = "****"
        } else {
          sanitized[key] = this.sanitize(value)
        }
      }
      return sanitized
    }

    return data
  }

  info(message: string, meta?: Record<string, unknown>) {
    this.log("info", message, meta)
  }

  warn(message: string, meta?: Record<string, unknown>) {
    this.log("warn", message, meta)
  }

  error(message: string, meta?: Record<string, unknown>) {
    this.log("error", message, meta)
  }

  debug(message: string, meta?: Record<string, unknown>) {
    this.log("debug", message, meta)
  }
}

export const logger = new Logger()
