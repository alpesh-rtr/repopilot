"use client"

import Link from "next/link"

import { RepoPilotBrand } from "@/components/landing/brand"
import { useAuthDialog } from "@/components/landing/github-auth-dialog"

export function Footer() {
  const { openAuthDialog } = useAuthDialog()

  return (
    <footer className="border-t border-border/60 bg-background">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-12 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-4 max-w-xs">
            <Link
              href="/"
              aria-label="RepoPilot home"
              className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <RepoPilotBrand />
            </Link>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Chat with your GitHub repositories and get grounded answers on{" "}
              <span className="font-mono text-foreground/90">repopilot</span>.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-14 sm:gap-20">
            <div className="space-y-3.5">
              <h3 className="text-sm font-medium text-foreground">Product</h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <Link href="/" className="transition-colors hover:text-foreground">
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/features"
                    className="transition-colors hover:text-foreground"
                  >
                    Features
                  </Link>
                </li>
                <li>
                  <Link
                    href="/use-cases"
                    className="transition-colors hover:text-foreground"
                  >
                    Use cases
                  </Link>
                </li>
              </ul>
            </div>

            <div className="space-y-3.5">
              <h3 className="text-sm font-medium text-foreground">Workspace</h3>
              <ul className="space-y-2.5 text-sm text-muted-foreground">
                <li>
                  <button
                    type="button"
                    onClick={openAuthDialog}
                    className="transition-colors hover:text-foreground"
                  >
                    Sign in
                  </button>
                </li>
                <li>
                  <Link
                    href="/features#indexing"
                    className="transition-colors hover:text-foreground"
                  >
                    Indexing
                  </Link>
                </li>
                <li>
                  <Link
                    href="/features#repositories"
                    className="transition-colors hover:text-foreground"
                  >
                    Repositories
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
