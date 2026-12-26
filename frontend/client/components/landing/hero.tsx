import { GitHubSignupButton } from "@/components/landing/github-auth-dialog"
import { RepoChatDemo } from "@/components/landing/repo-chat-demo"

export function Hero() {
  return (
    <section className="relative">
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-24 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="font-heading text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            Understand any GitHub repository without grepping through thousands
            of files.
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Connect your GitHub account, index a repository once, and ask
            questions in plain English. RepoPilot retrieves the right code
            chunks and answers with file paths and exact line references.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <GitHubSignupButton size="lg" className="h-11 px-5" />
          </div>

          <p className="mt-4 font-mono text-xs text-muted-foreground">
            Works with public &amp; private repos you have access to · Re-index
            or remove anytime
          </p>
        </div>

        <div className="mt-12 sm:mt-14">
          <RepoChatDemo />
        </div>
      </div>
    </section>
  )
}
