import type { Metadata } from "next"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { FeaturesShowcase } from "@/components/landing/features-showcase"
import { GitHubSignupButton } from "@/components/landing/github-auth-dialog"
import { RepoManagementSection } from "@/components/landing/repo-management-section"
import { SiteShell } from "@/components/landing/site-shell"

export const metadata: Metadata = {
  title: "Features — RepoPilot",
  description:
    "Explore GitHub authentication, semantic code indexing, RAG chat, line-level citations, and repository management in RepoPilot.",
}

const FEATURE_MATRIX = [
  {
    feature: "GitHub Authentication",
    category: "Access",
    detail: "Sign in securely using your existing GitHub account via OAuth.",
    control: "OAuth session",
  },
  {
    feature: "Repository Access",
    category: "Access",
    detail: "Lists public and private repositories your GitHub user can read.",
    control: "Opt-in selection",
  },
  {
    feature: "Source Code Chunking",
    category: "Indexing",
    detail: "Splits fetched files into smaller chunks with start and end lines.",
    control: "Automatic on index",
  },
  {
    feature: "Vector Embeddings",
    category: "Indexing",
    detail: "Generates embeddings per chunk and stores them for semantic search.",
    control: "Per-repo namespace",
  },
  {
    feature: "AI-Powered Code Chat",
    category: "Search & Chat",
    detail: "Retrieves top relevant chunks via vector search and synthesizes answers.",
    control: "Natural-language prompt",
  },
  {
    feature: "File & Line Citations",
    category: "Verification",
    detail: "Includes exact file paths and line ranges so you can verify answers.",
    control: "Inline references",
  },
  {
    feature: "Indexing Status Tracking",
    category: "Management",
    detail: "View ready and syncing states alongside stored chunk counts.",
    control: "Live repo table",
  },
  {
    feature: "Re-index & Remove",
    category: "Management",
    detail: "Refresh embeddings after new commits or delete a repo and its vectors.",
    control: "One-click actions",
  },
]

export default function FeaturesPage() {
  return (
    <SiteShell>
      {/* Editorial features header + interactive tabs */}
      <section className="border-b">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="font-heading text-4xl font-semibold tracking-tight sm:text-5xl lg:leading-[1.08]">
              Everything you need to explore a repository with confidence.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              From GitHub OAuth and chunked vector indexing to cited answers and
              one-click re-indexing—inspect each capability below.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <GitHubSignupButton size="lg" className="h-11 px-5" />
              <Button
                variant="outline"
                size="lg"
                className="h-11 px-5"
                nativeButton={false}
                render={<Link href="/use-cases" />}
              >
                See use cases
                <ArrowRight className="size-4 text-muted-foreground" />
              </Button>
            </div>
          </div>

          <div id="indexing" className="mt-12">
            <FeaturesShowcase />
          </div>
        </div>
      </section>

      {/* Capability matrix */}
      <section id="matrix" className="bg-muted/20">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Capability matrix
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Every core feature at a glance.
            </h2>
          </div>

          <div className="overflow-hidden rounded-3xl border bg-background">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/40 hover:bg-muted/40">
                  <TableHead className="pl-6 py-4">Feature</TableHead>
                  <TableHead className="py-4">Category</TableHead>
                  <TableHead className="py-4">What it does</TableHead>
                  <TableHead className="pr-6 py-4 text-right">Control</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {FEATURE_MATRIX.map((row) => (
                  <TableRow key={row.feature}>
                    <TableCell className="pl-6 py-4 font-medium text-foreground">
                      {row.feature}
                    </TableCell>
                    <TableCell className="py-4 font-mono text-xs text-muted-foreground">
                      {row.category}
                    </TableCell>
                    <TableCell className="py-4 text-sm text-muted-foreground whitespace-normal max-w-md">
                      {row.detail}
                    </TableCell>
                    <TableCell className="pr-6 py-4 text-right font-mono text-xs text-muted-foreground">
                      {row.control}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </section>

      {/* Interactive Repository Management card */}
      <RepoManagementSection />
    </SiteShell>
  )
}
