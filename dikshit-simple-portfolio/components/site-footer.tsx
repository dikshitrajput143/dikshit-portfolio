import { Aperture } from "lucide-react"
import { footerNote, navLinks, profile } from "@/lib/portfolio-data"

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <Aperture className="size-4 text-accent" aria-hidden="true" />
          <span className="font-display text-lg tracking-tight">{profile.name}</span>
          <span className="text-sm text-muted">· {profile.role}</span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-foreground">
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}. {footerNote}
        </p>
      </div>
    </footer>
  )
}
