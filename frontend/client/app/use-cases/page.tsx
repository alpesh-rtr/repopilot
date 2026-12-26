import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight, Check, Lock, Minus, ShieldCheck, Trash2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { GitHubSignupButton } from "@/components/landing/github-auth-dialog"
import { SiteShell } from "@/components/landing/site-shell"
import { UseCasesSection } from "@/components/landing/use-cases-section"

export const metadata: Metadata = {
  title: "Use cases — RepoPilot",
  description:
    "How developers use RepoPilot to understand unfamiliar codebases, trace flows, debug implementations, and compare indexed RAG against manual search.",
}

const COMPARISON_ROWS = [
  {
    criterion: "Works across thousands of files",
    manual: "Slow tab-hopping",
    generic: "Context limit hit",
    repopilot: "Indexed & chunked",
  },
  {
    criterion: "Search by natural-language intent",
    manual: "Exact regex only",
    generic: "Needs manual paste",
    repopilot: "Semantic vector search",
  },
  {
    criterion: "Verifiable file & line references",
    manual: "Manual lookup",
    generic: "Frequently guessed",
    repopilot: "Attached from chunk metadata",
  },
  {
    criterion: "Keeps up with repo changes",
    manual: "Always local",
    generic: "Re-paste snippets",
    repopilot: "One-click re-index",
  },
  {
    criterion: "Repository access control",
    manual: "Local clone",
    generic: "Copy-paste risk",
    repopilot: "GitHub OAuth, repo-scoped",
  },
  {
    criterion: "Remove indexed data cleanly",
    manual: "N/A",
    generic: "Chat history lingers",
    repopilot: "Deletes repo & vectors",
  },
]

const SECURITY_PILLARS = [
  {
    icon: ShieldCheck,
    title: "GitHub OAuth sign-in",
    body: "Authenticate directly with GitHub. RepoPilot only sees repositories your account already has access to.",
  },
  {
    icon: Lock,
    title: "Explicit repo selection",
    body: "Nothing is indexed automatically when you sign in. You choose exactly which repositories enter the indexing queue.",
  },
  {
    icon: Trash2,
    title: "Clean index removal",
    body: "Removing a repository from your management view clears its stored source chunks and vector embeddings.",
  },
]

export default function UseCasesPage() {
  return (
    <SiteShell>
      {/* Header */}
      <section>
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:leading-[1.08]">
              Built for reading real production codebases.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Understand unfamiliar repos, trace API and auth flows, inspect
              service relationships, and debug by questioning your indexed code.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <GitHubSignupButton size="lg" className="h-11 px-5" />
              <Button
                variant="outline"
                size="lg"
                className="h-11 px-5"
                nativeButton={false}
                render={<Link href="/features" />}
              >
                Explore features
                <ArrowRight className="size-4 text-muted-foreground" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Rich 7 use cases with sticky intro and prompt boxes */}
      <UseCasesSection />

      {/* Comparison Table */}
      <section id="comparison" className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Comparison
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Why indexed RAG beats manual search and raw pasting.
            </h2>
          </div>

          <div className="overflow-hidden rounded-3xl border bg-background">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="pl-6 py-4">Capability</TableHead>
                  <TableHead className="py-4 text-muted-foreground">
                    Manual grep
                  </TableHead>
                  <TableHead className="py-4 text-muted-foreground">
                    Generic LLM chat
                  </TableHead>
                  <TableHead className="pr-6 py-4 text-foreground">
                    RepoPilot
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {COMPARISON_ROWS.map((row) => (
                  <TableRow key={row.criterion}>
                    <TableCell className="pl-6 py-4 font-medium text-foreground">
                      {row.criterion}
                    </TableCell>
                    <TableCell className="py-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Minus className="size-3.5 text-muted-foreground/60" />
                        {row.manual}
                      </span>
                    </TableCell>
                    <TableCell className="py-4 text-xs text-muted-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Minus className="size-3.5 text-muted-foreground/60" />
                        {row.generic}
                      </span>
                    </TableCell>
                    <TableCell className="pr-6 py-4 text-xs font-medium text-foreground">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="size-3.5 text-primary" />
                        {row.repopilot}
                      </span>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* Access & Privacy */}
      <section id="security" className="border-t bg-muted/20">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Access &amp; data control
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Scoped to the repositories you explicitly pick.
            </h2>
          </div>

          <div className="grid grid-cols-1 divide-y rounded-3xl border bg-card md:grid-cols-3 md:divide-x md:divide-y-0 overflow-hidden">
            {SECURITY_PILLARS.map((pillar) => {
              const Icon = pillar.icon
              return (
                <div key={pillar.title} className="p-6 sm:p-8 space-y-4">
                  <span className="inline-flex size-9 items-center justify-center rounded-xl border bg-muted/50 text-foreground">
                    <Icon className="size-4" />
                  </span>
                  <div className="space-y-1.5">
                    <h3 className="font-heading text-lg font-medium text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {pillar.body}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </SiteShell>
  )
}
