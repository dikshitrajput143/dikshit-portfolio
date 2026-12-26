"use client"

import Image from "next/image"
import { useEffect, useRef, useState, type MouseEvent } from "react"
import { Expand } from "lucide-react"
import { Lightbox } from "@/components/lightbox"
import { Reveal } from "@/components/reveal"
import { SectionHeading } from "@/components/section-heading"
import { photographs, photographySection } from "@/lib/portfolio-data"

export function PhotographySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const lastTrigger = useRef<HTMLButtonElement | null>(null)

  useEffect(() => {
    if (activeIndex === null && lastTrigger.current) {
      lastTrigger.current.focus()
      lastTrigger.current = null
    }
  }, [activeIndex])

  const openPhoto = (event: MouseEvent<HTMLButtonElement>, index: number) => {
    lastTrigger.current = event.currentTarget
    setActiveIndex(index)
  }

  return (
    <section
      id="photography"
      aria-labelledby="photography-title"
      className="border-t border-line bg-surface/40"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 md:py-28">
        <Reveal>
          <SectionHeading
            id="photography-title"
            eyebrow={photographySection.eyebrow}
            titleLead={photographySection.titleLead}
            titleAccent={photographySection.titleAccent}
            description={photographySection.description}
          />
        </Reveal>

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {photographs.map((photo, index) => (
            <Reveal key={photo.src} delay={(index % 3) * 80} className="mb-8 break-inside-avoid">
              <button
                type="button"
                onClick={(event) => openPhoto(event, index)}
                aria-label={`Open photo: ${photo.title}`}
                className="group block w-full text-left"
              >
                <div className="relative overflow-hidden rounded-xl border border-line bg-surface">
                  <Image
                    src={photo.src}
                    width={photo.width}
                    height={photo.height}
                    alt={photo.alt}
                    sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                    className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex size-9 items-center justify-center rounded-full bg-background/80 text-foreground opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100">
                    <Expand className="size-4" aria-hidden="true" />
                  </span>
                </div>
                <span className="mt-3 flex items-baseline justify-between gap-4">
                  <span className="font-display text-lg leading-snug">{photo.title}</span>
                  <span className="shrink-0 text-[10px] font-medium uppercase tracking-[0.16em] text-muted">
                    {photo.tag}
                  </span>
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {activeIndex !== null ? (
        <Lightbox
          photos={photographs}
          index={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      ) : null}
    </section>
  )
}
