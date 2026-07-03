import { User } from "lucide-react"

export function ProfileAvatar() {
  return (
    <div className="flex flex-col items-center">
      <div className="flex size-20 items-center justify-center rounded-full bg-primary text-primary-foreground">
        <User className="size-8" />
      </div>
    </div>
  )
}
