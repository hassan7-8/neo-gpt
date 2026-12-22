import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { CONTACT_EMAIL, SiteFooter } from "@/components/SiteFooter";
import { MainNav } from "@/components/MainNav";
import { AdSenseScript } from "@/components/AdSenseScript";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Cheap Mind AI is a fast, refined AI assistant website built and owned by MUHAMMAD.HASSAN of the Cheap Mind organization.",
};

const FACTS = [
  ["Owner & website builder", "MUHAMMAD.HASSAN"],
  ["AI models", "Replies are written by third-party AI services, not trained by the owner"],
  ["Organization", "Cheap Mind organization"],
  ["What it does", "Fast answers and picture creation with Nano Image"],
  ["Contact", CONTACT_EMAIL],
];

export default function AboutPage() {
  return (
    <div className="bg-cream text-ink min-h-screen px-5 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <AdSenseScript />
        <header className="flex items-center justify-between py-6">
          <Logo />
          <nav className="flex items-center gap-2 text-sm font-semibold">
            <Link href="/chat" className="press lift bg-mint text-ink ring-gold-deep/30 rounded-xl px-4 py-2 ring-1">
              Open chat
            </Link>
          </nav>
        </header>
        <MainNav />

        <main>
          <section className="py-14 sm:py-20">
            <p className="text-gold-deep mb-4 text-xs font-semibold uppercase tracking-[0.25em]">About us</p>
            <h1 className="font-display max-w-3xl text-balance text-5xl font-semibold leading-[1.05] sm:text-6xl">
              A quiet, quick mind <span className="text-gold-deep italic">for everyday work.</span>
            </h1>
            <p className="text-ink/70 mt-6 max-w-[58ch] text-pretty text-lg leading-8">
              Cheap Mind AI is an AI assistant built to feel effortless: ask a question, get a clear answer
              quickly, or turn an idea into a picture with Nano Image. The website is built and owned by
              MUHAMMAD.HASSAN and belongs to the Cheap Mind organization.
            </p>
          </section>

          <section aria-labelledby="facts" className="pb-10">
            <h2 id="facts" className="sr-only">Key facts</h2>
            <dl className="bg-paper ring-gold-deep/20 shadow-pop-sm grid gap-px overflow-hidden rounded-3xl ring-1 sm:grid-cols-2">
              {FACTS.map(([k, v]) => (
                <div key={k} className="bg-paper p-6">
                  <dt className="text-ink/50 text-xs font-semibold uppercase tracking-wide">{k}</dt>
                  <dd className="font-display mt-2 text-xl font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="grid gap-4 py-8 sm:grid-cols-3">
            {[
              ["Our promise", "Answers that are short, clear and useful, without the noise."],
              ["Our craft", "Every screen is designed to feel calm, premium and easy to use."],
              ["Your privacy", "Login is handled securely, and your account stays yours."],
            ].map(([t, d]) => (
              <div key={t} className="ring-gold-deep/20 rounded-3xl p-6 ring-1">
                <h3 className="font-display text-xl font-semibold">{t}</h3>
                <p className="text-ink/70 mt-2 text-sm leading-6">{d}</p>
              </div>
            ))}
          </section>
          <section className="max-w-3xl space-y-4 py-10 text-[15px] leading-7">
            <h2 className="font-display text-3xl font-semibold">What Cheap Mind AI does</h2>
            <p>
              Cheap Mind AI lets you chat with an AI assistant in English, Urdu or Roman Urdu, create pictures from
              a short description, and edit your own photos with words. You can use it as a guest, or create a free
              account to save your chats and set your preferences. It runs in a web browser on phones and computers,
              so there is nothing to install.
            </p>
            <h2 className="font-display pt-4 text-3xl font-semibold">How the AI part works</h2>
            <p>
              The replies and pictures are produced by third-party AI services. The owner built the website, the
              design and the features around them, but did not train those AI models. AI can make mistakes, so
              please check important facts, and do not rely on it for medical, legal or financial decisions.
            </p>
            <h2 className="font-display pt-4 text-3xl font-semibold">Our written guides</h2>
            <p>
              Besides the tool, we publish practical guides on topics such as writing a CV, planning your study time,
              learning English and using AI wisely. You can read them in our <Link href="/guides" className="text-gold-deep underline">Guides section</Link>.
              The guides are written for general information and are reviewed and updated when we find mistakes. If
              you spot one, please <Link href="/contact" className="text-gold-deep underline">tell us</Link>.
            </p>
            <h2 className="font-display pt-4 text-3xl font-semibold">Advertising and independence</h2>
            <p>
              The service is free to use. To pay for it, the website may show advertising from Google AdSense. Ads
              never change the answers the AI gives. Read how we handle information in our{" "}
              <Link href="/privacy" className="text-gold-deep underline">Privacy Policy</Link> and our{" "}
              <Link href="/terms" className="text-gold-deep underline">Terms of Use</Link>.
            </p>
          </section>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
