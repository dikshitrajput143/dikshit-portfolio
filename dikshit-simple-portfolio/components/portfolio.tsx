import { AboutSection } from "@/components/about-section"
import { ContactSection } from "@/components/contact-section"
import { EditsSection } from "@/components/edits-section"
import { Hero } from "@/components/hero"
import { PhotographySection } from "@/components/photography-section"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { Ticker } from "@/components/ticker"

export default function Portfolio() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-ink"
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Ticker />
        <EditsSection />
        <PhotographySection />
        <AboutSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
