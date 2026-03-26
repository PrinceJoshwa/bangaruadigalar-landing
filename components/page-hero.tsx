import { FadeIn } from "@/components/motion";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  accentImage?: string;
  statLabel: string;
  statValue: string;
  note: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  accentImage,
  statLabel,
  statValue,
  note,
}: PageHeroProps) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(207,169,95,0.16),transparent_22%),linear-gradient(180deg,rgba(86,48,62,0.08),rgba(86,48,62,0))]" />
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-8 lg:px-10 lg:pb-16 lg:pt-12">
        <div className="grid gap-10 lg:grid-cols-[1.02fr_0.98fr] lg:items-end">
          <FadeIn className="max-w-3xl pt-6 lg:pt-12">
            <p className="text-xs font-semibold uppercase tracking-[0.38em] text-maroon/60">
              {eyebrow}
            </p>
            <h1 className="mt-6 font-display text-5xl leading-[0.95] text-maroon sm:text-6xl xl:text-[5.25rem]">
              {title}
            </h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-ink/72">{description}</p>
          </FadeIn>

          <FadeIn delay={0.12} className="relative lg:min-h-[640px]">
            <div className="absolute -inset-x-6 top-10 h-[70%] rounded-[2.5rem] bg-[radial-gradient(circle_at_top,rgba(207,169,95,0.16),transparent_40%),linear-gradient(180deg,rgba(255,255,255,0.8),rgba(246,236,225,0.18))] blur-2xl" />
            <div className="relative h-full">
              <div
                className="relative ml-auto min-h-[500px] overflow-hidden rounded-[2.8rem] border border-white/70 shadow-aura lg:min-h-[640px]"
                style={{
                  backgroundImage: `linear-gradient(180deg, rgba(70,40,49,0.06), rgba(70,40,49,0.78)), url(${image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-white/12 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 lg:p-8">
                  <div className="max-w-sm rounded-[1.8rem] border border-white/14 bg-[rgba(255,255,255,0.12)] p-5 text-cream backdrop-blur-md">
                    <p className="text-xs font-semibold uppercase tracking-[0.32em] text-gold/80">
                      {statLabel}
                    </p>
                    <p className="mt-3 font-display text-3xl text-white">{statValue}</p>
                    <p className="mt-3 text-sm leading-7 text-cream/74">{note}</p>
                  </div>
                </div>
              </div>

              {accentImage ? (
                <div
                  className="absolute -bottom-6 left-0 hidden h-48 w-44 overflow-hidden rounded-[1.9rem] border border-white/80 shadow-aura md:block"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(85,49,60,0.08), rgba(85,49,60,0.58)), url(${accentImage})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
              ) : null}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
