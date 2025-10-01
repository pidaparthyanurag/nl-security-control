export interface User {
  name: string
  pin: string
  startTime: string | null
  endTime: string | null
  permissions: ("arm" | "disarm")[]
  createdAt: string
}

export interface SystemState {
  armed: boolean
  mode: "away" | "home" | "stay" | null
  lastUpdated: string
}

export interface NLCommand {
  text: string
}

export interface NLResponse {
  originalText: string
  interpretation: {
    intent: string
    entities: Record<string, unknown>
    confidence: number
  }
  apiCall: {
    endpoint: string
    method: string
    payload?: unknown
  }
  result: {
    success: boolean
    data?: unknown
    error?: string
  }
}

declare global {
  namespace Express {
    interface Request {
      correlationId?: string
    }
  }
}
