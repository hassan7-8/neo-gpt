import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/LegalShell";
import { ARTICLES } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Guides",
  description: "Free, practical guides on writing a CV, making a study plan, asking AI better questions, writing captions and checking AI answers.",
  alternates: { canonical: "/guides" },
};

export default function GuidesPage() {
  return (
    <LegalShell title="Guides" ads>
      <p>Short, practical guides written to help you study, work and use AI tools more wisely. Each one lists its sources, shows when they were last checked and links to related guides. Read how we write and review them in our <Link href="/about#editorial" className="text-gold-deep font-semibold underline underline-offset-4">editorial process</Link>.</p>
      <ul className="grid gap-4">
        {ARTICLES.map((a) => (
          <li key={a.slug}>
            <Link href={`/guides/${a.slug}`} className="bg-paper ring-gold-deep/20 lift block rounded-2xl p-6 ring-1">
              <h2 className="font-display text-xl font-semibold">{a.title}</h2>
              <p className="text-ink/70 mt-2 text-sm leading-6">{a.description}</p>
              <p className="text-ink/50 mt-3 text-xs">{a.minutes} min read</p>
            </Link>
          </li>
        ))}
      </ul>
    </LegalShell>
  );
}
