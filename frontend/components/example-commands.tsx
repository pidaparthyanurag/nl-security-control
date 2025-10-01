"use client"

import { Lightbulb } from "lucide-react"

interface ExampleCommandsProps {
  onExampleClick: (command: string) => void
}

const examples = [
  "arm the system",
  "disarm the system",
  "add user John with pin 4321",
  "add a temporary user Sarah, pin 5678 from today 5pm to Sunday 10am",
  "remove user John",
  "show me all users",
  "My mother-in-law is coming to stay for the weekend, make sure she can arm and disarm our system using passcode 1234",
]

export function ExampleCommands({ onExampleClick }: ExampleCommandsProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-6">
      <div className="mb-4 flex items-center gap-2">
        <Lightbulb className="h-5 w-5 text-warning" />
        <h2 className="text-lg font-semibold text-foreground">Example Commands</h2>
      </div>
      <div className="space-y-2">
        {examples.map((example, index) => (
          <button
            key={index}
            onClick={() => onExampleClick(example)}
            className="w-full rounded-md border border-border bg-background px-3 py-2 text-left text-sm text-foreground transition-colors hover:border-primary hover:bg-accent"
          >
            {example}
          </button>
        ))}
      </div>
    </div>
  )
}
