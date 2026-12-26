import { Mail, Phone } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { contactSection, profile } from "@/lib/portfolio-data"

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="mx-auto w-full max-w-6xl px-5 pb-20 pt-4 sm:px-8 md:pb-28">
      <Reveal>
        <div className="rounded-3xl bg-accent px-6 py-14 text-accent-ink sm:px-12 md:px-16 md:py-20">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-accent-ink/70">
            {contactSection.eyebrow}
          </p>
          <h2
            id="contact-title"
            className="mt-4 max-w-2xl font-display text-4xl font-medium leading-[1.05] tracking-[-0.02em] text-balance sm:text-5xl md:text-6xl"
          >
            {contactSection.titleLead}{" "}
            <em className="italic">{contactSection.titleAccent}</em>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-accent-ink/80">
            {contactSection.description}
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex h-12 items-center gap-2.5 rounded-full bg-accent-ink px-6 text-sm font-semibold text-foreground transition-transform duration-300 hover:-translate-y-0.5"
            >
              <Mail className="size-4" aria-hidden="true" />
              {profile.email}
            </a>
            <a
              href={profile.phoneHref}
              className="inline-flex h-12 items-center gap-2.5 rounded-full border border-accent-ink/30 px-6 text-sm font-semibold text-accent-ink transition-colors duration-300 hover:bg-accent-ink/10"
            >
              <Phone className="size-4" aria-hidden="true" />
              {profile.phone}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
