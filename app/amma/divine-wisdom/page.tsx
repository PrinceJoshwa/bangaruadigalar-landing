// import { FadeIn } from "@/components/motion";
// import { PageHero } from "@/components/page-hero";
// import { SectionHeading } from "@/components/section-heading";
// import { SiteShell } from "@/components/site-shell";
// import { sacredImages, wisdomQuotes } from "@/lib/content";

// export default function DivineWisdomPage() {
//   return (
//     <SiteShell>
//       <PageHero
//         eyebrow="Divine Wisdom"
//         title="Teachings presented with softness, stillness, and visual dignity."
//         description="This page now opens with a more composed hero section so the wisdom content enters with visual ceremony and better image balance."
//         image={sacredImages.pooja}
//         accentImage={sacredImages.hero}
//         statLabel="Wisdom Mood"
//         statValue="Tenderness, clarity, and steadiness"
//         note="The inner-page image placement is now treated as premium page architecture."
//       />

//       <section className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
//         <div className="section-glow rounded-[2.5rem] p-8 lg:p-10">
//           <FadeIn>
//             <SectionHeading
//               eyebrow="Wisdom Collection"
//               title="Words that invite simplicity, tenderness, and spiritual steadiness."
//               description="These are refined placeholder teachings and paraphrased insights shaped from official messaging themes, prepared for later replacement with your final source-approved copy."
//             />
//           </FadeIn>
//         </div>

//         <div className="mt-12 grid gap-6">
//           {wisdomQuotes.map((item, index) => (
//             <FadeIn
//               key={item.quote}
//               delay={index * 0.08}
//               className="ornament lux-card rounded-[1.9rem] p-8 shadow-halo lg:p-10"
//             >
//               <p className="font-display text-3xl leading-tight text-maroon">"{item.quote}"</p>
//               <p className="mt-5 text-sm leading-7 text-ink/66">{item.note}</p>
//               <div className="mt-6 h-px w-full bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
//             </FadeIn>
//           ))}
//         </div>
//       </section>
//     </SiteShell>
//   );
// }
import { FadeIn, GlowLine } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { SiteShell } from "@/components/site-shell";
import { sacredImages, wisdomQuotes } from "@/lib/content";
import { BookOpen, Sparkles } from "lucide-react";

export default function DivineWisdomPage() {
  return (
    <SiteShell>
      {/* HERO SECTION (Matched to Homepage UI) */}
      <section className="relative isolate min-h-[80vh] flex items-center overflow-hidden pb-16 pt-24 lg:pb-24 lg:pt-32">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(125deg, rgba(39,17,25,0.88), rgba(92,45,52,0.6) 45%, rgba(252,246,238,0.1) 100%), url(${sacredImages.pooja})`,
            backgroundSize: "cover",
            backgroundPosition: "center 20%",
          }}
        />
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_16%,rgba(207,169,95,0.24),transparent_18%),radial-gradient(circle_at_78%_14%,rgba(255,255,255,0.12),transparent_18%),linear-gradient(180deg,rgba(29,12,18,0.08),rgba(29,12,18,0.58))]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <FadeIn className="mb-8 flex flex-wrap items-center gap-4">
            <div className="rounded-full border border-white/20 bg-gradient-to-r from-white/10 to-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.34em] text-gold backdrop-blur-xl shadow-[0_4px_20px_rgba(207,169,95,0.15)]">
              Divine Wisdom
            </div>
            <div className="hidden h-px flex-1 bg-gradient-to-r from-gold/40 via-white/20 to-transparent md:block" />
          </FadeIn>

          <div className="max-w-4xl">
            <FadeIn>
              <h1 className="mt-6 font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl drop-shadow-lg">
                Words of Grace, Clarity, and Spiritual Awakening.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/90 sm:text-xl font-light">
                Immerse yourself in the profound teachings of Amma. These divine words offer guidance, solace, and a pathway to deeper spiritual understanding in our everyday lives.
              </p>
              
              <div className="mt-12 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                  <BookOpen className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <p className="font-display text-xl text-gold">Eternal Truths</p>
                  <p className="text-sm font-medium text-cream/80">Illuminating the path of devotion</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <GlowLine />
      </section>

      {/* WISDOM COLLECTION SECTION */}
      <section className="relative isolate mx-auto max-w-7xl px-6 py-16 lg:px-10 mb-24">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(207,169,95,0.05),transparent_70%)]" />
        
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <SectionHeading
            eyebrow="Wisdom Collection"
            title="Timeless Teachings for Inner Peace and Harmony."
            description="Amma's wisdom transcends boundaries, offering simple yet profound truths that awaken the soul, encourage selfless service, and foster boundless love for all beings."
          />
        </FadeIn>

        <div className="mt-16 grid gap-8 lg:grid-cols-2">
          {wisdomQuotes.map((item, index) => (
            <FadeIn
              key={item.quote}
              delay={index * 0.08}
              className="relative overflow-hidden rounded-[2.5rem] border border-maroon/30 bg-gradient-to-br from-[#4a2430] to-[#2d161d] p-10 shadow-2xl transition-transform duration-500 hover:-translate-y-1"
            >
              <div className="absolute top-0 right-0 p-8 opacity-5 pointer-events-none transition-opacity duration-500 hover:opacity-10">
                <Sparkles className="h-24 w-24 text-gold" />
              </div>
              
              <div className="relative z-10 flex h-full flex-col justify-between">
                <p className="font-display text-3xl leading-snug text-gold lg:text-4xl text-balance">
                  "{item.quote}"
                </p>
                <div className="mt-12 flex items-center gap-4">
                  <div className="h-px w-12 bg-gold/30" />
                  <p className="text-sm font-semibold uppercase tracking-widest text-cream/60">
                    {item.note}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}