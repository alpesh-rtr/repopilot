import { ArrowRight } from "lucide-react"

const USE_CASES = [
  {
    index: "01",
    title: "Onboard to an unfamiliar codebase",
    description:
      "Get oriented across entry points, folder layout, and core domain modules in minutes instead of a week of tab-hopping.",
    prompt: "Give me an overview of this repo and where the main server boots.",
  },
  {
    index: "02",
    title: "Find where a feature is implemented",
    description:
      "Search by intent instead of guessing exact symbol names or grep patterns.",
    prompt: "Where is invoice PDF generation triggered and saved?",
  },
  {
    index: "03",
    title: "Map API endpoints and request flows",
    description:
      "Trace a route handler through validation, middleware, database queries, and response serialization.",
    prompt: "Trace POST /api/webhooks/stripe from signature check to DB write.",
  },
  {
    index: "04",
    title: "Trace authentication and authorization",
    description:
      "Verify how sessions, OAuth callbacks, tokens, and role checks protect routes across the app.",
    prompt: "Which middleware checks admin permissions before mutating billing?",
  },
  {
    index: "05",
    title: "See class and service relationships",
    description:
      "Understand how controllers, workers, queues, and shared services depend on each other before making a change.",
    prompt: "Which services call EmbeddingClient and how are retries handled?",
  },
  {
    index: "06",
    title: "Understand dependencies and architecture",
    description:
      "Inspect how packages, config, and internal modules fit together across monorepos or multi-service projects.",
    prompt: "How does the background worker share types with the Next.js app?",
  },
  {
    index: "07",
    title: "Debug by questioning the implementation",
    description:
      "Ask about edge cases, missing guards, or state transitions directly against the indexed source code.",
    prompt: "Why would a deleted file still appear in search results after sync?",
  },
]

export function UseCasesSection() {
  return (
    <section id="use-cases" className="border-t bg-muted/20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Use cases
            </p>
            <h2 className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Built for the questions developers actually ask.
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Instead of manually opening dozens of files, ask directly and
              inspect the exact source lines RepoPilot retrieved.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y border-t border-b">
            {USE_CASES.map((item) => (
              <div
                key={item.index}
                className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:gap-6 sm:items-start"
              >
                <div className="sm:col-span-6 flex items-start gap-3.5">
                  <span className="font-mono text-xs text-muted-foreground tabular-nums pt-0.5">
                    {item.index}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-heading text-base font-medium text-foreground">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
                <div className="sm:col-span-6">
                  <div className="flex items-start gap-2 rounded-2xl border bg-background px-3.5 py-2.5 text-xs font-mono leading-relaxed text-foreground">
                    <ArrowRight className="size-3.5 mt-0.5 shrink-0 text-primary" />
                    <span>&ldquo;{item.prompt}&rdquo;</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
