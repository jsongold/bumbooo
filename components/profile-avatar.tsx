"use client"

import { useState } from "react"
import { User, Sparkles, Rocket, Hexagon, Ghost, Pencil } from "lucide-react"

const PATTERNS = [
  { id: "user", Icon: User, label: "Person" },
  { id: "sparkles", Icon: Sparkles, label: "Sparkles" },
  { id: "rocket", Icon: Rocket, label: "Rocket" },
  { id: "hexagon", Icon: Hexagon, label: "Hexagon" },
  { id: "ghost", Icon: Ghost, label: "Ghost" },
]

export function ProfileAvatar() {
  const [selected, setSelected] = useState(0)
  const [editing, setEditing] = useState(false)
  const Active = PATTERNS[selected].Icon

  return (
    <div className="flex flex-col items-center">
      <button
        type="button"
        onClick={() => setEditing((v) => !v)}
        aria-label="Edit profile icon"
        aria-expanded={editing}
        className="group relative flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground outline-none ring-offset-2 ring-offset-background transition-transform hover:scale-105 focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Active className="size-8" />
        <span className="absolute -bottom-1 -right-1 flex size-7 items-center justify-center rounded-full border-2 border-background bg-card text-muted-foreground transition-colors group-hover:text-foreground">
          <Pencil className="size-3.5" />
        </span>
      </button>

      {editing && (
        <div
          role="radiogroup"
          aria-label="Choose an icon pattern"
          className="mt-4 flex items-center gap-2 rounded-full border border-border bg-card p-1.5"
        >
          {PATTERNS.map((pattern, i) => {
            const { Icon, label, id } = pattern
            const isActive = i === selected
            return (
              <button
                key={id}
                type="button"
                role="radio"
                aria-checked={isActive}
                aria-label={label}
                onClick={() => {
                  setSelected(i)
                  setEditing(false)
                }}
                className={`flex size-9 items-center justify-center rounded-full transition-colors ${
                  isActive
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                <Icon className="size-4.5" />
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
