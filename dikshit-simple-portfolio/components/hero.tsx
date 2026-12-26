import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { hero, profile } from "@/lib/portfolio-data"
import type { CSSProperties } from "react"

const rise = (delay: number) => ({ "--rise-delay": `${delay}ms` }) as CSSProperties

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-16 pt-10 sm:px-8 md:pb-24 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <p className="rise inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted">
            <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
            {hero.eyebrow}
          </p>

          <h1
            className="rise mt-6 font-display text-5xl font-medium leading-[1.02] tracking-[-0.025em] sm:text-6xl lg:text-7xl"
            style={rise(80)}
          >
            {hero.titleLead}
            <br />
            <em className="font-light italic text-accent">{hero.titleAccent}</em>
          </h1>

          <p className="rise mt-6 max-w-lg text-base leading-relaxed text-muted sm:text-lg" style={rise(160)}>
            {hero.intro}
          </p>

          <div className="rise mt-9 flex flex-wrap items-center gap-3" style={rise(240)}>
            <a
              href={hero.primaryCta.href}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-transform duration-300 hover:-translate-y-0.5"
            >
              {hero.primaryCta.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex h-12 items-center rounded-full border border-line px-6 text-sm font-semibold text-foreground transition-colors duration-300 hover:border-foreground/40 hover:bg-surface"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          <p className="rise mt-9 flex items-center gap-2.5 text-sm text-muted" style={rise(320)}>
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            {profile.availability}
          </p>
        </div>

        <div className="rise relative" style={rise(180)}>
          <div className="relative mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
            <div className="absolute -top-7 right-0 hidden w-[56%] rotate-[4deg] overflow-hidden rounded-md border border-foreground/10 bg-surface shadow-2xl shadow-black/50 sm:block">
              <Image
                src={hero.print.src}
                width={hero.print.width}
                height={hero.print.height}
                alt={hero.print.alt}
                aria-hidden="true"
                sizes="(min-width: 1024px) 300px, 250px"
                className="h-auto w-full"
              />
            </div>

            <figure className="relative mx-auto w-[88%] sm:ml-0 sm:mr-auto sm:w-[80%] lg:w-[82%]">
              <div className="rounded-lg border border-foreground/10 bg-surface p-2 shadow-2xl shadow-black/60">
                <Image
                  src={hero.portrait.src}
                  width={hero.portrait.width}
                  height={hero.portrait.height}
                  alt={hero.portrait.alt}
                  priority
                  sizes="(min-width: 1024px) 440px, 80vw"
                  className="h-auto w-full rounded-md object-cover"
                />
              </div>
              <figcaption className="mt-4 flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-muted">
                <span className="size-1 rounded-full bg-accent" aria-hidden="true" />
                {hero.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  )
}
