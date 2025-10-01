"use client"

import { format } from "date-fns"
import { CheckCircle2, XCircle, Clock } from "lucide-react"
import type { CommandResult } from "./security-control"

interface CommandHistoryProps {
  history: CommandResult[]
}

export function CommandHistory({ history }: CommandHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-12 text-center">
        <Clock className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
        <h3 className="mb-2 text-lg font-semibold text-foreground">No Commands Yet</h3>
        <p className="text-sm text-muted-foreground">
          Execute a command to see the results here. Try one of the example commands to get started.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-foreground">Command History</h2>
      <div className="space-y-4">
        {history.map((item) => (
          <div key={item.id} className="rounded-lg border border-border bg-card p-6">
            {/* Header */}
            <div className="mb-4 flex items-start justify-between">
              <div className="flex items-center gap-2">
                {item.result.success ? (
                  <CheckCircle2 className="h-5 w-5 text-success" />
                ) : (
                  <XCircle className="h-5 w-5 text-destructive" />
                )}
                <span className="font-medium text-foreground">{item.result.success ? "Success" : "Error"}</span>
              </div>
              <time className="text-xs text-muted-foreground">
                {format(new Date(item.timestamp), "MMM d, yyyy h:mm:ss a")}
              </time>
            </div>

            {/* Original Command */}
            <div className="mb-4">
              <h4 className="mb-2 text-sm font-medium text-muted-foreground">Original Command</h4>
              <p className="rounded-md bg-background p-3 font-mono text-sm text-foreground">{item.originalText}</p>
            </div>

            {/* Interpretation */}
            <div className="mb-4">
              <h4 className="mb-2 text-sm font-medium text-muted-foreground">Interpretation</h4>
              <div className="space-y-2 rounded-md bg-background p-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-muted-foreground">Intent:</span>
                  <span className="rounded bg-primary/20 px-2 py-0.5 font-mono text-xs text-primary">
                    {item.interpretation.intent}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    ({Math.round(item.interpretation.confidence * 100)}% confidence)
                  </span>
                </div>
                {Object.keys(item.interpretation.entities).length > 0 && (
                  <div>
                    <span className="text-xs font-medium text-muted-foreground">Entities:</span>
                    <pre className="mt-1 overflow-x-auto font-mono text-xs text-foreground">
                      {JSON.stringify(item.interpretation.entities, null, 2)}
                    </pre>
                  </div>
                )}
              </div>
            </div>

            {/* API Call */}
            <div className="mb-4">
              <h4 className="mb-2 text-sm font-medium text-muted-foreground">API Call</h4>
              <div className="space-y-2 rounded-md bg-background p-3">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-secondary px-2 py-0.5 font-mono text-xs text-secondary-foreground">
                    {item.apiCall.method}
                  </span>
                  <span className="font-mono text-xs text-foreground">{item.apiCall.endpoint}</span>
                </div>
                {item.apiCall.payload && (
                  <pre className="overflow-x-auto font-mono text-xs text-foreground">
                    {JSON.stringify(item.apiCall.payload, null, 2)}
                  </pre>
                )}
              </div>
            </div>

            {/* Result */}
            <div>
              <h4 className="mb-2 text-sm font-medium text-muted-foreground">Response</h4>
              <div className="rounded-md bg-background p-3">
                {item.result.error ? (
                  <p className="text-sm text-destructive">{item.result.error}</p>
                ) : (
                  <pre className="overflow-x-auto font-mono text-xs text-foreground">
                    {JSON.stringify(item.result.data, null, 2)}
                  </pre>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
