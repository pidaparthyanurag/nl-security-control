"use client"

import { useState } from "react"
import { CommandInput } from "./command-input"
import { CommandHistory } from "./command-history"
import { ExampleCommands } from "./example-commands"
import { Shield } from "lucide-react"

export interface CommandResult {
  id: string
  timestamp: string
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

export function SecurityControl() {
  const [history, setHistory] = useState<CommandResult[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleCommandSubmit = async (command: string) => {
    setIsLoading(true)

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"
      const response = await fetch(`${apiUrl}/nl/execute`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: command }),
      })

      const data = await response.json()

      const result: CommandResult = {
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        ...data,
      }

      setHistory((prev) => [result, ...prev])
    } catch (error) {
      const errorResult: CommandResult = {
        id: crypto.randomUUID(),
        timestamp: new Date().toISOString(),
        originalText: command,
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
          error: error instanceof Error ? error.message : "Failed to connect to backend",
        },
      }

      setHistory((prev) => [errorResult, ...prev])
    } finally {
      setIsLoading(false)
    }
  }

  const handleExampleClick = (example: string) => {
    handleCommandSubmit(example)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-foreground">NL Security Control</h1>
              <p className="text-sm text-muted-foreground">Natural Language Security System Interface</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left Column - Command Input & Examples */}
          <div className="space-y-6 lg:col-span-1">
            <CommandInput onSubmit={handleCommandSubmit} isLoading={isLoading} />
            <ExampleCommands onExampleClick={handleExampleClick} />
          </div>

          {/* Right Column - Command History */}
          <div className="lg:col-span-2">
            <CommandHistory history={history} />
          </div>
        </div>
      </div>
    </div>
  )
}
