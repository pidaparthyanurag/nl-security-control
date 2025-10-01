import { logger } from "../utils/logger"

export interface Intent {
  intent: string
  entities: Record<string, unknown>
  confidence: number
}

interface Pattern {
  intent: string
  patterns: RegExp[]
  extractor?: (text: string, match: RegExpMatchArray) => Record<string, unknown>
}

const patterns: Pattern[] = [
  // ARM_SYSTEM patterns
  {
    intent: "ARM_SYSTEM",
    patterns: [
      /\b(arm|activate|enable|turn on|lock|engage)\b.*\b(system|alarm|security)\b/i,
      /\b(system|alarm|security)\b.*\b(arm|activate|enable|on|lock)\b/i,
      /\barm\b/i,
    ],
    extractor: (text) => {
      const mode = text.match(/\b(away|home|stay)\b/i)?.[1]?.toLowerCase() || "away"
      return { mode }
    },
  },

  // DISARM_SYSTEM patterns
  {
    intent: "DISARM_SYSTEM",
    patterns: [
      /\b(disarm|deactivate|disable|turn off|unlock|disengage)\b.*\b(system|alarm|security)\b/i,
      /\b(system|alarm|security)\b.*\b(disarm|deactivate|disable|off|unlock)\b/i,
      /\bdisarm\b/i,
      /\bsesame open\b/i,
    ],
  },

  // ADD_USER patterns
  {
    intent: "ADD_USER",
    patterns: [
      /\b(add|create|register|setup)\b.*\buser\b/i,
      /\buser\b.*\b(add|create|register)\b/i,
      /\b(mother-in-law|mother in law|guest|visitor)\b.*\b(coming|stay|visit)\b/i,
    ],
    extractor: (text) => {
      const entities: Record<string, unknown> = {}

      // Extract name
      const nameMatch =
        text.match(/\b(?:user|name|called)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)\b/i) ||
        text.match(/\b([A-Z][a-z]+)\b.*\b(?:pin|passcode|code)\b/i) ||
        text.match(/\b(mother-in-law|mother in law)\b/i)

      if (nameMatch) {
        entities.name = nameMatch[1].trim()
      }

      // Extract PIN
      const pinMatch = text.match(/\b(?:pin|passcode|code|using)\s*[:=]?\s*(\d{4})\b/i) || text.match(/\b(\d{4})\b/)

      if (pinMatch) {
        entities.pin = pinMatch[1]
      }

      // Extract time information
      const timePatterns = [
        /\bfrom\s+(.+?)\s+to\s+(.+?)(?:\s|$)/i,
        /\b(today|tomorrow|this weekend|next week)\b/i,
        /\b(\d{1,2}(?:am|pm))\b/i,
      ]

      for (const pattern of timePatterns) {
        const match = text.match(pattern)
        if (match) {
          if (match[1] && match[2]) {
            entities.startTime = match[1].trim()
            entities.endTime = match[2].trim()
          } else if (match[1]) {
            entities.timeReference = match[1].trim()
          }
        }
      }

      // Check for temporary user
      if (text.match(/\b(temporary|temp|weekend|visit|stay)\b/i)) {
        entities.temporary = true
      }

      // Default permissions
      entities.permissions = ["arm", "disarm"]

      return entities
    },
  },

  // REMOVE_USER patterns
  {
    intent: "REMOVE_USER",
    patterns: [/\b(remove|delete|revoke)\b.*\buser\b/i, /\buser\b.*\b(remove|delete|revoke)\b/i],
    extractor: (text) => {
      const entities: Record<string, unknown> = {}

      // Extract name
      const nameMatch =
        text.match(/\b(?:user|name)\s+([A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)\b/i) || text.match(/\b([A-Z][a-z]+)\b/)

      if (nameMatch) {
        entities.name = nameMatch[1].trim()
      }

      // Extract PIN
      const pinMatch = text.match(/\b(?:pin|passcode|code)\s*[:=]?\s*(\d{4})\b/i)
      if (pinMatch) {
        entities.pin = pinMatch[1]
      }

      return entities
    },
  },

  // LIST_USERS patterns
  {
    intent: "LIST_USERS",
    patterns: [
      /\b(list|show|display|get)\b.*\busers?\b/i,
      /\busers?\b.*\b(list|show|display)\b/i,
      /\bwho\b.*\b(access|users?)\b/i,
    ],
  },
]

export class NLPService {
  parseCommand(text: string): Intent {
    const normalizedText = text.trim()

    logger.debug("Parsing NL command", { text: normalizedText })

    for (const pattern of patterns) {
      for (const regex of pattern.patterns) {
        const match = normalizedText.match(regex)
        if (match) {
          const entities = pattern.extractor ? pattern.extractor(normalizedText, match) : {}

          logger.info("NL command matched", {
            intent: pattern.intent,
            entities,
            confidence: 0.9,
          })

          return {
            intent: pattern.intent,
            entities,
            confidence: 0.9,
          }
        }
      }
    }

    logger.warn("No intent matched for command", { text: normalizedText })

    return {
      intent: "UNKNOWN",
      entities: {},
      confidence: 0.0,
    }
  }
}

export const nlpService = new NLPService()
