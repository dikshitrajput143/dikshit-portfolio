import { cn } from "@/lib/utils"

type SectionHeadingProps = {
  eyebrow: string
  titleLead: string
  titleAccent: string
  description?: string
  id?: string
  className?: string
}

export function SectionHeading({
  eyebrow,
  titleLead,
  titleAccent,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <div className={className}>
      <p className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
        <span className="h-px w-8 bg-accent/60" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2
        id={id}
        className={cn(
          "mt-4 font-display text-3xl font-medium leading-[1.08] tracking-[-0.02em] text-balance sm:text-4xl md:text-5xl",
        )}
      >
        {titleLead} <em className="italic text-accent">{titleAccent}</em>
      </h2>
      {description ? <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">{description}</p> : null}
    </div>
  )
}
