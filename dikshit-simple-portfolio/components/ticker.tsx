import { creativeSkills } from "@/lib/portfolio-data"

const items = ["Photography", ...creativeSkills]

export function Ticker() {
  return (
    <div className="ticker overflow-hidden border-y border-line bg-surface/50 py-4" aria-hidden="true">
      <div className="ticker-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item, index) => (
              <span key={`${copy}-${item}`} className="flex items-center gap-7 px-7">
                <span
                  className={
                    index % 2 === 0
                      ? "whitespace-nowrap font-display text-xl text-foreground/85 sm:text-2xl"
                      : "whitespace-nowrap font-display text-xl italic text-accent sm:text-2xl"
                  }
                >
                  {item}
                </span>
                <span className="size-1.5 rotate-45 bg-accent/60" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
