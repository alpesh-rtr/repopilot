import {
  CheckCircle2,
  Database,
  FileCode2,
  FolderGit2,
  Layers,
  Loader2,
  MessageSquareCode,
  RefreshCw,
} from "lucide-react"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress, ProgressLabel, ProgressValue } from "@/components/ui/progress"
import { GitHubLogo } from "@/components/landing/brand"

const STEPS = [
  {
    number: "01",
    title: "GitHub authentication",
    description:
      "Sign in with your existing GitHub account using OAuth. No separate passwords or manual token pasting.",
    meta: "OAuth · read:user",
    icon: GitHubLogo,
  },
  {
    number: "02",
    title: "Repository access",
    description:
      "RepoPilot fetches the public and private repositories your GitHub account already has permission to read.",
    meta: "Org & personal repos",
    icon: FolderGit2,
  },
  {
    number: "03",
    title: "Repository indexing",
    description:
      "Select a repo. Source files are fetched, split into overlapping chunks, embedded, and stored for semantic lookup.",
    meta: "Chunk -> Embed -> Store",
    icon: Database,
  },
  {
    number: "04",
    title: "AI-powered code chat",
    description:
      "Ask questions in plain English. Relevant chunks are retrieved with vector search and passed to an LLM for grounded answers.",
    meta: "Hybrid RAG retrieval",
    icon: MessageSquareCode,
  },
  {
    number: "05",
    title: "Code references",
    description:
      "Answers include exact file paths and line ranges so you can jump straight to the implementation and verify every claim.",
    meta: "path/to/file.ts:42-61",
    icon: FileCode2,
  },
  {
    number: "06",
    title: "Repository management",
    description:
      "Inspect indexing status across all connected repos, trigger a re-index after new commits, or remove a repository anytime.",
    meta: "Status · Re-index · Delete",
    icon: RefreshCw,
  },
]

const INDEX_LOG = [
  { step: "Fetched source tree from GitHub API", value: "312 files", done: true },
  { step: "Filtered lockfiles, binaries & build output", value: "248 kept", done: true },
  { step: "Split source files into syntax-aware chunks", value: "4,182 chunks", done: true },
  { step: "Generated vector embeddings", value: "3,260 / 4,182", done: false },
]

export function PipelineSection() {
  return (
    <section id="how-it-works" className="border-t bg-muted/20">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              How it works
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              From GitHub sign-in to cited answers in six steps.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Every step is transparent—you control which repositories are
            indexed, when embeddings are refreshed, and when they are deleted.
          </p>
        </div>

        {/* 6-step hairline grid */}
        <div className="mt-12 grid grid-cols-1 border-t border-l sm:grid-cols-2 lg:grid-cols-3 rounded-2xl overflow-hidden bg-background">
          {STEPS.map((step) => {
            const Icon = step.icon
            return (
              <div
                key={step.number}
                className="flex flex-col justify-between gap-6 border-r border-b p-6 transition-colors hover:bg-muted/30"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-muted-foreground tabular-nums">
                      {step.number}
                    </span>
                    <span className="inline-flex size-8 items-center justify-center rounded-xl border bg-muted/50 text-foreground">
                      <Icon className="size-4" />
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-lg font-medium tracking-tight text-foreground">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </div>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {step.meta}
                </p>
              </div>
            )
          })}
        </div>

        {/* Compact indexing snapshot */}
        <Card className="mt-8 rounded-3xl shadow-none ring-1 ring-border">
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-3 border-b pb-4">
            <div className="flex items-center gap-2.5">
              <Layers className="size-4 text-primary" />
              <CardTitle className="font-mono text-sm font-medium">
                Indexing job · acme/billing-api
              </CardTitle>
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-muted-foreground">
              <Loader2 className="size-3 animate-spin text-primary" />
              embedding batches
            </span>
          </CardHeader>
          <CardContent className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5 space-y-3">
              <Progress value={78} className="gap-2">
                <ProgressLabel className="text-xs text-muted-foreground">
                  Vector store sync
                </ProgressLabel>
                <ProgressValue className="font-mono text-xs" />
              </Progress>
              <p className="text-xs leading-relaxed text-muted-foreground">
                Each file is chunked with line bounds attached as metadata so
                every retrieved passage maps back to its exact range in the
                repository.
              </p>
            </div>
            <ul className="lg:col-span-7 divide-y rounded-2xl border bg-muted/20">
              {INDEX_LOG.map((entry) => (
                <li
                  key={entry.step}
                  className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs"
                >
                  <span className="flex items-center gap-2 min-w-0">
                    {entry.done ? (
                      <CheckCircle2 className="size-3.5 text-emerald-400 shrink-0" />
                    ) : (
                      <Loader2 className="size-3.5 text-primary animate-spin shrink-0" />
                    )}
                    <span className="truncate text-foreground">{entry.step}</span>
                  </span>
                  <span className="font-mono text-muted-foreground shrink-0 tabular-nums">
                    {entry.value}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
