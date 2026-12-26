import { ArrowRight, Code2, Cpu, Database, Scissors } from "lucide-react"

import { GitHubLogo } from "@/components/landing/brand"

const STAGES = [
  {
    icon: GitHubLogo,
    title: "GitHub integration",
    detail: "OAuth sign-in fetches only the repositories you select.",
    tag: "read-only",
  },
  {
    icon: Scissors,
    title: "Chunking & embeddings",
    detail: "Source files are split into chunks with file path and line bounds.",
    tag: "metadata",
  },
  {
    icon: Database,
    title: "Vector search",
    detail: "Semantic similarity retrieves the highest-signal snippets per query.",
    tag: "top-k",
  },
  {
    icon: Cpu,
    title: "RAG + LLM synthesis",
    detail: "Answers are generated strictly from retrieved code chunks.",
    tag: "grounded",
  },
  {
    icon: Code2,
    title: "Line references",
    detail: "Every claim maps back to exact paths and lines for verification.",
    tag: "verifiable",
  },
]

export function ArchitectureSection() {
  return (
    <section className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Core architecture
          </p>
          <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
            Grounded retrieval, not guesswork.
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
            RepoPilot combines GitHub integration, code indexing, vector search,
            RAG, and LLMs—so answers stay anchored in your actual source tree.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 md:grid-cols-5">
          {STAGES.map((stage, idx) => {
            const Icon = stage.icon
            return (
              <div key={stage.title} className="relative flex flex-col">
                <div className="flex h-full flex-col justify-between gap-4 rounded-2xl border bg-card p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex size-8 items-center justify-center rounded-xl border bg-muted/50 text-foreground">
                      <Icon className="size-4" />
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {stage.tag}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-sm font-medium text-foreground">
                      {stage.title}
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {stage.detail}
                    </p>
                  </div>
                </div>
                {idx < STAGES.length - 1 && (
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden md:block absolute -right-3 top-1/2 z-10 size-3.5 -translate-y-1/2 rounded-full bg-background text-muted-foreground"
                  />
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
