import Link from "next/link";
import { SEO_PAGES } from "@/lib/seo-pages";
import { ShareButton } from "@/components/ShareButton";

export const CONTACT_EMAIL = "hassan7534.j@gmail.com";

export function SiteFooter({ dark = false }: { dark?: boolean }) {
  return (
    <footer
      className={`mt-16 ${dark ? "text-cream/70" : "text-ink/60"}`}
    >
      <div className="gold-hairline" />
      <div className="grid gap-8 py-10 sm:grid-cols-3">
        <div>
          <p className="font-display text-ink text-xl font-semibold">
            Cheap Mind <span className="text-gold-deep italic">AI</span>
          </p>
          <p className="mt-2 max-w-[30ch] text-sm leading-6">
            A fast, refined AI assistant by the Cheap Mind organization.
          </p>
          <ShareButton className="ring-gold-deep/40 text-gold-deep mt-4 rounded-xl px-4 py-2 text-xs font-semibold ring-1" />
        </div>
        <div className="text-sm">
          <p className="text-ink mb-3 font-semibold uppercase tracking-wide text-xs">Explore</p>
          <ul className="space-y-2">
            <li><Link href="/chat" className="hover:text-ink">Chat</Link></li>
            <li><Link href="/about" className="hover:text-ink">About</Link></li>
            <li><Link href="/guides" className="hover:text-ink">Guides</Link></li>
            <li><Link href="/auth?mode=login" className="hover:text-ink">Log in</Link></li>
            <li><Link href="/auth" className="hover:text-ink">Sign up</Link></li>
            {SEO_PAGES.map((p) => (
              <li key={p.slug}><Link href={`/ai/${p.slug}`} className="hover:text-ink">{p.h1.split(":")[0]}</Link></li>
            ))}
          </ul>
        </div>
        <div className="text-sm">
          <p className="text-ink mb-3 font-semibold uppercase tracking-wide text-xs">Contact</p>
          <p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold-deep font-semibold underline underline-offset-4">
              {CONTACT_EMAIL}
            </a>
          </p>
          <p className="mt-2">Owner: MUHAMMAD.HASSAN</p>
          <p>Organization: Cheap Mind organization</p>
        </div>
      </div>
      <div className="border-ink/5 flex flex-wrap items-center justify-between gap-3 border-t py-6 text-xs">
        <p>© {new Date().getFullYear()} Cheap Mind organization. All rights reserved.</p>
        <nav className="flex gap-4" aria-label="Legal">
          <Link href="/privacy" className="hover:text-ink">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-ink">Terms</Link>
          <Link href="/disclaimer" className="hover:text-ink">Disclaimer</Link>
          <Link href="/contact" className="hover:text-ink">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
