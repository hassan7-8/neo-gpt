import type { ReactNode } from "react";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { MainNav } from "@/components/MainNav";
import { AdSenseScript } from "@/components/AdSenseScript";

/** Shared frame for the Privacy, Terms, Contact and Guides pages. */
export function LegalShell({ title, updated, children, ads = false }: { title: string; updated?: string; children: ReactNode; ads?: boolean }) {
  return (
    <div className="bg-cream text-ink min-h-screen px-5 sm:px-8">
      <div className="mx-auto max-w-3xl">
        {ads && <AdSenseScript />}
        <header className="flex items-center justify-between py-6">
          <Logo />
          <nav className="flex items-center gap-2 text-sm font-semibold">
            <Link href="/guides" className="text-ink/70 hover:text-ink hidden px-3 py-2 sm:inline">Guides</Link>
            <Link href="/chat" className="press lift bg-mint text-ink ring-gold-deep/30 rounded-xl px-4 py-2 ring-1">Open chat</Link>
          </nav>
        </header>
        <MainNav />
        <main className="py-8">
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">{title}</h1>
          {updated && <p className="text-ink/55 mt-3 text-sm">Last updated: {updated}</p>}
          <div className="legal mt-8 space-y-5 text-[15px] leading-7">{children}</div>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
