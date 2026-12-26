"use client"

import {
  CheckCircle2,
  Database,
  FileCode2,
  MessageSquareCode,
  RefreshCw,
} from "lucide-react"

import { Card, CardContent } from "@/components/ui/card"
import {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockTitle,
} from "@/components/ui/code-block"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { useHighlightedCode } from "@/hooks/use-highlighted-code"

const CHUNK_SAMPLE = `{
  "repository": "acme/billing-api",
  "commit_sha": "8f2a9c4",
  "file_path": "src/middleware/auth.ts",
  "start_line": 42,
  "end_line": 61,
  "language": "typescript",
  "symbol": "verifySession",
  "tokens": 184
}`

const SEARCH_RESULT_SAMPLE = `SELECT file_path, start_line, end_line,
       1 - (embedding <=> $1::vector) AS similarity
FROM code_chunks
WHERE repository_id = $2
ORDER BY embedding <=> $1::vector
LIMIT 8;`

const CITATION_SAMPLE = `// Answer fragment mapped to indexed line metadata
{
  "claim": "Checks Redis revocation before verifying JWT signature",
  "source": "src/middleware/auth.ts",
  "lines": [47, 54],
  "verified_chunk_id": "chk_01J4K9M8..."
}`

const REINDEX_SAMPLE = `{
  "repository_id": "repo_billing_api",
  "action": "reindex",
  "files_scanned": 248,
  "chunks_upserted": 4182,
  "deleted_paths_pruned": 3,
  "status": "indexed"
}`

function SampleCodeCard({
  title,
  language,
  code,
  meta,
}: {
  title: string
  language: string
  code: string
  meta: string
}) {
  const lines = useHighlightedCode(code, language)

  return (
    <CodeBlock className="rounded-2xl border bg-background shadow-none ring-0">
      <CodeBlockHeader className="border-b px-4 py-2.5">
        <FileCode2 className="size-3.5 text-muted-foreground shrink-0" />
        <CodeBlockTitle className="font-mono text-xs font-medium text-foreground">
          {title}
        </CodeBlockTitle>
        <span className="ms-auto font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          {meta}
        </span>
        <CodeBlockActions className="ms-0">
          <CodeBlockCopyButton value={code} />
        </CodeBlockActions>
      </CodeBlockHeader>
      <CodeBlockContent className="px-4 py-4 text-[12px] leading-[1.7]">
        {lines.map((line, idx) => (
          <span key={idx} className="block min-h-lh">
            {line}
          </span>
        ))}
      </CodeBlockContent>
    </CodeBlock>
  )
}

const CAPABILITY_TABS = [
  {
    id: "indexing",
    label: "Indexing & chunks",
    icon: Database,
    heading: "Source files split with line-level metadata intact.",
    summary:
      "When you select a repository, RepoPilot fetches its source files from GitHub, skips lockfiles and binaries, splits code into smaller chunks, generates embeddings, and stores every chunk alongside its exact file path and line range.",
    bullets: [
      "Preserves start_line and end_line on every stored chunk",
      "Tracks commit SHA so re-indexes know what changed",
      "Skips generated assets, binaries, and dependency folders",
    ],
    sampleTitle: "chunk-metadata.json",
    sampleLanguage: "json",
    sampleMeta: "stored metadata",
    sampleCode: CHUNK_SAMPLE,
  },
  {
    id: "chat",
    label: "RAG code chat",
    icon: MessageSquareCode,
    heading: "Semantic vector lookup before the LLM writes a word.",
    summary:
      "Every question you ask is embedded and matched against your repository's vector store. Only the highest-scoring code chunks are sent to the model so answers reflect how your repo actually works.",
    bullets: [
      "Scoped strictly to the repository you selected",
      "Retrieves relevant snippets even without exact symbol names",
      "Handles multi-file traces across routes, middleware, and services",
    ],
    sampleTitle: "retrieve-chunks.sql",
    sampleLanguage: "sql",
    sampleMeta: "pgvector query",
    sampleCode: SEARCH_RESULT_SAMPLE,
  },
  {
    id: "citations",
    label: "Code references",
    icon: FileCode2,
    heading: "Verify every claim against the exact lines in source.",
    summary:
      "RepoPilot attaches file paths and line references directly to answers so you can inspect the real function, middleware, or schema instead of taking an AI explanation on faith.",
    bullets: [
      "Every retrieved chunk carries its exact line bounds",
      "Jump straight from an explanation to the matching snippet",
      "Spot bugs and missing guards quickly during debugging",
    ],
    sampleTitle: "citation-payload.json",
    sampleLanguage: "json",
    sampleMeta: "line reference",
    sampleCode: CITATION_SAMPLE,
  },
  {
    id: "management",
    label: "Repo management",
    icon: RefreshCw,
    heading: "Re-index on push or remove embeddings in one click.",
    summary:
      "Manage every connected repository from a single view. Check whether an index is ready, syncing, or outdated, refresh it after new commits, or remove the repo and its stored vectors completely.",
    bullets: [
      "Live status and chunk counts per repository",
      "On-demand re-index to reflect latest commits",
      "Instant removal deletes stored chunks and embeddings",
    ],
    sampleTitle: "reindex-result.json",
    sampleLanguage: "json",
    sampleMeta: "job summary",
    sampleCode: REINDEX_SAMPLE,
  },
]

export function FeaturesShowcase() {
  return (
    <Tabs defaultValue="indexing" className="gap-6">
      <TabsList className="h-auto flex-wrap justify-start gap-1 rounded-2xl bg-muted/60 p-1.5 border">
        {CAPABILITY_TABS.map((tab) => {
          const Icon = tab.icon
          return (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="rounded-xl px-3.5 py-2 text-xs sm:text-sm"
            >
              <Icon className="size-3.5" />
              {tab.label}
            </TabsTrigger>
          )
        })}
      </TabsList>

      {CAPABILITY_TABS.map((tab) => (
        <TabsContent key={tab.id} value={tab.id}>
          <Card className="rounded-3xl shadow-none ring-1 ring-border">
            <CardContent className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {tab.label}
                </p>
                <h3 className="font-heading text-2xl font-semibold tracking-tight text-foreground">
                  {tab.heading}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {tab.summary}
                </p>
                <ul className="space-y-2 pt-1">
                  {tab.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-foreground"
                    >
                      <CheckCircle2 className="size-4 mt-0.5 text-primary shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-6">
                <SampleCodeCard
                  title={tab.sampleTitle}
                  language={tab.sampleLanguage}
                  code={tab.sampleCode}
                  meta={tab.sampleMeta}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      ))}
    </Tabs>
  )
}
