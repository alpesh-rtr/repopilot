"use client"

import * as React from "react"
import { Check, Lock, ShieldCheck } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Separator } from "@/components/ui/separator"
import { GitHubLogo, RepoPilotBrand } from "@/components/landing/brand"

type AuthDialogContextValue = {
  openAuthDialog: () => void
}

const AuthDialogContext = React.createContext<AuthDialogContextValue | null>(
  null
)

export function useAuthDialog() {
  const ctx = React.useContext(AuthDialogContext)
  if (!ctx) {
    throw new Error("useAuthDialog must be used inside AuthDialogProvider")
  }
  return ctx
}

export function GitHubSignupButton({
  className,
  size = "lg",
  variant = "default",
  children = "Sign up with GitHub",
}: {
  className?: string
  size?: "default" | "sm" | "lg" | "xs"
  variant?: "default" | "outline" | "secondary" | "ghost"
  children?: React.ReactNode
}) {
  const { openAuthDialog } = useAuthDialog()

  return (
    <Button
      size={size}
      variant={variant}
      onClick={openAuthDialog}
      className={className}
    >
      <GitHubLogo />
      {children}
    </Button>
  )
}

export function AuthDialogProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [open, setOpen] = React.useState(false)
  const [status, setStatus] = React.useState<"idle" | "redirecting">("idle")

  const openAuthDialog = React.useCallback(() => {
    setStatus("idle")
    setOpen(true)
  }, [])

  function handleContinue() {
    setStatus("redirecting")
  }

  return (
    <AuthDialogContext.Provider value={{ openAuthDialog }}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader className="gap-3">
            <RepoPilotBrand />
            <div className="space-y-1.5">
              <DialogTitle className="text-xl tracking-tight">
                Sign in with GitHub
              </DialogTitle>
              <DialogDescription>
                Connect your GitHub account to list the repositories you have
                access to and start indexing.
              </DialogDescription>
            </div>
          </DialogHeader>

          <div className="rounded-2xl border bg-muted/40 p-4 space-y-3">
            <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-muted-foreground font-mono">
              <ShieldCheck className="size-3.5 text-foreground" />
              Requested permissions
            </div>
            <ul className="space-y-2 text-sm">
              {[
                {
                  scope: "read:user",
                  desc: "Read your GitHub profile and username",
                },
                {
                  scope: "repo",
                  desc: "Fetch repositories you explicitly select for indexing",
                },
              ].map((item) => (
                <li key={item.scope} className="flex items-start gap-2.5">
                  <Check className="size-4 mt-0.5 text-primary shrink-0" />
                  <span>
                    <code className="font-mono text-xs bg-background border px-1.5 py-0.5 rounded-md mr-1.5">
                      {item.scope}
                    </code>
                    <span className="text-muted-foreground">{item.desc}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          <div className="space-y-3">
            {status === "idle" ? (
              <Button
                size="lg"
                className="w-full"
                onClick={handleContinue}
              >
                <GitHubLogo />
                Continue with GitHub
              </Button>
            ) : (
              <div className="rounded-2xl border border-border bg-muted/60 px-4 py-3 text-xs text-muted-foreground leading-relaxed">
                <p className="font-medium text-foreground mb-1">
                  OAuth endpoint ready to wire up
                </p>
                Connect this button to your GitHub OAuth handler (for example{" "}
                <code className="font-mono text-foreground">/api/auth/github</code>)
                to begin authentication.
              </div>
            )}
            <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Lock className="size-3" />
              Read-only indexing. Remove any repository and its vectors anytime.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </AuthDialogContext.Provider>
  )
}
