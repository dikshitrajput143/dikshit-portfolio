"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { CompareImage } from "@/components/compare-image"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { editCategories, editProjects, editsSection, type EditCategory } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

export function EditsSection() {
  const [active, setActive] = useState<EditCategory>("All work")

  const projects = useMemo(
    () => (active === "All work" ? editProjects : editProjects.filter((project) => project.category === active)),
    [active],
  )

  return (
    <section id="edits" aria-labelledby="edits-title" className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28">
      <Reveal>
        <SectionHeading
          id="edits-title"
          eyebrow={editsSection.eyebrow}
          titleLead={editsSection.titleLead}
          titleAccent={editsSection.titleAccent}
          description={editsSection.description}
        />
      </Reveal>

      <Reveal delay={80}>
        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter edits by category">
          {editCategories.map((category) => {
            const isActive = category === active
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(category)}
                className={cn(
                  "h-9 rounded-full border px-4 text-xs font-medium transition-colors duration-200",
                  isActive
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-line text-muted hover:border-foreground/30 hover:text-foreground",
                )}
              >
                {category}
              </button>
            )
          })}
        </div>
      </Reveal>

      <p className="sr-only" aria-live="polite">
        Showing {projects.length} {projects.length === 1 ? "project" : "projects"}
      </p>

      <div className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <Reveal key={project.title} delay={Math.min(index, 2) * 80} className="group">
            <article>
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-surface">
                {project.before ? (
                  <CompareImage before={project.before} after={project.image} title={project.title} />
                ) : (
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.category} project`}
                    fill
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                )}
              </div>

              <p className="mt-5 text-[10px] font-medium uppercase tracking-[0.16em] text-accent">
                {project.category}
              </p>
              <h3 className="mt-2 font-display text-2xl leading-tight tracking-tight">{project.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">{project.description}</p>
              {project.before ? (
                <p className="mt-3 text-xs font-medium text-foreground/70">
                  Drag the handle to compare before &amp; after
                </p>
              ) : null}
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
