import { ArchitectureSection } from "@/components/landing/architecture-section"
import { Hero } from "@/components/landing/hero"
import { PipelineSection } from "@/components/landing/pipeline-section"
import { SiteShell } from "@/components/landing/site-shell"

export default function Home() {
  return (
    <SiteShell>
      <Hero />
      <PipelineSection />
      <ArchitectureSection />
    </SiteShell>
  )
}
