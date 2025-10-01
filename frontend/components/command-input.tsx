"use client"

import { useState, type FormEvent } from "react"
import { Send } from "lucide-react"

interface CommandInputProps {
  onSubmit: (command: string) => void
  isLoading: boolean
}

export function CommandInput({ onSubmit, isLoading }: CommandInputProps) {
  const [command, setCommand] = useState("")

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (command.trim() && !isLoading) {
      onSubmit(command.trim())
      setCommand("")
    }
  }

  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <h2 className="mb-4 text-lg font-semibold text-foreground">Enter Command</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="command" className="sr-only">
            Security command
          </label>
          <textarea
            id="command"
            rows={4}
            className="w-full rounded-md border border-input bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            placeholder="Type your command here... (e.g., 'arm the system' or 'add user John with pin 1234')"
            value={command}
            onChange={(e) => setCommand(e.target.value)}
            disabled={isLoading}
          />
        </div>
        <button
          type="submit"
          disabled={!command.trim() || isLoading}
          className="flex w-full items-center justify-center gap-2 rounded-md bg-primary px-4 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? (
            <>
              <div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-foreground border-t-transparent" />
              Processing...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Execute Command
            </>
          )}
        </button>
      </form>
    </div>
  )
}
