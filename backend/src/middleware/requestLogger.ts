import type { Request, Response, NextFunction } from "express"
import { logger } from "../utils/logger"

export function requestLogger(req: Request, res: Response, next: NextFunction) {
  const start = Date.now()

  res.on("finish", () => {
    const duration = Date.now() - start
    logger.info("Request completed", {
      correlationId: req.correlationId,
      method: req.method,
      path: req.path,
      statusCode: res.statusCode,
      duration: `${duration}ms`,
    })
  })

  next()
}
