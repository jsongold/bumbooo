import { LinkCard } from "@/components/link-card"
import { profile, projects } from "@/lib/projects"

export default function Page() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col items-center px-5 py-16">
      <header className="flex flex-col items-center text-center">
        <div className="flex size-20 items-center justify-center rounded-full bg-primary text-2xl font-semibold text-primary-foreground">
          {profile.handle.slice(0, 2)}
        </div>
        <h1 className="mt-5 text-xl font-semibold tracking-tight text-foreground">
          {profile.handle}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground text-pretty">{profile.bio}</p>
      </header>

      <section className="mt-10 flex w-full flex-col gap-3" aria-label="Project links">
        {projects.map((project) => (
          <LinkCard key={project.title} {...project} />
        ))}
      </section>

      <footer className="mt-auto pt-12">
        <p className="text-xs text-muted-foreground">
          {new Date().getFullYear()} {profile.handle}
        </p>
      </footer>
    </main>
  )
}
