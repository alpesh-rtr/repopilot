"use client"

import * as React from "react"
import {
  GitBranch,
  Loader2,
  RefreshCw,
  RotateCcw,
  Search,
  Trash2,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Progress } from "@/components/ui/progress"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"

type RepoStatus = "indexed" | "indexing"

type RepoRow = {
  id: string
  name: string
  visibility: "private" | "public"
  branch: string
  chunks: number
  lastIndexed: string
  status: RepoStatus
  progress: number
}

const INITIAL_REPOS: RepoRow[] = [
  {
    id: "billing-api",
    name: "acme/billing-api",
    visibility: "private",
    branch: "main",
    chunks: 4182,
    lastIndexed: "4m ago",
    status: "indexed",
    progress: 100,
  },
  {
    id: "web-dashboard",
    name: "acme/web-dashboard",
    visibility: "private",
    branch: "release/v2",
    chunks: 6840,
    lastIndexed: "1h ago",
    status: "indexed",
    progress: 100,
  },
  {
    id: "ingest-worker",
    name: "acme/ingest-worker",
    visibility: "private",
    branch: "main",
    chunks: 1490,
    lastIndexed: "syncing",
    status: "indexing",
    progress: 64,
  },
  {
    id: "sdk-typescript",
    name: "acme/sdk-typescript",
    visibility: "public",
    branch: "main",
    chunks: 912,
    lastIndexed: "Yesterday",
    status: "indexed",
    progress: 100,
  },
]

export function RepoManagementSection() {
  const [repos, setRepos] = React.useState<RepoRow[]>(INITIAL_REPOS)
  const [query, setQuery] = React.useState("")
  const timersRef = React.useRef<number[]>([])

  React.useEffect(() => {
    const timers = timersRef.current
    return () => {
      timers.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  const filtered = repos.filter((repo) =>
    repo.name.toLowerCase().includes(query.trim().toLowerCase())
  )

  function handleReindex(id: string) {
    setRepos((prev) =>
      prev.map((repo) =>
        repo.id === id
          ? { ...repo, status: "indexing", progress: 28, lastIndexed: "syncing" }
          : repo
      )
    )

    const t1 = window.setTimeout(() => {
      setRepos((prev) =>
        prev.map((repo) =>
          repo.id === id && repo.status === "indexing"
            ? { ...repo, progress: 76 }
            : repo
        )
      )
    }, 650)

    const t2 = window.setTimeout(() => {
      setRepos((prev) =>
        prev.map((repo) =>
          repo.id === id
            ? {
                ...repo,
                status: "indexed",
                progress: 100,
                lastIndexed: "just now",
              }
            : repo
        )
      )
    }, 1450)

    timersRef.current.push(t1, t2)
  }

  function handleRemove(id: string) {
    setRepos((prev) => prev.filter((repo) => repo.id !== id))
  }

  function handleReset() {
    setRepos(INITIAL_REPOS)
    setQuery("")
  }

  return (
    <section id="repositories" className="border-t">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              Repository management
            </p>
            <h2 className="mt-2 font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
              Full visibility over every indexed repo.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Track status, chunk counts, and freshness in one place. Try
            filtering, re-indexing, or removing a row in the preview below.
          </p>
        </div>

        <TooltipProvider>
          <Card className="mt-10 rounded-3xl shadow-none ring-1 ring-border">
            <CardHeader className="flex flex-col gap-3 border-b pb-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <CardTitle className="text-base">Connected repositories</CardTitle>
                <CardDescription className="font-mono text-xs mt-0.5 tabular-nums">
                  {repos.length} active ·{" "}
                  {repos.reduce((acc, r) => acc + r.chunks, 0).toLocaleString()}{" "}
                  chunks stored
                </CardDescription>
              </div>

              <div className="flex items-center gap-2">
                <div className="relative w-full sm:w-64">
                  <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter repositories..."
                    aria-label="Filter repositories"
                    className="h-9 pl-8 rounded-full text-xs"
                  />
                </div>
                {repos.length < INITIAL_REPOS.length && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleReset}
                    className="h-9 shrink-0"
                  >
                    <RotateCcw className="size-3.5" />
                    Reset
                  </Button>
                )}
              </div>
            </CardHeader>

            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Repository</TableHead>
                    <TableHead>Branch</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Chunks</TableHead>
                    <TableHead className="hidden md:table-cell">
                      Last indexed
                    </TableHead>
                    <TableHead className="pr-6 text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={6}
                        className="py-10 text-center text-sm text-muted-foreground"
                      >
                        No matching repositories.{" "}
                        <button
                          type="button"
                          onClick={handleReset}
                          className="underline underline-offset-4 text-foreground hover:text-primary"
                        >
                          Restore sample list
                        </button>
                      </TableCell>
                    </TableRow>
                  ) : (
                    filtered.map((repo) => (
                      <TableRow key={repo.id}>
                        <TableCell className="pl-6">
                          <div className="flex items-center gap-2.5">
                            <span className="font-mono text-xs font-medium text-foreground">
                              {repo.name}
                            </span>
                            <span className="font-mono text-[11px] text-muted-foreground">
                              {repo.visibility}
                            </span>
                          </div>
                        </TableCell>
                        <TableCell>
                          <span className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground">
                            <GitBranch className="size-3" />
                            {repo.branch}
                          </span>
                        </TableCell>
                        <TableCell>
                          {repo.status === "indexed" ? (
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                              <span className="size-1.5 rounded-full bg-emerald-500" />
                              indexed
                            </span>
                          ) : (
                            <div className="flex items-center gap-2.5 min-w-28">
                              <Loader2 className="size-3.5 animate-spin text-primary shrink-0" />
                              <Progress
                                value={repo.progress}
                                className="w-20 gap-0"
                              />
                              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                                {repo.progress}%
                              </span>
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="text-right font-mono text-xs text-muted-foreground tabular-nums">
                          {repo.chunks.toLocaleString()}
                        </TableCell>
                        <TableCell className="hidden md:table-cell font-mono text-xs text-muted-foreground">
                          {repo.lastIndexed}
                        </TableCell>
                        <TableCell className="pr-6 text-right">
                          <div className="inline-flex items-center justify-end gap-1">
                            <Tooltip>
                              <TooltipTrigger
                                render={
                                  <Button
                                    variant="ghost"
                                    size="icon-xs"
                                    disabled={repo.status === "indexing"}
                                    onClick={() => handleReindex(repo.id)}
                                    aria-label={`Re-index ${repo.name}`}
                                  />
                                }
                              >
                                <RefreshCw className="size-3.5" />
                              </TooltipTrigger>
                              <TooltipContent>Re-index</TooltipContent>
                            </Tooltip>

                            <Tooltip>
                              <TooltipTrigger
                                render={
                                  <Button
                                    variant="ghost"
                                    size="icon-xs"
                                    onClick={() => handleRemove(repo.id)}
                                    aria-label={`Remove ${repo.name}`}
                                    className="text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                                  />
                                }
                              >
                                <Trash2 className="size-3.5" />
                              </TooltipTrigger>
                              <TooltipContent>Remove repository</TooltipContent>
                            </Tooltip>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TooltipProvider>
      </div>
    </section>
  )
}
