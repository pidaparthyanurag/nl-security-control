import express from "express"
import cors from "cors"
import helmet from "helmet"
import morgan from "morgan"
import { v4 as uuidv4 } from "uuid"
import { config } from "./config"
import { logger } from "./utils/logger"
import { errorHandler } from "./middleware/errorHandler"
import { requestLogger } from "./middleware/requestLogger"
import { nlRouter } from "./routes/nl"
import { apiRouter } from "./routes/api"
import { healthRouter } from "./routes/health"

const app = express()

// Security middleware
app.use(helmet())
app.use(cors())

// Body parsing
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Request logging with correlation ID
app.use((req, res, next) => {
  req.correlationId = uuidv4()
  next()
})

app.use(requestLogger)
app.use(
  morgan("combined", {
    stream: { write: (message) => logger.info(message.trim()) },
  }),
)

// Routes
app.use("/healthz", healthRouter)
app.use("/nl", nlRouter)
app.use("/api", apiRouter)

// Error handling
app.use(errorHandler)

// Start server
app.listen(config.port, () => {
  logger.info(`Server running on port ${config.port}`, {
    environment: config.nodeEnv,
    port: config.port,
  })
})

export default app
