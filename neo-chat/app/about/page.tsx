import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { CONTACT_EMAIL, SiteFooter } from "@/components/SiteFooter";
import { MainNav } from "@/components/MainNav";
import { AdSenseScript } from "@/components/AdSenseScript";
import { GUEST_MESSAGE_LIMIT } from "@/lib/guest-limit";

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
  description:
    "Cheap Mind AI is a fast, refined AI assistant website built and owned by MUHAMMAD.HASSAN of the Cheap Mind organization.",
};

const FACTS = [
  ["Owner & website builder", "MUHAMMAD.HASSAN"],
  ["AI replies", "Written by AI models, so please double-check important facts"],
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
            ].map(([t, d]) => (
              <div key={t} className="ring-gold-deep/20 rounded-3xl p-6 ring-1">
                <h3 className="font-display text-xl font-semibold">{t}</h3>
                <p className="text-ink/70 mt-2 text-sm leading-6">{d}</p>
              </div>
            ))}
            <div className="ring-gold-deep/20 rounded-3xl p-6 ring-1">
              <h3 className="font-display text-xl font-semibold">Your privacy</h3>
              <p className="text-ink/70 mt-2 text-sm leading-6">
                If you sign up we keep your email address and the profile details and saved chats you choose to add. Your messages are sent to
                our AI provider to create replies. We use this only to run the service and we do not sell it. Details are in the{" "}
                <Link href="/privacy#information-we-collect" className="text-gold-deep underline">Privacy Policy</Link>; to ask about or delete your data, use the{" "}
                <Link href="/contact#data-requests" className="text-gold-deep underline">contact page</Link>.
              </p>
            </div>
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
              The replies and pictures are produced by AI models. The owner built the website, the design and the
              features around them. AI can make mistakes, so
              please check important facts, and do not rely on it for medical, legal or financial decisions.
            </p>
            <h2 className="font-display pt-4 text-3xl font-semibold">Our written guides</h2>
            <p>
              Besides the tool, we publish practical guides on topics such as writing a CV, planning your study time,
              learning English and using AI wisely. You can read them in our <Link href="/guides" className="text-gold-deep underline">Guides section</Link>.
              Each guide lists its sources and the date they were last checked; see how we review them in the{" "}<Link href="#editorial" className="text-gold-deep underline">editorial process</Link> below. If
              you spot a mistake, please <Link href="/contact" className="text-gold-deep underline">tell us</Link>.
            </p>
            <h2 id="free-use" className="font-display scroll-mt-6 pt-4 text-3xl font-semibold">Free use and limits</h2>
            <p>The service is free. These are the limits that apply right now. They may change, and this page is where we keep them up to date.</p>
            <div className="ring-gold-deep/20 overflow-x-auto rounded-2xl ring-1">
              <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-paper"><th className="px-4 py-2">Feature</th><th className="px-4 py-2">Guest (no account)</th><th className="px-4 py-2">Free account</th></tr>
                </thead>
                <tbody>
                  <tr className="border-ink/10 border-t"><td className="px-4 py-2">Chat messages</td><td className="px-4 py-2">{GUEST_MESSAGE_LIMIT} per hour</td><td className="px-4 py-2">No fixed count set by us</td></tr>
                  <tr className="border-ink/10 border-t"><td className="px-4 py-2">Nano Image (pictures)</td><td className="px-4 py-2">Not included</td><td className="px-4 py-2">Included</td></tr>
                  <tr className="border-ink/10 border-t"><td className="px-4 py-2">Photo editing</td><td className="px-4 py-2">Not included</td><td className="px-4 py-2">Included</td></tr>
                  <tr className="border-ink/10 border-t"><td className="px-4 py-2">Saved chats and profile</td><td className="px-4 py-2">Not included</td><td className="px-4 py-2">Included</td></tr>
                </tbody>
              </table>
            </div>
            <p>
              The guest allowance is counted per internet connection, is a best-effort count, and can reset when our server restarts. Even with an account,
              the AI service behind the site can be busy or reach its own usage cap, and then everyone may be asked to wait and try again. We may add or
              change limits to keep the service fair and available, as described in our <Link href="/terms" className="text-gold-deep underline">Terms of Use</Link>.
            </p>
            <h2 id="editorial" className="font-display scroll-mt-6 pt-4 text-3xl font-semibold">How our guides are written and reviewed</h2>
            <p>This is the process we actually follow for each guide:</p>
            <ol className="list-decimal space-y-1 pl-6">
              <li>The guide is drafted with the help of an AI assistant, which we say openly on every guide.</li>
              <li>Each claim that rests on a source is compared with that source. Every source link is opened to make sure it leads to the page we describe.</li>
              <li>Examples and figures that are invented to illustrate an idea are labelled as illustrative.</li>
              <li>The date shown as &quot;Sources checked&quot; is the last time steps 1 to 3 were done. We re-check guides at least every six months, and sooner when we learn that a source has changed or a reader reports a mistake.</li>
              <li>Corrections are made on the guide itself. Report a mistake on the <Link href="/contact#data-requests" className="text-gold-deep underline">contact page</Link>.</li>
            </ol>
            <p>The guides give general information, not professional advice. They do not replace a doctor, lawyer, teacher or qualified careers adviser.</p>
            <h2 id="author" className="font-display scroll-mt-6 pt-4 text-3xl font-semibold">About the author</h2>
            <p>
              The guides are published under the name MUHAMMAD.HASSAN, who owns and runs Cheap Mind AI as part of the Cheap Mind organization. He builds the website and
              edits the guides; he is not a certified careers adviser, teacher or lawyer, which is why every guide points to the public sources it relies on. Contact:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold-deep underline">{CONTACT_EMAIL}</a>.
            </p>
            <h2 className="font-display pt-4 text-3xl font-semibold">Advertising and independence</h2>
            <p>
              The service is free to use. To pay for it, the website may show advertising from Google AdSense. Ads
              are supplied and labelled by Google, appear on our written pages (not in the chat), and never change the answers the AI gives. Read how we handle information in our{" "}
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
