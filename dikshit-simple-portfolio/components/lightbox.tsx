"use client"

import Image from "next/image"
import { useCallback, useEffect, useRef } from "react"
import { ChevronLeft, ChevronRight, X } from "lucide-react"
import type { Photograph } from "@/lib/portfolio-data"

type LightboxProps = {
  photos: Photograph[]
  index: number
  onClose: () => void
  onNavigate: (nextIndex: number) => void
}

export function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  const photo = photos[index]
  const closeRef = useRef<HTMLButtonElement>(null)

  const step = useCallback(
    (direction: 1 | -1) => onNavigate((index + direction + photos.length) % photos.length),
    [index, onNavigate, photos.length],
  )

  useEffect(() => {
    closeRef.current?.focus()
  }, [index])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose()
      else if (event.key === "ArrowRight") step(1)
      else if (event.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [onClose, step])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo viewer: ${photo.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-background/95 backdrop-blur-md"
      onClick={onClose}
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
          {index + 1} / {photos.length}
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo viewer"
          className="inline-flex size-10 items-center justify-center rounded-full border border-line text-foreground transition-colors hover:bg-surface"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>

      <div
        className="flex min-h-0 flex-1 items-center justify-center gap-2 px-3 pb-5 sm:gap-6 sm:px-8 sm:pb-8"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous photo"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-foreground transition-colors hover:bg-surface sm:size-12"
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>

        <figure className="flex min-w-0 flex-col items-center gap-4">
          <div className="flex min-h-0 items-center justify-center">
            <Image
              key={photo.src}
              src={photo.src}
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              sizes="(min-width: 1024px) 1000px, 85vw"
              priority
              className="max-h-[68vh] w-auto max-w-full rounded-lg object-contain sm:max-h-[72vh]"
            />
          </div>
          <figcaption className="max-w-2xl text-center">
            <p className="font-display text-xl leading-snug sm:text-2xl">{photo.title}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-muted">{photo.caption}</p>
          </figcaption>
        </figure>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next photo"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-foreground transition-colors hover:bg-surface sm:size-12"
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
