"use client"

import Image from "next/image"
import { useState } from "react"
import { ChevronsLeftRight } from "lucide-react"

type CompareImageProps = {
  before: string
  after: string
  title: string
}

export function CompareImage({ before, after, title }: CompareImageProps) {
  const [position, setPosition] = useState(55)

  return (
    <div className="absolute inset-0 isolate">
      <Image
        src={after}
        alt={`${title} — edited version`}
        fill
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
        className="object-cover"
      />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Image
          src={before}
          alt={`${title} — original before editing`}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>

      <span className="pointer-events-none absolute left-3 top-3 rounded-full bg-background/75 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground backdrop-blur">
        Before
      </span>
      <span className="pointer-events-none absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-ink">
        After
      </span>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={`Compare original and edited versions of ${title}`}
        className="peer absolute inset-0 z-10 size-full cursor-ew-resize opacity-0"
      />

      <div
        className="pointer-events-none absolute inset-y-0 z-20"
        style={{ left: `${position}%` }}
        aria-hidden="true"
      >
        <div className="absolute inset-y-0 -left-px w-0.5 bg-foreground/90" />
        <div className="absolute left-0 top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-foreground/20 bg-foreground text-background shadow-lg shadow-black/40 transition-transform duration-200 peer-focus-visible:scale-110 peer-focus-visible:ring-2 peer-focus-visible:ring-accent peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background">
          <ChevronsLeftRight className="size-4" />
        </div>
      </div>
    </div>
  )
}
