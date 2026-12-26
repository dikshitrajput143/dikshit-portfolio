import { MapPin } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { aboutSection, creativeSkills, profile, tools, workflow } from "@/lib/portfolio-data"

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <SectionHeading
              id="about-title"
              eyebrow={aboutSection.eyebrow}
              titleLead={aboutSection.titleLead}
              titleAccent={aboutSection.titleAccent}
            />
            <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-muted">
              <MapPin className="size-3.5 text-accent" aria-hidden="true" />
              {profile.location}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={100}>
            <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
              {profile.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                  {aboutSection.skillsTitle}
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {creativeSkills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-line bg-surface px-3.5 py-1.5 text-sm text-foreground/90"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground">
                  {aboutSection.toolsTitle}
                </h3>
                <ul className="mt-2 divide-y divide-line/70">
                  {tools.map((tool) => (
                    <li key={tool} className="flex items-center gap-3 py-2.5 text-sm text-muted">
                      <span className="size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-20">
          <Reveal>
            <h3 className="font-display text-2xl font-medium tracking-tight sm:text-3xl">
              {aboutSection.processTitle}
            </h3>
          </Reveal>
          <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {workflow.map((step, index) => (
              <li key={step.number} className="bg-background">
                <Reveal delay={index * 80} className="h-full p-6">
                  <span className="font-display text-sm italic text-accent">{step.number}</span>
                  <h4 className="mt-3 font-display text-xl leading-snug tracking-tight">{step.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.description}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
