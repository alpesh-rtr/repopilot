import { AuthDialogProvider } from "@/components/landing/github-auth-dialog"
import { Footer } from "@/components/landing/footer"
import { Navbar } from "@/components/landing/navbar"

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <AuthDialogProvider>
      <div className="flex min-h-screen flex-col bg-background font-sans text-foreground">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </div>
    </AuthDialogProvider>
  )
}
