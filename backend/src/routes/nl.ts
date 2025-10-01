import { Router } from "express"
import { nlpService } from "../services/nlp"
import { securityApiService } from "../services/securityApi"
import type { NLResponse } from "../types"
import { AppError } from "../middleware/errorHandler"
import { logger } from "../utils/logger"

const router = Router()

router.post("/execute", async (req, res, next) => {
  try {
    const { text } = req.body

    if (!text || typeof text !== "string") {
      throw new AppError(400, "Text command is required")
    }

    logger.info("Executing NL command", {
      correlationId: req.correlationId,
      text,
    })

    // Parse the natural language command
    const intent = nlpService.parseCommand(text)

    if (intent.intent === "UNKNOWN") {
      throw new AppError(400, "Could not understand the command. Please try rephrasing.")
    }

    // Execute the appropriate API call
    let apiResult: unknown
    let apiCall: { endpoint: string; method: string; payload?: unknown }

    switch (intent.intent) {
      case "ARM_SYSTEM": {
        const mode = (intent.entities.mode as string) || "away"
        apiCall = {
          endpoint: "/api/arm-system",
          method: "POST",
          payload: { mode },
        }
        apiResult = securityApiService.armSystem(mode as "away" | "home" | "stay")
        break
      }

      case "DISARM_SYSTEM": {
        apiCall = {
          endpoint: "/api/disarm-system",
          method: "POST",
        }
        apiResult = securityApiService.disarmSystem()
        break
      }

      case "ADD_USER": {
        apiCall = {
          endpoint: "/api/add-user",
          method: "POST",
          payload: intent.entities,
        }
        apiResult = securityApiService.addUser(intent.entities)
        break
      }

      case "REMOVE_USER": {
        apiCall = {
          endpoint: "/api/remove-user",
          method: "POST",
          payload: intent.entities,
        }
        apiResult = securityApiService.removeUser(intent.entities)
        break
      }

      case "LIST_USERS": {
        apiCall = {
          endpoint: "/api/list-users",
          method: "GET",
        }
        apiResult = securityApiService.listUsers()
        break
      }

      default:
        throw new AppError(400, `Unsupported intent: ${intent.intent}`)
    }

    const response: NLResponse = {
      originalText: text,
      interpretation: {
        intent: intent.intent,
        entities: intent.entities,
        confidence: intent.confidence,
      },
      apiCall,
      result: {
        success: true,
        data: apiResult,
      },
    }

    res.json(response)
  } catch (error) {
    if (error instanceof AppError) {
      const response: NLResponse = {
        originalText: req.body.text || "",
        interpretation: {
          intent: "ERROR",
          entities: {},
          confidence: 0,
        },
        apiCall: {
          endpoint: "/nl/execute",
          method: "POST",
        },
        result: {
          success: false,
          error: error.message,
        },
      }
      res.status(error.statusCode).json(response)
    } else {
      next(error)
    }
  }
})

export { router as nlRouter }
