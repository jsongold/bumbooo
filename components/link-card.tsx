import { ArrowUpRight } from "lucide-react"
import type { Project } from "@/lib/projects"

export function LinkCard({ title, description, href }: Project) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between gap-4 rounded-xl border border-border bg-card px-5 py-4 transition-colors hover:border-foreground/30 hover:bg-accent"
    >
      <div className="min-w-0">
        <p className="truncate font-medium text-card-foreground">{title}</p>
        <p className="truncate text-sm text-muted-foreground">{description}</p>
      </div>
      <ArrowUpRight className="size-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground" />
    </a>
  )
}
