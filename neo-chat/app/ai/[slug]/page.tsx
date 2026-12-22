import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { ShareButton } from "@/components/ShareButton";
import { MainNav } from "@/components/MainNav";
import { SEO_PAGES, pageBySlug } from "@/lib/seo-pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return SEO_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const page = pageBySlug((await params).slug);
  if (!page) return {};
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: `/ai/${page.slug}` },
    openGraph: { title: page.title, description: page.description, url: `/ai/${page.slug}` },
  };
}

export default async function SeoPage({ params }: { params: Promise<{ slug: string }> }) {
  const page = pageBySlug((await params).slug);
  if (!page) notFound();

  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };

  return (
    <div className="bg-cream text-ink min-h-screen px-5 sm:px-8">
      <div className="mx-auto max-w-3xl">
        <header className="flex items-center justify-between py-6">
          <Logo />
          <Link href="/chat" className="press lift bg-mint text-ink ring-gold-deep/30 rounded-xl px-4 py-2 text-sm font-semibold ring-1">
            Open chat
          </Link>
        </header>
        <MainNav />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
        <main className="py-8">
          <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl">{page.h1}</h1>
          <p className="text-ink/75 mt-5 text-lg leading-8">{page.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/chat" className="press lift bg-mint text-ink rounded-2xl px-6 py-3 font-semibold">Try it free</Link>
            <ShareButton className="ring-ink/20 rounded-2xl px-6 py-3 font-semibold ring-1" />
          </div>

          <h2 className="font-display mt-14 text-2xl font-semibold">What you can do</h2>
          <ul className="mt-4 space-y-2">
            {page.points.map((p) => (
              <li key={p} className="text-ink/80 flex gap-3 leading-7"><span className="text-gold-deep">◆</span>{p}</li>
            ))}
          </ul>

          <h2 className="font-display mt-14 text-2xl font-semibold">Try these</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-1">
            {page.prompts.map((p) => (
              <li key={p} dir="auto" className="bg-paper ring-gold-deep/20 rounded-2xl px-5 py-3 text-sm ring-1">{p}</li>
            ))}
          </ul>

          <h2 className="font-display mt-14 text-2xl font-semibold">Tips for better results</h2>
          <div className="mt-4 space-y-4 text-[15px] leading-7">
            {page.tips.map((t) => (
              <p key={t} className="text-ink/80">{t}</p>
            ))}
          </div>

          <h2 className="font-display mt-14 text-2xl font-semibold">Questions</h2>
          <div className="mt-4 space-y-3">
            {page.faq.map(([q, a]) => (
              <details key={q} className="bg-paper ring-gold-deep/20 rounded-2xl px-5 py-4 ring-1">
                <summary className="cursor-pointer text-sm font-semibold">{q}</summary>
                <p className="text-ink/70 mt-2 text-sm leading-6">{a}</p>
              </details>
            ))}
          </div>

          <h2 className="font-display mt-14 text-2xl font-semibold">More free tools</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {page.related.map((slug) => {
              const r = pageBySlug(slug);
              return r ? (
                <li key={slug}><Link href={`/ai/${slug}`} className="ring-gold-deep/30 hover:bg-paper rounded-xl px-4 py-2 text-sm font-semibold ring-1">{r.h1}</Link></li>
              ) : null;
            })}
          </ul>
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}
