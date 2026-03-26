// import { FadeIn } from "@/components/motion";
// import { PageHero } from "@/components/page-hero";
// import { SectionHeading } from "@/components/section-heading";
// import { SiteShell } from "@/components/site-shell";
// import { messageThemes, sacredImages } from "@/lib/content";

// export default function MessagePage() {
//   return (
//     <SiteShell>
//       <PageHero
//         eyebrow="Spiritual Message"
//         title="Live simply, love deeply, and let devotion become useful to others."
//         description="The message page now opens like a proper high-end feature section, with large-scale imagery and calmer visual pacing."
//         image={sacredImages.portrait}
//         accentImage={sacredImages.pooja}
//         statLabel="Message Tone"
//         statValue="Simple living, compassionate action"
//         note="Inspired by a more immersive spiritual editorial style rather than a basic content-first layout."
//       />

//       <section className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
//         <div className="section-glow rounded-[2.5rem] p-8 lg:p-10">
//           <FadeIn>
//             <SectionHeading
//               eyebrow="Message Themes"
//               title="Live simply. Love deeply. Serve sincerely."
//               description="This page is inspired by published divine wisdom themes that emphasize simplicity, compassion, and the reduction of suffering through moral living."
//             />
//           </FadeIn>
//         </div>

//         <div className="mt-12 grid gap-6">
//           {messageThemes.map((theme, index) => (
//             <FadeIn
//               key={theme.title}
//               delay={index * 0.08}
//               className="ornament lux-card rounded-[2rem] p-8 shadow-halo lg:p-10"
//             >
//               <div className="grid gap-6 lg:grid-cols-[0.34fr_0.66fr]">
//                 <div>
//                   <p className="text-xs font-semibold uppercase tracking-[0.32em] text-maroon/60">
//                     Theme {index + 1}
//                   </p>
//                   <h3 className="mt-3 font-display text-3xl text-maroon">{theme.title}</h3>
//                 </div>
//                 <p className="text-base leading-8 text-ink/74">{theme.text}</p>
//               </div>
//             </FadeIn>
//           ))}
//         </div>

//         <FadeIn className="dark-panel mt-14 rounded-[2rem] p-8 text-cream shadow-aura lg:p-12">
//           <p className="text-xs font-semibold uppercase tracking-[0.34em] text-gold/80">
//             Reflection
//           </p>
//           <p className="mt-5 max-w-4xl font-display text-3xl leading-tight">
//             Spirituality here is presented as a way of becoming gentler, more disciplined,
//             and more useful to the world around us.
//           </p>
//         </FadeIn>
//       </section>
//     </SiteShell>
//   );
// }

import { FadeIn, GlowLine } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { SiteShell } from "@/components/site-shell";
import { messageThemes, sacredImages } from "@/lib/content";
import { Heart, Sparkles } from "lucide-react";

export default function MessagePage() {
  return (
    <SiteShell>
      {/* HERO SECTION (Matched to Homepage UI) */}
      <section className="relative isolate min-h-[80vh] flex items-center overflow-hidden pb-16 pt-24 lg:pb-24 lg:pt-32">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(125deg, rgba(39,17,25,0.88), rgba(92,45,52,0.6) 45%, rgba(252,246,238,0.1) 100%), url(${sacredImages.portrait})`,
            backgroundSize: "cover",
            backgroundPosition: "center 20%",
          }}
        />
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_16%,rgba(207,169,95,0.24),transparent_18%),radial-gradient(circle_at_78%_14%,rgba(255,255,255,0.12),transparent_18%),linear-gradient(180deg,rgba(29,12,18,0.08),rgba(29,12,18,0.58))]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <FadeIn className="mb-8 flex flex-wrap items-center gap-4">
            <div className="rounded-full border border-white/20 bg-gradient-to-r from-white/10 to-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.34em] text-gold backdrop-blur-xl shadow-[0_4px_20px_rgba(207,169,95,0.15)]">
              Spiritual Message
            </div>
            <div className="hidden h-px flex-1 bg-gradient-to-r from-gold/40 via-white/20 to-transparent md:block" />
          </FadeIn>

          <div className="max-w-4xl">
            <FadeIn>
              <h1 className="mt-6 font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl drop-shadow-lg">
                Live Simply, Love Deeply, Serve Sincerely.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/90 sm:text-xl font-light">
                Embrace the core teachings of Amma, where true devotion is expressed not just in prayer, but through profound compassion, selflessness, and a life dedicated to uplifting others.
              </p>
              
              <div className="mt-12 flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10 backdrop-blur-md border border-white/20">
                  <Heart className="h-6 w-6 text-gold" />
                </div>
                <div>
                  <p className="font-display text-xl text-gold">Message Tone</p>
                  <p className="text-sm font-medium text-cream/80">Simple living, compassionate action</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <GlowLine />
      </section>

      {/* MESSAGE THEMES SECTION */}
      <section className="mx-auto max-w-6xl px-6 py-16 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <SectionHeading
            eyebrow="Message Themes"
            title="The Path of Righteousness and Devotion."
            description="Explore the foundational pillars of Amma's divine wisdom, guiding us toward a life of moral clarity, inner peace, and the alleviation of suffering in the world."
          />
        </FadeIn>

        <div className="mt-12 grid gap-8">
          {messageThemes.map((theme, index) => (
            <FadeIn
              key={theme.title}
              delay={index * 0.08}
              className="group relative overflow-hidden rounded-[2.5rem] border border-maroon/10 bg-white p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_15px_40px_-10px_rgba(58,29,38,0.12)] lg:p-12"
            >
              <div className="grid gap-6 lg:grid-cols-[0.34fr_0.66fr] items-start">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.32em] text-gold/80 group-hover:text-gold transition-colors">
                    Theme {index + 1}
                  </p>
                  <h3 className="mt-3 font-display text-3xl text-maroon group-hover:text-[#5a1c24] transition-colors">{theme.title}</h3>
                </div>
                <div className="relative">
                  <div className="absolute -left-6 top-0 hidden h-full w-px bg-gradient-to-b from-maroon/10 to-transparent lg:block" />
                  <p className="text-lg font-light leading-relaxed text-ink/80">{theme.text}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* REFLECTION PANEL (Matched to Wisdom / CTA UI) */}
        <FadeIn className="relative overflow-hidden mt-20 rounded-[3.5rem] bg-gradient-to-br from-[#4a2430] to-[#2d161d] shadow-2xl">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
          <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
            <Sparkles className="h-48 w-48 text-gold" />
          </div>
          
          <div className="relative z-10 p-10 lg:p-16">
            <p className="text-xs font-bold uppercase tracking-[0.34em] text-gold/90">
              Divine Reflection
            </p>
            <p className="mt-6 max-w-4xl font-display text-3xl leading-snug text-white lg:text-4xl text-balance">
              "Spirituality is not an escape from the world, but a commitment to becoming gentler, more disciplined, and more profoundly useful to humanity. Through selfless action, we find the Divine."
            </p>
            <div className="mt-10 h-px w-16 bg-gold/30" />
          </div>
        </FadeIn>
      </section>
    </SiteShell>
  );
}