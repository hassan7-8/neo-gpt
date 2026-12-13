import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LegalShell } from "@/components/LegalShell";
import { ARTICLES, articleBySlug } from "@/lib/articles";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const a = articleBySlug((await params).slug);
  if (!a) return {};
  return {
    title: a.title,
    description: a.description,
    alternates: { canonical: `/guides/${a.slug}` },
    openGraph: { title: a.title, description: a.description, url: `/guides/${a.slug}`, type: "article" },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    datePublished: a.date,
    dateModified: a.date,
    author: { "@type": "Organization", name: "Cheap Mind AI" },
    publisher: { "@type": "Organization", name: "Cheap Mind organization" },
  };
  const others = ARTICLES.filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <LegalShell title={a.title} ads>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p className="text-ink/55 -mt-4 text-sm">{a.date} · {a.minutes} min read</p>
      {a.sections.map((s) => (
        <section key={s.h}>
          <h2 className="font-display mt-10 text-2xl font-semibold">{s.h}</h2>
          {s.p.map((t) => (
            <p key={t} className="mt-3">{t}</p>
          ))}
        </section>
      ))}
      <div className="bg-paper ring-gold-deep/20 mt-12 rounded-2xl p-6 ring-1">
        <p className="font-display text-xl font-semibold">Try it yourself</p>
        <p className="text-ink/70 mt-1 text-sm">Cheap Mind AI is a free assistant for questions, writing and pictures, in English and Urdu.</p>
        <Link href="/chat" className="press lift bg-mint text-ink mt-4 inline-block rounded-xl px-5 py-2.5 text-sm font-semibold">Open chat</Link>
      </div>
      <h2 className="font-display mt-12 text-2xl font-semibold">More guides</h2>
      <ul className="mt-3 space-y-2">
        {others.map((o) => (
          <li key={o.slug}><Link href={`/guides/${o.slug}`} className="text-gold-deep font-semibold underline underline-offset-4">{o.title}</Link></li>
        ))}
      </ul>
    </LegalShell>
  );
}
