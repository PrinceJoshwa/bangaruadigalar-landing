import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  Gem,
  HeartHandshake,
  Play,
  Sparkles,
  SunMedium,
  Users,
} from "lucide-react";
import { FadeIn, GlowLine } from "@/components/motion";
import { SectionHeading } from "@/components/section-heading";
import { SiteShell } from "@/components/site-shell";
import {
  bioMoments,
  blessingHighlights,
  connectLinks,
  ctaContent,
  featuredVideo,
  galleryMoments,
  heroStats,
  impactStats,
  messageThemes,
  navItems,
  programsGrid,
  sacredImages,
  upcomingEvents,
  wisdomQuotes,
} from "@/lib/content";

export default function HomePage() {
  return (
    <SiteShell>
      {/* HERO SECTION */}
      <section className="relative isolate min-h-[90vh] flex items-center overflow-hidden pb-16 pt-24 lg:pb-24 lg:pt-32">
        {/* Preserved your exact hero background gradient */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `linear-gradient(125deg, rgba(39,17,25,0.82), rgba(92,45,52,0.48) 42%, rgba(252,246,238,0.06) 100%), url(${sacredImages.desktopBanner})`,
            backgroundSize: "cover",
            backgroundPosition: "center top",
          }}
        />
        <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_18%_16%,rgba(207,169,95,0.24),transparent_18%),radial-gradient(circle_at_78%_14%,rgba(255,255,255,0.12),transparent_18%),linear-gradient(180deg,rgba(29,12,18,0.08),rgba(29,12,18,0.58))]" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <FadeIn className="mb-12 flex flex-wrap items-center gap-4">
            <div className="rounded-full border border-white/20 bg-gradient-to-r from-white/10 to-white/5 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.34em] text-gold backdrop-blur-xl shadow-[0_4px_20px_rgba(207,169,95,0.15)]">
              Divine Grace & Blessings
            </div>
            <div className="hidden h-px flex-1 bg-gradient-to-r from-gold/40 via-white/20 to-transparent md:block" />
          </FadeIn>

          <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <FadeIn className="max-w-4xl">
              <p className="text-sm font-semibold uppercase tracking-[0.38em] text-gold/90 drop-shadow-sm">
                Sacred Presence of Melmaruvathur
              </p>
              <h1 className="mt-6 font-display text-5xl leading-[1.05] text-white sm:text-6xl lg:text-7xl xl:text-[5.5rem] drop-shadow-lg">
                Experience the Divine Grace and Boundless Love of Amma.
              </h1>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-cream/90 sm:text-xl font-light">
                Step into a sanctuary of peace, devotion, and selfless service. Discover the profound teachings and universal love that guide millions on their spiritual journey toward inner awakening.
              </p>
              <div className="mt-12 flex flex-wrap gap-5">
                <Link
                  href="/amma/about-amma"
                  className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-gold to-[#e8c686] px-8 py-4 text-sm font-bold text-[#2d1a1a] shadow-[0_8px_25px_rgba(207,169,95,0.25)] transition-all hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(207,169,95,0.35)]"
                >
                  Explore the Story
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/amma/divine-wisdom"
                  className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/5 px-8 py-4 text-sm font-semibold text-cream backdrop-blur-md transition-all hover:bg-white/15"
                >
                  Read Divine Wisdom
                </Link>
              </div>
            </FadeIn>

            <FadeIn delay={0.12} className="grid gap-6 lg:pl-10 relative">
              <div className="absolute -inset-10 bg-[radial-gradient(circle_at_center,rgba(207,169,95,0.1),transparent_70%)] blur-2xl -z-10" />
              
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="col-span-1 sm:col-span-2 overflow-hidden rounded-[2.5rem] border border-white/20 shadow-2xl backdrop-blur-md bg-gradient-to-br from-white/10 to-white/5 p-8 relative">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-gold/0 via-gold/50 to-gold/0" />
                  <div className="flex items-center gap-3 text-gold">
                    <Sparkles className="h-5 w-5" />
                    <span className="text-xs uppercase tracking-[0.34em] text-cream/80 font-semibold">
                      Divine Mission
                    </span>
                  </div>
                  <p className="mt-6 font-display text-3xl leading-snug text-white">
                    Guided by a singular vision of uniting humanity through selfless service, compassion, and spiritual enlightenment.
                  </p>
                </div>

                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[2rem] border border-white/15 bg-gradient-to-br from-white/10 to-transparent p-6 text-cream shadow-lg backdrop-blur-xl transition-all hover:bg-white/10"
                  >
                    <p className="font-display text-4xl text-gold drop-shadow-md">{stat.value}</p>
                    <p className="mt-3 text-sm font-medium leading-6 text-cream/80">{stat.label}</p>
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 lg:px-10">
        <GlowLine />
      </section>

      {/* STORY SECTION */}
      <section className="relative mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <SectionHeading
            eyebrow="Who Is Bangaru Adigalar"
            title="Discover the Divine Avatar Guiding Humanity Through Universal Love."
            description="Learn about the extraordinary life, profound wisdom, and boundless compassion of His Holiness Bangaru Adigalar, fondly known to millions as Amma."
          />
        </FadeIn>

        <div className="mt-16 grid gap-12 lg:gap-16">
          {bioMoments.map((item, index) => (
            <FadeIn
              key={item.title}
              delay={index * 0.08}
              className="group grid gap-10 overflow-hidden rounded-[3rem] border border-maroon/5 bg-gradient-to-br from-white via-white to-cream/30 p-8 shadow-[0_20px_40px_-15px_rgba(58,29,38,0.08)] transition-all hover:shadow-[0_20px_50px_-15px_rgba(58,29,38,0.12)] lg:grid-cols-[0.9fr_1.1fr] lg:p-12 lg:gap-16 items-center"
            >
              <div
                className={`relative min-h-[400px] w-full overflow-hidden rounded-[2.5rem] shadow-2xl ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div
                  className="absolute inset-0 transition-transform duration-1000 group-hover:scale-105"
                  style={{
                    backgroundImage: `linear-gradient(180deg, rgba(63,32,40,0.05), rgba(63,32,40,0.4)), url(${item.image})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                />
              </div>
              <div className={`flex flex-col justify-center ${index % 2 === 1 ? "lg:order-1" : ""}`}>
                <div className="inline-flex items-center gap-3 rounded-full bg-maroon/5 px-4 py-2 w-max">
                  <Gem className="h-4 w-4 text-gold" />
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-maroon/80">
                    Sacred Chapter {index + 1}
                  </p>
                </div>
                <h3 className="mt-8 font-display text-4xl leading-tight text-maroon md:text-5xl">
                  {item.title}
                </h3>
                <p className="mt-6 text-lg font-light leading-relaxed text-ink/80">{item.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* WISDOM / BLESSINGS */}
      <section className="relative isolate py-24">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#3a1d26] via-[#2d161d] to-[#1f0e13]" />
        <div className="absolute inset-0 -z-10 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
        
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-[1fr_1fr] items-center">
            <FadeIn className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-10 text-cream shadow-2xl backdrop-blur-xl lg:p-14">
              <div className="absolute top-0 right-0 p-8 opacity-20">
                <Sparkles className="h-24 w-24 text-gold" />
              </div>
              <p className="text-sm font-bold uppercase tracking-[0.34em] text-gold/90">
                Wisdom & Blessings
              </p>
              <h2 className="mt-6 font-display text-4xl leading-tight text-white lg:text-5xl">
                Timeless Wisdom, Inner Peace, and Boundless Blessings.
              </h2>
              <p className="mt-6 text-lg font-light leading-relaxed text-cream/80">
                Find solace in Amma's divine words. These teachings offer a guiding light through life's challenges, filling our hearts with grace, clarity, and deep spiritual warmth.
              </p>
              <div className="mt-12 grid gap-6">
                {blessingHighlights.map((item, index) => (
                  <FadeIn
                    key={item.title}
                    delay={index * 0.08}
                    className="group rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-colors hover:bg-white/10"
                  >
                    <p className="font-display text-2xl text-gold group-hover:text-white transition-colors">{item.title}</p>
                    <p className="mt-3 text-base leading-relaxed text-cream/80">{item.text}</p>
                  </FadeIn>
                ))}
              </div>
            </FadeIn>

            <FadeIn className="grid gap-8">
              {wisdomQuotes.map((item, index) => (
                <div
                  key={item.quote}
                  className="relative overflow-hidden rounded-[2.5rem] border border-maroon/30 bg-gradient-to-br from-[#4a2430] to-[#2d161d] p-10 shadow-2xl"
                >
                  <p className="font-display text-3xl leading-snug text-gold lg:text-4xl text-balance">"{item.quote}"</p>
                  <div className="mt-8 flex items-center gap-4">
                    <div className="h-px w-12 bg-gold/30" />
                    <p className="text-sm font-semibold uppercase tracking-widest text-cream/60">{item.note}</p>
                  </div>
                </div>
              ))}
            </FadeIn>
          </div>
        </div>
      </section>

      {/* IMPACT & REACH */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] items-center">
          <FadeIn>
            <SectionHeading
              eyebrow="Impact & Reach"
              title="A Global Movement of Selfless Service and Awakening."
              description="Through countless charitable initiatives and spiritual centers, Amma's mission touches millions of lives across the globe, bringing hope and healing to those in need."
            />
          </FadeIn>

          <div className="grid gap-6 sm:grid-cols-2">
            {impactStats.map((item, index) => (
              <FadeIn
                key={item.label}
                delay={index * 0.08}
                className="group relative overflow-hidden rounded-[2.5rem] border border-maroon/10 bg-gradient-to-br from-white to-cream/20 p-8 shadow-[0_10px_30px_-15px_rgba(58,29,38,0.1)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(58,29,38,0.15)]"
              >
                <div className="absolute -right-4 -top-4 opacity-5 transition-transform group-hover:scale-150">
                  <Users className="h-32 w-32 text-maroon" />
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-maroon/5">
                    <Users className="h-5 w-5 text-maroon" />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-maroon/60">
                    Reach
                  </p>
                </div>
                <p className="mt-8 font-display text-5xl text-maroon">{item.value}</p>
                <p className="mt-4 text-base font-medium text-ink/80">{item.label}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* TEACHINGS / PROGRAMS GRID */}
<section className="relative isolate overflow-hidden bg-gradient-to-b from-transparent to-[#F9F6F0]/50 py-24 sm:py-32">
        
        {/* Ambient background glow for a premium, ethereal feel */}
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 transform-gpu overflow-hidden blur-3xl sm:top-[-10rem]">
          <div className="relative left-1/2 -z-10 aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#3A1D26] to-[#CFB53B] opacity-5 sm:left-[calc(50%-40rem)] sm:w-[72.1875rem]"></div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
          <FadeIn className="mx-auto max-w-3xl text-center">
            <SectionHeading
              eyebrow="Teachings & Programs"
              title="Pathways to Devotion, Community Service, and Inner Peace."
              description="Engage with our diverse spiritual programs, participate in sacred rituals, and join hands in community service to deepen your connection with the Divine."
            />
          </FadeIn>

          <div className="mt-16 grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-4">
            {programsGrid.map((item, index) => (
              <FadeIn
                key={item.title}
                delay={index * 0.08}
                className="group relative flex flex-col justify-between overflow-hidden rounded-[2.5rem] border border-[#3A1D26]/10 bg-white p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(58,29,38,0.12)] sm:p-10"
              >
                {/* Subtle hover gradient background inside the card */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#F9F6F0] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative z-10 flex h-full flex-col">
                  {/* Icon Container with fluid animation */}
                  <div className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#3A1D26]/5 text-[#3A1D26] ring-1 ring-[#3A1D26]/10 transition-all duration-500 group-hover:scale-110 group-hover:bg-[#3A1D26] group-hover:text-yellow-500 group-hover:shadow-lg">
                    <SunMedium className="h-8 w-8 transition-transform duration-700 group-hover:rotate-45" />
                  </div>
                  
                  <h3 className="mb-4 font-display text-2xl font-medium tracking-tight text-[#3A1D26] lg:text-3xl">
                    {item.title}
                  </h3>
                  
                  <p className="text-base font-light leading-relaxed text-gray-600 flex-grow">
                    {item.text}
                  </p>
                  
                  {/* Refined "Read More" Interaction */}
                  <div className="mt-10 flex w-max items-center gap-4 text-sm font-semibold uppercase tracking-widest text-[#3A1D26] transition-colors duration-300 group-hover:text-yellow-600">
                    <span className="relative">
                      Read More
                      {/* Animated Underline */}
                      <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-yellow-500 transition-all duration-300 group-hover:w-full"></span>
                    </span>
                    
                    {/* Circular Arrow Button that fills on hover */}
                    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#3A1D26]/20 bg-transparent transition-all duration-300 group-hover:border-yellow-500 group-hover:bg-yellow-500 group-hover:text-white">
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED VIDEO */}
<section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10">
        {/* Adjusted grid to ensure both columns stretch to the same height naturally */}
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:gap-8 xl:gap-12 items-stretch">
          
          {/* Left Column: Image/Video Card */}
          <FadeIn className="group relative flex min-h-[500px] w-full flex-col justify-end overflow-hidden rounded-[2.5rem] shadow-2xl lg:min-h-[600px]">
            {/* Semantic Image Tag replacing inline background */}
            <img
              src={sacredImages.celebration}
              alt="Featured Celebration"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
            />
            
            {/* Smoother Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#3A1D26]/95 via-[#3A1D26]/50 to-transparent transition-opacity duration-500" />
            
            {/* Content Container */}
            <div className="relative z-10 p-8 sm:p-10 lg:p-14 text-white">
              {/* Refined Glassmorphism Play Button */}
              <button className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition-all duration-300 hover:scale-110 hover:bg-white hover:border-white group/btn shadow-[0_0_30px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]">
                <Play className="ml-1 h-8 w-8 text-white transition-colors group-hover/btn:text-[#3A1D26]" />
              </button>
              
              <div className="mb-3 flex items-center gap-3 transform transition-transform duration-500 group-hover:-translate-y-1">
                <span className="h-[2px] w-8 bg-yellow-500/90"></span>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-yellow-500 drop-shadow-sm">
                  Featured Discourse
                </p>
              </div>
              
              <p className="max-w-xl font-display text-3xl font-medium leading-tight tracking-tight text-white drop-shadow-lg sm:text-4xl transform transition-transform duration-500 delay-75 group-hover:-translate-y-1">
                Witness the profound impact of Amma's grace and teachings through powerful discourses and sacred moments.
              </p>
            </div>
          </FadeIn>

          {/* Right Column: Content Card */}
          <FadeIn className="flex h-full flex-col justify-center rounded-[2.5rem] border border-[#3A1D26]/5 bg-gradient-to-br from-white to-[#F9F6F0] p-8 sm:p-12 lg:p-14 shadow-xl">
            {/* Added a subtle decorative element to tie it to the left side */}
            <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#3A1D26]/5 text-[#3A1D26]">
              <Play className="h-6 w-6 opacity-80" />
            </div>

            <h3 className="font-display text-3xl font-medium tracking-tight text-[#3A1D26] sm:text-4xl lg:text-5xl lg:leading-[1.15]">
              {featuredVideo.title}
            </h3>
            
            <p className="mt-6 text-lg font-light leading-relaxed text-gray-600">
              {featuredVideo.text}
            </p>
            
            <div className="mt-10 mt-auto pt-4">
              {/* Modernized CTA Button */}
              <button className="group inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#3A1D26] px-8 py-4 text-sm font-semibold tracking-wide text-white transition-all duration-300 hover:bg-[#5a1c24] hover:shadow-xl hover:-translate-y-1 hover:ring-4 hover:ring-[#3A1D26]/20">
                <Play className="h-4 w-4 text-yellow-500 transition-transform group-hover:scale-110" />
                {featuredVideo.ctaLabel}
              </button>
            </div>
          </FadeIn>
          
        </div>
      </section>

      {/* GALLERY */}
<section className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-10">
  <FadeIn className="mb-16">
    <SectionHeading
      eyebrow="Gallery"
      title="Glimpses of Divine Grace and Sacred Celebrations."
      description="Experience the spiritual vibrancy and serenity of Melmaruvathur through these captured moments of devotion, festivals, and selfless service."
    />
  </FadeIn>

  {/* Changed to a 12-column grid for the bento-box layout */}
  <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-6 lg:gap-8">
    {galleryMoments.map((item, index) => {
      // Creates an alternating pattern: Wide, Narrow, Narrow, Wide
      const isWide = index % 4 === 0 || index % 4 === 3;

      return (
        <FadeIn
          key={item.title}
          delay={index * 0.08}
          className={`group relative h-[380px] overflow-hidden rounded-3xl shadow-md transition-shadow hover:shadow-xl md:h-[450px] lg:border border-white/10 ${
            isWide ? "md:col-span-7" : "md:col-span-5"
          }`}
        >
          {/* Image Layer */}
          <img
            src={item.image}
            alt={item.title}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />

          {/* Gradient Overlay Layer */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#3A1D26]/95 via-[#3A1D26]/40 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

          {/* Content Layer */}
          <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
            <div className="transform transition-transform duration-500 ease-out group-hover:-translate-y-2">
              
              <div className="mb-3 flex items-center gap-3">
                {/* Decorative Accent Line */}
                <span className="h-[2px] w-6 bg-yellow-500/80 transition-all duration-500 group-hover:w-10"></span>
                <p className="text-xs font-bold uppercase tracking-widest text-yellow-500 drop-shadow-sm">
                  Sacred Moment
                </p>
              </div>

              <h3 className="font-display text-2xl font-medium tracking-tight text-white drop-shadow-md sm:text-3xl">
                {item.title}
              </h3>
              
            </div>
          </div>
        </FadeIn>
      );
    })}
  </div>
</section>

      {/* UPCOMING EVENTS */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <FadeIn className="text-center max-w-3xl mx-auto mb-16">
          <SectionHeading
            eyebrow="Upcoming Events"
            title="Join Our Sacred Gatherings and Divine Festivals."
            description="Stay connected with upcoming darshan schedules, community rituals, and spiritual events happening at the Siddhar Peetam and centers worldwide."
          />
        </FadeIn>

        <div className="grid gap-8 lg:grid-cols-3">
          {upcomingEvents.map((item, index) => (
            <FadeIn
              key={item.title}
              delay={index * 0.08}
              className="group rounded-[2.5rem] border border-maroon/10 bg-white p-10 shadow-sm transition-all hover:shadow-[0_15px_30px_-10px_rgba(58,29,38,0.1)] hover:-translate-y-1"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/10 text-gold group-hover:bg-gold group-hover:text-maroon transition-colors">
                  <CalendarDays className="h-6 w-6" />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.3em] text-maroon/60">
                  Event
                </p>
              </div>
              <h3 className="mt-8 font-display text-3xl text-maroon">{item.title}</h3>
              <p className="mt-3 inline-block rounded-full bg-maroon/5 px-4 py-1.5 text-sm font-semibold text-maroon">{item.time}</p>
              <p className="mt-6 text-base font-light leading-relaxed text-ink/70">{item.text}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="mx-auto max-w-7xl px-6 pb-32 pt-10 lg:px-10">
        <FadeIn className="relative overflow-hidden rounded-[3.5rem] bg-gradient-to-br from-[#4a2430] to-[#2d161d] shadow-2xl">
          <div className="absolute inset-0 bg-[url('/noise.png')] opacity-20 mix-blend-overlay" />
          
          <div className="relative grid gap-12 p-10 lg:grid-cols-[1.1fr_0.9fr] lg:p-16 items-center">
            <div>
              <p className="text-sm font-bold uppercase tracking-[0.34em] text-gold/90">
                Connect / Follow
              </p>
              <h2 className="mt-6 max-w-2xl font-display text-5xl leading-tight text-white lg:text-6xl">
                {ctaContent.title}
              </h2>
              <p className="mt-6 max-w-xl text-lg font-light leading-relaxed text-cream/80">
                {ctaContent.text}
              </p>
            </div>
            
            <div className="grid gap-5 sm:grid-cols-2">
              {connectLinks.map((item) => (
                <div
                  key={item.title}
                  className="group rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-md transition-all hover:bg-white/10 hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between">
                    <HeartHandshake className="h-6 w-6 text-gold" />
                    <ArrowRight className="h-5 w-5 text-white/30 transition-transform group-hover:translate-x-1 group-hover:text-white" />
                  </div>
                  <p className="mt-6 font-display text-2xl text-white">{item.title}</p>
                  <p className="mt-2 text-sm text-cream/70">{item.text}</p>
                </div>
              ))}
              
              <Link
                href={navItems[1]?.href ?? "/amma/about-amma"}
                className="group sm:col-span-2 rounded-[2rem] border border-gold/30 bg-gradient-to-r from-gold to-[#e8c686] p-8 text-[#2d1a1a] shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl"
              >
                <div className="flex items-center justify-between">
                  <HeartHandshake className="h-8 w-8 text-maroon" />
                  <ArrowRight className="h-6 w-6 text-maroon/60 transition-transform group-hover:translate-x-2 group-hover:text-maroon" />
                </div>
                <p className="mt-8 font-display text-3xl font-bold">Explore More</p>
                <p className="mt-3 text-base font-medium text-[#4a2430]">
                  Journey deeper into the divine teachings, witness the miracles, and explore the profound biography of our beloved Amma.
                </p>
              </Link>
            </div>
          </div>
        </FadeIn>
      </section>
    </SiteShell>
  );
}