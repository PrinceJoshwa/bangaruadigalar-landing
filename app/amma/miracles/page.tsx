// import { FadeIn } from "@/components/motion";
// import { PageHero } from "@/components/page-hero";
// import { SectionHeading } from "@/components/section-heading";
// import { SiteShell } from "@/components/site-shell";
// import { miraclesContent, sacredImages } from "@/lib/content";

// export default function MiraclesPage() {
//   return (
//     <SiteShell>
//       <PageHero
//         eyebrow="Miracles"
//         title="Grace, testimony, and sacred wonder presented with reverence."
//         description="The miracles page now begins with a grand hero so the imagery feels placed with purpose, not simply inserted into the content flow."
//         image={sacredImages.procession}
//         accentImage={sacredImages.celebration}
//         statLabel="Devotional Frame"
//         statValue="Respectful, calm, and testimony-led"
//         note="The goal is sacred atmosphere and dignity, not spectacle."
//       />

//       <section className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
//         <div className="section-glow rounded-[2.5rem] p-8 lg:p-10">
//           <FadeIn>
//             <SectionHeading
//               eyebrow="Sacred Testimony"
//               title="A reverent space for grace, testimony, and sacred wonder."
//               description={miraclesContent.intro}
//             />
//           </FadeIn>
//         </div>

//         <div className="mt-12 grid gap-6 lg:grid-cols-3">
//           {miraclesContent.cards.map((item, index) => (
//             <FadeIn
//               key={item.title}
//               delay={index * 0.08}
//               className="ornament lux-card rounded-[1.9rem] p-8 shadow-halo"
//             >
//               <p className="text-xs font-semibold uppercase tracking-[0.32em] text-maroon/60">
//                 Sacred Theme
//               </p>
//               <h3 className="mt-4 font-display text-3xl text-maroon">{item.title}</h3>
//               <p className="mt-4 text-base leading-8 text-ink/74">{item.text}</p>
//             </FadeIn>
//           ))}
//         </div>

//         <FadeIn className="mt-14 rounded-[2.3rem] border border-maroon/12 bg-white/82 p-8 shadow-aura lg:p-12">
//           <p className="font-display text-3xl text-maroon">How this page is intentionally framed</p>
//           <p className="mt-5 max-w-4xl text-base leading-8 text-ink/74">
//             Rather than making dramatic claims, the layout preserves a devotional mood and
//             allows future content to include approved testimonies, temple traditions, or
//             community stories in a graceful and trustworthy format.
//           </p>
//         </FadeIn>
//       </section>
//     </SiteShell>
//   );
// }

import { FadeIn, GlowLine } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { SiteShell } from "@/components/site-shell";
import { miraclesContent, sacredImages } from "@/lib/content";
import { Sparkles, Star } from "lucide-react";

export default function MiraclesPage() {
  return (
    <SiteShell>
      {/* HERO SECTION (Matched to Homepage UI) */}
      <section className="relative isolate min-h-[80vh] flex items-center overflow-hidden pb-16 pt-24 lg:pb-24 lg:pt-32">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(125deg, rgba(39,17,25,0.88), rgba(92,45,52,0.6) 45%, rgba(252,246,238,0.1) 100%), url(${sacredImages.procession})`,
            backgroundSize: "cover",
            backgroundPosition: "center 20%",
          }}
        />
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_16%,rgba(207,169,95,0.24),transparent_18%),radial-gradient(circle_at_78%_14%,rgba(255,255,255,0.12),transparent_18%),linear-gradient(180deg,rgba(29,12,18,0.08),rgba(29,12,18,0.58))]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <FadeIn className="mb-8 flex flex-wrap items-center gap-4">
            <div className="rounded-full border border-white/20 bg-gradient-to-r from-white/10 to-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.34em] text-gold backdrop-blur-xl shadow-[0_4px_20px_rgba(207,169,95,0.15)]">
              Divine Grace & Miracles
            </div>
            <div className="hidden h-px flex-1 bg-gradient-to-r from-gold/40 via-white/20 to-transparent md:block" />
          </FadeIn>

          <div className="max-w-4xl">
            <FadeIn>
              <h1 className="mt-6 font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl drop-shadow-lg">
                Experiencing the Boundless Grace and Sacred Wonders of Amma.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/90 sm:text-xl font-light">
                Beyond words and teachings, Amma’s divine presence touches lives through miraculous interventions, healing, and profound spiritual experiences. Read the sacred testimonies of those whose lives have been forever transformed.
              </p>
              
              <div className="mt-12 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                  <Star className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <p className="font-display text-xl text-gold">Divine Intervention</p>
                  <p className="text-sm font-medium text-cream/80">Transforming lives through boundless love</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <GlowLine />
      </section>

      {/* TESTIMONY / MIRACLES GRID */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <SectionHeading
            eyebrow="Sacred Testimony"
            title="A Reverent Space for Grace, Healing, and Divine Wonder."
            description={miraclesContent.intro}
          />
        </FadeIn>

        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          {miraclesContent.cards.map((item, index) => (
            <FadeIn
              key={item.title}
              delay={index * 0.08}
              className="group flex flex-col rounded-[2.5rem] border border-maroon/10 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-saffron/30 hover:shadow-[0_20px_40px_-15px_rgba(207,169,95,0.2)]"
            >
              <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron/10 to-gold/5 text-saffron transition-colors group-hover:bg-saffron group-hover:text-white">
                <Sparkles className="h-5 w-5" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-maroon/60 mb-3">
                Sacred Theme
              </p>
              <h3 className="mb-4 font-display text-3xl text-maroon">{item.title}</h3>
              <p className="text-base font-light leading-relaxed text-ink/70 flex-grow">{item.text}</p>
            </FadeIn>
          ))}
        </div>

        {/* REFLECTION PANEL (Matched to CTA UI) */}
        <FadeIn className="relative overflow-hidden mt-20 rounded-[3.5rem] bg-gradient-to-br from-[#4a2430] to-[#2d161d] shadow-2xl">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Sparkles className="h-48 w-48 text-gold" />
          </div>
          
          <div className="relative z-10 p-10 lg:p-16">
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-gold/90">
              The True Miracle
            </p>
            <p className="mt-6 max-w-4xl font-display text-3xl leading-snug text-white lg:text-4xl text-balance">
              "The greatest miracle of Amma is the profound transformation of the human heart—turning selfishness into service, anger into compassion, and ignorance into profound spiritual wisdom."
            </p>
            <div className="mt-10 h-px w-16 bg-gold/30" />
            <p className="mt-6 max-w-3xl text-lg font-light leading-relaxed text-cream/80">
              Rather than mere spectacle, these testimonies are shared to deepen our collective devotion and remind us that the Divine Mother is ever-present, guiding and protecting us through the trials of life.
            </p>
          </div>
        </FadeIn>
      </section>
    </SiteShell>
  );
}