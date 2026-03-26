// import { FadeIn } from "@/components/motion";
// import { PageHero } from "@/components/page-hero";
// import { SectionHeading } from "@/components/section-heading";
// import { SiteShell } from "@/components/site-shell";
// import { aboutHighlights, sacredImages, timeline } from "@/lib/content";

// export default function AboutAmmaPage() {
//   return (
//     <SiteShell>
//       <PageHero
//         eyebrow="About Bangaru Adigalar"
//         title="A life remembered through compassion, humility, and spiritual access."
//         description="A fuller hero experience introduces the page with ceremonial image placement, stronger text anchoring, and a more premium editorial rhythm."
//         image={sacredImages.hero}
//         accentImage={sacredImages.child}
//         statLabel="Sacred Legacy"
//         statValue="Devotion, inclusion, and service"
//         note="This page now opens with a dedicated hero instead of dropping the image into a content card."
//       />

//       <section className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
//         <div className="section-glow rounded-[2.5rem] p-8 lg:p-10">
//           <FadeIn>
//             <SectionHeading
//               eyebrow="Sacred Profile"
//               title="A spiritual profile shaped by devotion, inclusion, and service."
//               description="This page uses carefully framed placeholder copy based on official and institution-linked material, ready to be replaced later with your final approved content."
//             />
//           </FadeIn>
//         </div>

//         <div className="mt-12 grid gap-6 lg:grid-cols-3">
//           {aboutHighlights.map((item, index) => (
//             <FadeIn
//               key={item.title}
//               delay={index * 0.08}
//               className="ornament lux-card rounded-[1.8rem] p-8 shadow-halo"
//             >
//               <h3 className="font-display text-2xl text-maroon">{item.title}</h3>
//               <p className="mt-4 text-base leading-8 text-ink/74">{item.text}</p>
//             </FadeIn>
//           ))}
//         </div>

//         <div className="mt-14 rounded-[2.3rem] border border-maroon/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.86),rgba(249,239,223,0.97))] p-8 shadow-aura lg:p-10">
//           <p className="font-display text-3xl text-maroon">A life understood through shared values</p>
//           <p className="mt-5 max-w-3xl text-base leading-8 text-ink/74">
//             The most consistent themes across official descriptions are human equality,
//             accessible spirituality, reverence for the Divine Mother, and social service
//             expressed through institutions that serve the wider public.
//           </p>
//           <div className="mt-10 grid gap-8 lg:grid-cols-3">
//             {timeline.map((item, index) => (
//               <FadeIn key={item.title} delay={index * 0.08} className="relative pl-7">
//                 <div className="absolute left-0 top-2 h-3 w-3 rounded-full bg-gold" />
//                 <p className="text-xs font-semibold uppercase tracking-[0.28em] text-maroon/60">
//                   {item.year}
//                 </p>
//                 <h3 className="mt-3 font-display text-2xl text-maroon">{item.title}</h3>
//                 <p className="mt-3 text-base leading-8 text-ink/72">{item.text}</p>
//               </FadeIn>
//             ))}
//           </div>
//         </div>
//       </section>
//     </SiteShell>
//   );
// }

import { FadeIn, GlowLine } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { SiteShell } from "@/components/site-shell";
import { aboutHighlights, sacredImages, timeline } from "@/lib/content";
import { Gem, Sparkles, HeartHandshake } from "lucide-react";

export default function AboutAmmaPage() {
  return (
    <SiteShell>
      {/* HERO SECTION (Matched to Homepage UI) */}
      <section className="relative isolate min-h-[80vh] flex items-center overflow-hidden pb-16 pt-24 lg:pb-24 lg:pt-32">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(125deg, rgba(39,17,25,0.88), rgba(92,45,52,0.6) 45%, rgba(252,246,238,0.1) 100%), url(${sacredImages.hero})`,
            backgroundSize: "cover",
            backgroundPosition: "center 20%",
          }}
        />
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_16%,rgba(207,169,95,0.24),transparent_18%),radial-gradient(circle_at_78%_14%,rgba(255,255,255,0.12),transparent_18%),linear-gradient(180deg,rgba(29,12,18,0.08),rgba(29,12,18,0.58))]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <FadeIn className="mb-8 flex flex-wrap items-center gap-4">
            <div className="rounded-full border border-white/20 bg-gradient-to-r from-white/10 to-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.34em] text-gold backdrop-blur-xl shadow-[0_4px_20px_rgba(207,169,95,0.15)]">
              The Divine Avatar
            </div>
            <div className="hidden h-px flex-1 bg-gradient-to-r from-gold/40 via-white/20 to-transparent md:block" />
          </FadeIn>

          <div className="max-w-4xl">
            <FadeIn>
              <h1 className="mt-6 font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl drop-shadow-lg">
                A Life of Supreme Compassion, Humility, and Spiritual Awakening.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/90 sm:text-xl font-light">
                Discover the extraordinary journey of His Holiness Bangaru Adigalar. From a humble village teacher to the spiritual guiding light for millions, Amma’s life is a testament to the power of universal love and selfless service.
              </p>
              
              <div className="mt-12 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                  <HeartHandshake className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <p className="font-display text-xl text-gold">Sacred Legacy</p>
                  <p className="text-sm font-medium text-cream/80">Guiding millions to inner peace</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <GlowLine />
      </section>

      {/* SACRED PROFILE SECTION (Matched to Homepage Programs Grid UI) */}
      <section className="relative isolate mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(207,169,95,0.05),transparent_70%)]" />
        
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <SectionHeading
            eyebrow="Sacred Profile"
            title="A Divine Journey Shaped by Devotion, Inclusion, and Service."
            description="Amma’s teachings break down ancient barriers, opening the doors of the sanctum to all. Through profound simplicity, Amma reveals that true worship is serving humanity and seeing the Divine in every living being."
          />
        </FadeIn>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {aboutHighlights.map((item, index) => (
            <FadeIn
              key={item.title}
              delay={index * 0.08}
              className="group flex flex-col rounded-[2.5rem] border border-maroon/10 bg-white p-10 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-saffron/30 hover:shadow-[0_20px_40px_-15px_rgba(207,169,95,0.2)]"
            >
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-saffron/10 to-gold/5 text-saffron transition-colors group-hover:bg-saffron group-hover:text-white">
                <Gem className="h-7 w-7" />
              </div>
              <h3 className="mb-4 font-display text-3xl text-maroon">{item.title}</h3>
              <p className="text-base font-light leading-relaxed text-ink/70 flex-grow">{item.text}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* TIMELINE / LEGACY SECTION (Matched to Homepage CTA / Wisdom UI) */}
      <section className="mx-auto max-w-7xl px-6 pb-32 pt-16 lg:px-10">
        <FadeIn className="relative overflow-hidden rounded-[3.5rem] bg-gradient-to-br from-[#4a2430] to-[#2d161d] shadow-2xl">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
          
          <div className="relative p-10 lg:p-16">
            <div className="absolute top-0 right-0 p-10 opacity-10 pointer-events-none">
              <Sparkles className="h-48 w-48 text-gold" />
            </div>
            
            <div className="relative z-10 max-w-3xl mb-16">
              <p className="text-sm font-bold uppercase tracking-[0.34em] text-gold/90">
                Shared Values
              </p>
              <h2 className="mt-6 max-w-2xl font-display text-5xl leading-tight text-white lg:text-6xl">
                A legacy understood through universal truth.
              </h2>
              <p className="mt-6 text-lg font-light leading-relaxed text-cream/80">
                The core of Amma's divine mission revolves around human equality, accessible spirituality, absolute reverence for the Divine Mother (Adhiparasakthi), and unwavering social service expressed through institutions that uplift the marginalized.
              </p>
            </div>

            <div className="relative z-10 grid gap-6 lg:grid-cols-3">
              {timeline.map((item, index) => (
                <FadeIn 
                  key={item.title} 
                  delay={index * 0.08} 
                  className="group rounded-[2.5rem] border border-white/10 bg-white/5 p-8 backdrop-blur-md transition-all hover:bg-white/10 hover:-translate-y-1"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold/80">
                    {item.year}
                  </p>
                  <h3 className="mt-4 font-display text-3xl text-white">
                    {item.title}
                  </h3>
                  <div className="mt-6 h-px w-12 bg-gold/30" />
                  <p className="mt-6 text-base font-light leading-relaxed text-cream/80">
                    {item.text}
                  </p>
                </FadeIn>
              ))}
            </div>
          </div>
        </FadeIn>
      </section>
    </SiteShell>
  );
}