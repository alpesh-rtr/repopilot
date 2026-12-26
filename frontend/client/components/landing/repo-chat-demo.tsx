"use client"

import * as React from "react"
import Image from "next/image"
import {
  CheckCircle2,
  CornerDownLeft,
  FileCode2,
  GitBranch,
  SearchCode,
  Sparkles,
} from "lucide-react"

import {
  Bubble,
  BubbleContent,
} from "@/components/ui/bubble"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import {
  Message,
  MessageAvatar,
  MessageContent,
  MessageGroup,
  MessageHeader,
} from "@/components/ui/message"
import { Separator } from "@/components/ui/separator"
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs"
import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceTitle,
} from "@/components/ui/trace"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"
import { cn } from "cn"

type Snippet = {
  id: string
  path: string
  lines: string
  startLine: number
  language: string
  highlightedLines: number[]
  code: string
  similarity: string
}

type Scenario = {
  id: string
  label: string
  repo: string
  branch: string
  question: string
  traceSteps: { label: string; detail: string }[]
  retrievedChunks: number
  latency: string
  answerParts: {
    heading: string
    body: string
    citationId: string
  }[]
  snippets: Snippet[]
}

const SCENARIOS: Scenario[] = [
  {
    id: "auth",
    label: "Auth middleware",
    repo: "acme/billing-api",
    branch: "main",
    question: "How are session tokens verified and where do role checks run?",
    traceSteps: [
      { label: "Embedded query", detail: "1536d" },
      { label: "Vector search across 4,182 chunks", detail: "6 hits" },
      { label: "Read src/middleware/auth.ts & src/guards/rbac.ts", detail: "340ms" },
    ],
    retrievedChunks: 6,
    latency: "1.4s",
    answerParts: [
      {
        heading: "1. Session token verification",
        body: "Incoming requests hit verifySession(), which extracts the Bearer header, checks Redis revocation before verifying the JWT signature, and attaches req.user.",
        citationId: "auth-mw",
      },
      {
        heading: "2. Role-based authorization",
        body: "Protected handlers wrap route callbacks with requireRole(). It rejects requests missing any required scope with HTTP 403 and logs the denied action.",
        citationId: "rbac-guard",
      },
    ],
    snippets: [
      {
        id: "auth-mw",
        path: "src/middleware/auth.ts",
        lines: "42–61",
        startLine: 42,
        language: "typescript",
        highlightedLines: [47, 48, 49, 54],
        similarity: "0.94",
        code: `export async function verifySession(req: Request, res: Response, next: Next) {
  const header = req.headers.authorization
  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ error: "missing_token" })
  }

  const token = header.slice(7)
  const revoked = await redis.exists(\`revoked:\${token}\`)
  if (revoked) return res.status(401).json({ error: "token_revoked" })

  try {
    const payload = jwt.verify(token, env.JWT_PUBLIC_KEY, {
      algorithms: ["RS256"],
    }) as SessionClaims
    req.user = { id: payload.sub, roles: payload.roles, orgId: payload.org }
    return next()
  } catch {
    return res.status(401).json({ error: "invalid_token" })
  }
}`,
      },
      {
        id: "rbac-guard",
        path: "src/guards/rbac.ts",
        lines: "18–33",
        startLine: 18,
        language: "typescript",
        highlightedLines: [21, 22, 23, 27],
        similarity: "0.89",
        code: `export function requireRole(...allowed: OrgRole[]) {
  return (req: Request, res: Response, next: Next) => {
    const roles = req.user?.roles ?? []
    const permitted = allowed.some((role) => roles.includes(role))

    if (!permitted) {
      audit.warn("auth.denied", {
        userId: req.user?.id,
        path: req.path,
        required: allowed,
      })
      return res.status(403).json({ error: "forbidden" })
    }

    return next()
  }
}`,
      },
    ],
  },
  {
    id: "api-flow",
    label: "API request flow",
    repo: "acme/repopilot-core",
    branch: "main",
    question: "Walk through what happens when POST /api/repos/:id/query runs.",
    traceSteps: [
      { label: "Matched route definition", detail: "app/api" },
      { label: "Traced ragService.answerQuestion()", detail: "4 calls" },
      { label: "Collected schema, vector query, and stream handler", detail: "290ms" },
    ],
    retrievedChunks: 5,
    latency: "1.2s",
    answerParts: [
      {
        heading: "1. Request validation & ownership check",
        body: "The route handler parses the question with Zod and confirms the signed-in GitHub user has an indexed record for the requested repoId.",
        citationId: "route-handler",
      },
      {
        heading: "2. Top-k semantic retrieval",
        body: "queryChunks() embeds the prompt and runs a cosine similarity search filtered by repoId, returning the 8 highest-scoring chunks with line bounds.",
        citationId: "vector-search",
      },
    ],
    snippets: [
      {
        id: "route-handler",
        path: "app/api/repos/[id]/query/route.ts",
        lines: "14–31",
        startLine: 14,
        language: "typescript",
        highlightedLines: [17, 18, 22, 23, 24],
        similarity: "0.96",
        code: `export async function POST(req: Request, { params }: RouteContext) {
  const session = await getSession()
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

  const { question } = QuerySchema.parse(await req.json())
  const repo = await db.repository.findFirst({
    where: { id: params.id, userId: session.userId, status: "INDEXED" },
  })
  if (!repo) return NextResponse.json({ error: "Not found" }, { status: 404 })

  const chunks = await queryChunks({ repoId: repo.id, question, limit: 8 })
  const stream = await generateCitedAnswer({ question, chunks })

  return new Response(stream, {
    headers: { "Content-Type": "text/event-stream" },
  })
}`,
      },
      {
        id: "vector-search",
        path: "lib/rag/search.ts",
        lines: "28–44",
        startLine: 28,
        language: "typescript",
        highlightedLines: [32, 33, 34, 35, 36],
        similarity: "0.91",
        code: `export async function queryChunks({ repoId, question, limit }: SearchArgs) {
  const embedding = await embedText(question)

  return db.$queryRaw<CodeChunk[]>\`
    SELECT id, file_path, start_line, end_line, content,
           1 - (embedding <=> \${embedding}::vector) AS score
    FROM code_chunks
    WHERE repository_id = \${repoId}
    ORDER BY embedding <=> \${embedding}::vector
    LIMIT \${limit}
  \`
}`,
      },
    ],
  },
  {
    id: "bug",
    label: "Webhook bug",
    repo: "acme/repopilot-core",
    branch: "main",
    question: "Why do deleted files still show up in chat answers after re-indexing?",
    traceSteps: [
      { label: "Searched re-index pipeline", detail: "workers/" },
      { label: "Inspected upsert and cleanup queries", detail: "3 files" },
      { label: "Found missing deleteMany() before commit", detail: "410ms" },
    ],
    retrievedChunks: 4,
    latency: "1.6s",
    answerParts: [
      {
        heading: "Root cause: stale vectors are never pruned",
        body: "reindexRepository() upserts chunks for files present in the latest commit tree, but never removes rows for file paths that disappeared since lastCommitSha.",
        citationId: "reindex-worker",
      },
      {
        heading: "Recommended fix",
        body: "Pass the active file paths into pruneDeletedChunks() inside the same transaction so answers stop citing deleted files immediately.",
        citationId: "prune-fix",
      },
    ],
    snippets: [
      {
        id: "reindex-worker",
        path: "workers/reindex.ts",
        lines: "64–81",
        startLine: 64,
        language: "typescript",
        highlightedLines: [72, 73, 74, 75],
        similarity: "0.95",
        code: `export async function reindexRepository(repoId: string, headSha: string) {
  const files = await github.fetchSourceTree(repoId, headSha)

  for (const file of files) {
    const chunks = splitIntoChunks(file.path, file.content)
    const vectors = await embedBatch(chunks)
    await store.upsertChunks(repoId, file.path, vectors)
  }

  // Bug: deleted files from the previous commit remain in code_chunks
  await db.repository.update({
    where: { id: repoId },
    data: { status: "INDEXED", lastCommitSha: headSha },
  })
}`,
      },
      {
        id: "prune-fix",
        path: "workers/reindex.ts",
        lines: "73–80",
        startLine: 73,
        language: "typescript",
        highlightedLines: [74, 75, 76, 77],
        similarity: "0.90",
        code: `  const activePaths = files.map((file) => file.path)
  await db.codeChunk.deleteMany({
    where: {
      repositoryId: repoId,
      filePath: { notIn: activePaths },
    },
  })`,
      },
    ],
  },
]

function HighlightedSnippet({ snippet }: { snippet: Snippet }) {
  const lines = useHighlightedCode(snippet.code, snippet.language)

  return (
    <CodeBlock className="h-full rounded-2xl border bg-background shadow-none ring-0">
      <CodeBlockHeader className="border-b px-4 py-2.5">
        <div className="flex min-w-0 items-center gap-2">
          <FileCode2 className="size-3.5 text-muted-foreground shrink-0" />
          <CodeBlockTitle className="font-mono text-xs font-medium text-foreground">
            {snippet.path}
          </CodeBlockTitle>
        </div>
        <div className="ms-auto flex items-center gap-3 font-mono text-[11px] text-muted-foreground tabular-nums">
          <span>L{snippet.lines}</span>
          <span className="hidden sm:inline">{snippet.similarity}</span>
        </div>
        <CodeBlockActions className="ms-0">
          <CodeBlockCopyButton value={snippet.code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent
        lineNumbers
        startLine={snippet.startLine}
        className="px-4 py-3.5 text-[12px] leading-[1.65] max-h-[340px]"
      >
        {lines.map((line, i) => {
          const lineNumber = snippet.startLine + i
          const isHighlighted = snippet.highlightedLines.includes(lineNumber)
          return (
            <CodeBlockLine
              key={lineNumber}
              variant={isHighlighted ? "highlighted" : "default"}
              className={cn(
                "-mx-4 px-4",
                isHighlighted &&
                  "bg-primary/8 dark:bg-primary/15 border-l-2 border-primary"
              )}
            >
              {line}
            </CodeBlockLine>
          )
        })}
      </CodeBlockContent>
    </CodeBlock>
  )
}

export function RepoChatDemo() {
  const [scenarioId, setScenarioId] = React.useState(SCENARIOS[0].id)
  const scenario =
    SCENARIOS.find((item) => item.id === scenarioId) ?? SCENARIOS[0]
  const [activeSnippetId, setActiveSnippetId] = React.useState(
    SCENARIOS[0].snippets[0].id
  )

  const handleScenarioChange = (value: string) => {
    setScenarioId(value)
    const next = SCENARIOS.find((item) => item.id === value)
    if (next) {
      setActiveSnippetId(next.snippets[0].id)
    }
  }

  const activeSnippet =
    scenario.snippets.find((s) => s.id === activeSnippetId) ??
    scenario.snippets[0]

  return (
    <div className="rounded-3xl border bg-card shadow-sm overflow-hidden">
      {/* Window chrome */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b bg-muted/40 px-4 py-2.5 sm:px-5">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
            <span className="size-2.5 rounded-full bg-border" />
          </div>
          <Separator orientation="vertical" className="h-4 mx-0.5 hidden sm:block" />
          <span className="font-mono text-xs text-foreground font-medium truncate">
            {scenario.repo}
          </span>
          <span className="hidden sm:inline-flex items-center gap-1 font-mono text-[11px] text-muted-foreground">
            <GitBranch className="size-3" />
            {scenario.branch}
          </span>
        </div>

        <Tabs
          value={scenarioId}
          onValueChange={(value) => handleScenarioChange(String(value))}
        >
          <TabsList className="h-8 bg-background/80 border">
            {SCENARIOS.map((item) => (
              <TabsTrigger
                key={item.id}
                value={item.id}
                className="text-xs px-2.5 py-0.5 h-6"
              >
                {item.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      {/* Main split pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Chat pane */}
        <div className="lg:col-span-6 flex flex-col justify-between border-b lg:border-b-0 lg:border-r p-4 sm:p-5 gap-5">
          <MessageGroup className="gap-4">
            <Message align="end">
              <MessageContent>
                <Bubble variant="secondary" align="end" className="max-w-[90%]">
                  <BubbleContent className="text-[13px] rounded-2xl px-3.5 py-2">
                    {scenario.question}
                  </BubbleContent>
                </Bubble>
              </MessageContent>
            </Message>

            <Message align="start">
              <MessageAvatar className="self-start mt-0.5 size-7 rounded-lg bg-foreground">
                <Image
                  src="/repopilot-favicon.svg"
                  alt="RepoPilot"
                  width={28}
                  height={28}
                  unoptimized
                  className="size-7 rounded-lg"
                />
              </MessageAvatar>
              <MessageContent className="gap-3">
                <MessageHeader className="px-0 gap-2 text-xs">
                  <span className="font-medium text-foreground">RepoPilot</span>
                  <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                    {scenario.retrievedChunks} chunks · {scenario.latency}
                  </span>
                </MessageHeader>

                <Trace className="gap-1.5">
                  <TraceCollapsible defaultOpen>
                    <TraceCollapsibleTrigger className="text-xs">
                      <TraceLine>
                        <TraceIcon>
                          <SearchCode className="size-3.5" />
                        </TraceIcon>
                        <TraceTitle>Retrieved context</TraceTitle>
                        <TraceDescription>
                          {scenario.snippets.length} files cited
                        </TraceDescription>
                      </TraceLine>
                    </TraceCollapsibleTrigger>
                    <TraceCollapsibleContent>
                      <ul className="space-y-1.5 text-xs font-mono">
                        {scenario.traceSteps.map((step) => (
                          <li
                            key={step.label}
                            className="flex items-center justify-between gap-3"
                          >
                            <span className="flex items-center gap-1.5 min-w-0 truncate">
                              <CheckCircle2 className="size-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                              <span className="truncate">{step.label}</span>
                            </span>
                            <span className="text-muted-foreground/70 shrink-0 tabular-nums">
                              {step.detail}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </TraceCollapsibleContent>
                  </TraceCollapsible>
                </Trace>

                <div className="space-y-3 text-[13px] leading-relaxed">
                  {scenario.answerParts.map((part) => {
                    const snippet = scenario.snippets.find(
                      (s) => s.id === part.citationId
                    )
                    const isSelected = activeSnippet.id === part.citationId

                    return (
                      <div key={part.heading} className="space-y-1">
                        <p className="font-medium text-foreground">
                          {part.heading}
                        </p>
                        <p className="text-muted-foreground">{part.body}</p>
                        {snippet && (
                          <button
                            type="button"
                            onClick={() => setActiveSnippetId(snippet.id)}
                            className={cn(
                              "mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] transition-colors underline underline-offset-4 decoration-border",
                              isSelected
                                ? "text-foreground decoration-primary"
                                : "text-muted-foreground hover:text-foreground"
                            )}
                          >
                            <FileCode2 className="size-3 shrink-0 text-primary" />
                            <span>
                              {snippet.path}:{snippet.lines}
                            </span>
                          </button>
                        )}
                      </div>
                    )
                  })}
                </div>
              </MessageContent>
            </Message>
          </MessageGroup>

          {/* Mock composer footer */}
          <div className="flex items-center gap-2 rounded-2xl border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
            <Sparkles className="size-3.5 shrink-0 text-muted-foreground/70" />
            <span className="truncate">
              Ask a follow-up about {scenario.repo}...
            </span>
            <span className="ms-auto inline-flex items-center justify-center rounded-md border bg-background px-1.5 py-0.5 font-mono text-[10px]">
              <CornerDownLeft className="size-2.5" />
            </span>
          </div>
        </div>

        {/* Source viewer pane */}
        <div className="lg:col-span-6 flex flex-col bg-muted/20 p-4 sm:p-5 gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Referenced source
            </span>
            <div className="flex flex-wrap items-center gap-3">
              {scenario.snippets.map((snippet) => {
                const isSelected = activeSnippet.id === snippet.id
                const shortName = snippet.path.split("/").pop()
                return (
                  <button
                    key={snippet.id}
                    type="button"
                    onClick={() => setActiveSnippetId(snippet.id)}
                    className={cn(
                      "font-mono text-[11px] transition-colors",
                      isSelected
                        ? "text-foreground underline underline-offset-4 decoration-primary"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {shortName}:{snippet.lines}
                  </button>
                )
              })}
            </div>
          </div>

          <HighlightedSnippet snippet={activeSnippet} />
        </div>
      </div>
    </div>
  )
}
