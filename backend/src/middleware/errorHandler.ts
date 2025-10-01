import type { Request, Response, NextFunction } from "express"
import { logger } from "../utils/logger"

export class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational = true,
  ) {
    super(message)
    Object.setPrototypeOf(this, AppError.prototype)
  }
}

export function errorHandler(err: Error | AppError, req: Request, res: Response, next: NextFunction) {
  const statusCode = err instanceof AppError ? err.statusCode : 500
  const message = err.message || "Internal Server Error"

  logger.error("Request error", {
    correlationId: req.correlationId,
    error: message,
    stack: err.stack,
    path: req.path,
    method: req.method,
  })

  res.status(statusCode).json({
    success: false,
    error: {
      message,
      correlationId: req.correlationId,
    },
  })
}
