import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LegalShell } from "@/components/LegalShell";
import { Rich } from "@/components/Rich";
import { ARTICLES, AUTHOR, articleBySlug, type Example } from "@/lib/articles";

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

const slugId = (h: string) => h.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function ExampleBox({ e }: { e: Example }) {
  return (
    <div className="bg-paper ring-gold-deep/20 mt-4 rounded-2xl p-5 ring-1">
      <p className="font-display text-lg font-semibold">{e.title}</p>
      <p className="text-ink/80 mt-2 whitespace-pre-line text-sm leading-relaxed">{e.text}</p>
    </div>
  );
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
    dateModified: a.updated,
    author: { "@type": "Person", name: AUTHOR, url: "https://dark-synapse.vercel.app/about" },
    publisher: { "@type": "Organization", name: "Cheap Mind organization" },
  };
  const related = (a.related ?? []).map((r) => ({ ...r, art: articleBySlug(r.slug) })).filter((r) => r.art);
  const shown = new Set(related.map((r) => r.slug));
  const fill = ARTICLES.filter((x) => x.slug !== a.slug && !shown.has(x.slug)).slice(0, Math.max(0, 3 - related.length));
  return (
    <LegalShell title={a.title} ads>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <p className="text-ink/55 -mt-4 text-sm">
        By <Link href="/about#author" className="underline underline-offset-4">{AUTHOR}</Link> · Published {a.date} · Sources checked {a.updated} · {a.minutes} min read
      </p>
      {a.sections.map((s) => (
        <section key={s.h} id={slugId(s.h)}>
          <h2 className="font-display mt-10 text-2xl font-semibold">{s.h}</h2>
          {s.p.map((t) => (
            <p key={t} className="mt-3"><Rich text={t} /></p>
          ))}
          {s.list && (
            <ol className="mt-3 list-decimal space-y-2 pl-6">
              {s.list.map((li) => (
                <li key={li}><Rich text={li} /></li>
              ))}
            </ol>
          )}
          {s.flow && (
            <figure className="bg-paper ring-gold-deep/20 mt-4 rounded-2xl p-5 ring-1">
              <figcaption className="font-display text-lg font-semibold">{s.flow.title}</figcaption>
              <ol className="mt-3 flex flex-col items-stretch gap-2 text-sm font-semibold sm:flex-row sm:items-center">
                {s.flow.steps.map((st, i) => (
                  <li key={st} className="flex flex-1 flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                    <span className="ring-gold-deep/30 flex-1 rounded-xl px-3 py-2 text-center ring-1">{st}</span>
                    {i < s.flow!.steps.length - 1 && <span aria-hidden className="text-gold-deep text-center sm:px-1">→</span>}
                  </li>
                ))}
              </ol>
            </figure>
          )}
          {s.table && (
            <div className="mt-4 overflow-x-auto rounded-2xl ring-1 ring-gold-deep/20">
              <table className="w-full min-w-[34rem] border-collapse text-left text-sm">
                <caption className="text-ink/60 bg-paper px-4 py-2 text-left text-xs font-semibold">{s.table.caption}</caption>
                <thead>
                  <tr className="bg-paper">
                    {s.table.head.map((c) => (
                      <th key={c} scope="col" className="border-ink/10 border-t px-4 py-2 font-semibold">{c}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {s.table.rows.map((r) => (
                    <tr key={r.join("|")} className="border-ink/10 border-t align-top">
                      {r.map((c, i) => (
                        <td key={i} className="px-4 py-2">{c}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {s.example && (Array.isArray(s.example) ? s.example : [s.example]).map((e) => <ExampleBox key={e.title} e={e} />)}
          {s.download && (
            <p className="bg-mint/40 ring-gold-deep/20 mt-4 rounded-2xl p-4 text-sm ring-1">
              <a href={s.download.href} download className="text-gold-deep font-semibold underline underline-offset-4">{s.download.label}</a>
              <span className="text-ink/70 block pt-1">{s.download.note}</span>
            </p>
          )}
          {s.after?.map((t) => (
            <p key={t} className="mt-3"><Rich text={t} /></p>
          ))}
        </section>
      ))}
      {a.sources.length > 0 && (
        <>
          <h2 className="font-display mt-12 text-2xl font-semibold">Sources and further reading</h2>
          <ul className="mt-3 list-disc space-y-1 pl-6 text-sm">
            {a.sources.map((src) => (
              <li key={src.u}>
                <a href={src.u} target="_blank" rel="noopener noreferrer" className="text-gold-deep underline underline-offset-4">{src.t}</a>
              </li>
            ))}
          </ul>
        </>
      )}
      <p className="text-ink/60 mt-8 text-sm">
        How this guide was written: it was drafted with AI assistance, then its claims were compared with the sources listed
        above on {a.updated}. It is general information, not professional advice. Read our full{" "}
        <Link href="/about#editorial" className="underline underline-offset-4">editorial process</Link>. Found a mistake? Tell us on the{" "}
        <Link href="/contact" className="underline underline-offset-4">contact page</Link> and we will correct it.
      </p>
      <div className="bg-paper ring-gold-deep/20 mt-12 rounded-2xl p-6 ring-1">
        <p className="font-display text-xl font-semibold">Try it yourself</p>
        <p className="text-ink/70 mt-1 text-sm">Cheap Mind AI is a free assistant for questions, writing and pictures, in English and Urdu. Its answers can be wrong, so check anything important.</p>
        <Link href="/chat" className="press lift bg-mint text-ink mt-4 inline-block rounded-xl px-5 py-2.5 text-sm font-semibold">Open chat</Link>
      </div>
      <h2 className="font-display mt-12 text-2xl font-semibold">Related guides</h2>
      <ul className="mt-3 space-y-3">
        {related.map((r) => (
          <li key={r.slug}>
            <Link href={`/guides/${r.slug}`} className="text-gold-deep font-semibold underline underline-offset-4">{r.art!.title}</Link>
            <span className="text-ink/65 block text-sm">{r.why}</span>
          </li>
        ))}
        {fill.map((o) => (
          <li key={o.slug}><Link href={`/guides/${o.slug}`} className="text-gold-deep font-semibold underline underline-offset-4">{o.title}</Link></li>
        ))}
      </ul>
    </LegalShell>
  );
}
