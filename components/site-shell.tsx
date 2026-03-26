import type { ReactNode } from "react";
import Link from "next/link";
import { Flower2 } from "lucide-react";
import { navItems } from "@/lib/content";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f8efe3] text-ink">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(207,169,95,0.12),transparent_22%),radial-gradient(circle_at_15%_20%,rgba(199,142,131,0.14),transparent_24%)]" />
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[linear-gradient(180deg,rgba(71,41,55,0.88),rgba(71,41,55,0.64))] backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <Link href="/" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-white/12 shadow-halo">
              <Flower2 className="h-5 w-5 text-gold" />
            </span>
            <div>
              <p className="font-display text-lg text-cream">Bangaru Adigalar</p>
              <p className="text-xs uppercase tracking-[0.32em] text-cream/55">
                Melmaruvathur
              </p>
            </div>
          </Link>
          <nav className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-medium text-cream/75 transition hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/55 to-transparent" />
        <div className="border-t border-white/10 md:hidden">
          <nav className="mx-auto flex max-w-7xl gap-5 overflow-x-auto px-6 py-3 text-sm">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap font-medium text-cream/72 transition hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="relative z-10">{children}</main>
      <footer className="border-t border-white/10 bg-[linear-gradient(180deg,rgba(71,41,55,0.88),rgba(55,31,42,0.94))]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-sm text-cream/62 lg:flex-row lg:items-center lg:justify-between lg:px-10">
          <p className="text-white">Luxury spiritual concept for Bangaru Adigalar and Melmaruvathur devotion.</p>
          <p className="text-white">omsakthi amma</p>
        </div>
      </footer>
    </div>
  );
}
