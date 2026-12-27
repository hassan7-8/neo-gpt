import type { Metadata } from "next";
import type { ReactNode } from "react";
import { GUEST_MESSAGE_LIMIT } from "@/lib/guest-limit";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero3DLoader } from "@/components/Hero3DLoader";
import { TiltCard } from "@/components/TiltCard";
import { Reveal } from "@/components/Reveal";
import { Spotlight } from "@/components/Spotlight";
import { Marquee } from "@/components/Marquee";
import { MainNav } from "@/components/MainNav";
import { AdSenseScript } from "@/components/AdSenseScript";
import { DemoChat } from "@/components/DemoChat";
import { ScrollProgress } from "@/components/ScrollProgress";

const FEATURES = [
  { n: "01", title: "Fast answers", text: "Ask anything and get a clear, concise reply in seconds: writing, ideas, study, plans and code." },
  { n: "02", title: "Nano Image", text: "Tap Nano Image, describe what you imagine, and watch it become a picture." },
  { n: "03", title: "Free to begin", text: "Try the chat as a guest, or open a free account to unlock images and your own profile." },
];

const STEPS = [
  ["I", "Choose how to begin", "Sign up with email, Google or X, or simply try it as a guest."],
  ["II", "Say what you need", "Write your question or idea in plain words, the way you would to a friend."],
  ["III", "Receive your answer", "Read the reply, ask a follow-up, or tap Nano Image to turn an idea into art."],
];

const L = "text-gold-deep font-semibold underline underline-offset-4";
const FAQ: [string, ReactNode][] = [
  ["Is it really free?", <>Yes. Guests get {GUEST_MESSAGE_LIMIT} free chat messages per hour. A free account has no fixed message count set by us and adds Nano Image, photo editing and saved chats. See the full list on the <Link href="/about#free-use" className={L}>free use and limits</Link> section.</>],
  ["Do I need to log in?", <>No. You can try the chat right away as a guest. Logging in unlocks images and photo editing and removes the guest message limit.</>],
  ["Who owns Cheap Mind AI?", <>Cheap Mind AI is a website owned and built by MUHAMMAD.HASSAN of the Cheap Mind organization. See <Link href="/about#author" className={L}>About the author</Link> or <Link href="/contact" className={L}>contact us</Link>.</>],
  ["Is my account safe?", <>Login is handled by Supabase, so we never see or store your password, and you can sign in with Google or X instead. We keep your email and the profile details and saved chats you add, and we do not sell them. Read the <Link href="/privacy#information-we-collect" className={L}>Privacy Policy</Link>, or use the <Link href="/contact#data-requests" className={L}>contact page</Link> for account or data questions, including deletion.</>],
  ["Are the guides checked?", <>Each guide lists its sources and the date they were last checked, and says it was drafted with AI assistance. Read the <Link href="/about#editorial" className={L}>editorial process</Link>.</>],
];

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};


const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Cheap Mind AI",
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description: "A free AI assistant for chat, image generation and photo editing, with English and Urdu support.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  publisher: { "@type": "Organization", name: "Cheap Mind organization" },
};


// Static page: served straight from the CDN. (Signed-in visitors are sent to /chat by the middleware.)
export default function Home() {
  return (
    <div className="bg-cream text-ink min-h-screen">
      <AdSenseScript />
      <ScrollProgress />
      {/* Dark, luxurious hero */}
      <div className="bg-ink text-cream relative overflow-hidden">
        <Spotlight />
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="anim-orb bg-mint/20 absolute -left-24 -top-24 size-96 rounded-full blur-3xl" />
          <div className="anim-drift absolute -right-20 bottom-0 size-80 rounded-full bg-[oklch(0.7_0.12_75/0.18)] blur-3xl" />
        </div>
        <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
          <header className="flex items-center justify-between py-6">
            <Logo dark />
            <nav className="flex items-center gap-2 text-sm font-semibold">
              <Link href="/about" className="text-cream/70 hover:text-cream hidden px-3 py-2 sm:inline">About</Link>
              <Link href="/auth?mode=login" className="press ring-cream/25 text-cream rounded-xl px-4 py-2 ring-1 hover:bg-white/5">
                Log in
              </Link>
              <Link href="/auth" className="press lift bg-mint text-ink rounded-xl px-4 py-2">
                Sign up
              </Link>
            </nav>
          </header>
          <MainNav dark />

          <section className="pb-16 text-center sm:pb-24">
            <div className="relative mx-auto mb-2 h-64 w-full max-w-md sm:h-80">
              <div aria-hidden className="hero-glow absolute inset-6 rounded-full" />
              <Hero3DLoader interactive />
            </div>
            <p className="anim-slideup text-mint mb-6 text-xs font-semibold uppercase tracking-[0.3em]">
              By Cheap Mind organization
            </p>
            <h1 className="anim-slideup font-display mx-auto max-w-3xl text-balance text-5xl font-semibold leading-[1.05] sm:text-7xl" style={{ animationDelay: "80ms" }}>
              Intelligence, <span className="gold-text italic">refined.</span>
            </h1>
            <p className="anim-slideup text-cream/70 mx-auto mt-6 max-w-[46ch] text-pretty text-lg leading-8" style={{ animationDelay: "160ms" }}>
              Cheap Mind AI is a free AI assistant. Ask questions in English or Urdu, create pictures with Nano Image, edit photos, and read our practical study and writing guides.
            </p>
            <div className="anim-slideup mt-10 flex flex-wrap items-center justify-center gap-3" style={{ animationDelay: "240ms" }}>
              <Link href="/auth" className="press lift bg-mint text-ink rounded-2xl px-7 py-3.5 text-base font-semibold">
                Create free account
              </Link>
              <Link href="/chat" className="press ring-cream/25 text-cream rounded-2xl px-7 py-3.5 text-base font-semibold ring-1 hover:bg-white/5">
                Try as guest →
              </Link>
            </div>
          </section>
          <div className="pb-16">
            <TiltCard className="mx-auto max-w-xl rounded-3xl">
              <DemoChat />
            </TiltCard>
          </div>
        </div>
        <Marquee />
        <div className="gold-hairline" />
      </div>

      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <main>
          <section aria-labelledby="what" className="pt-16">
            <h2 id="what" className="font-display text-center text-3xl font-semibold">What is Cheap Mind AI?</h2>
            <div className="text-ink/75 mx-auto mt-5 max-w-3xl space-y-4 text-center text-base leading-7">
              <p>
                Cheap Mind AI is a website with two parts: a free AI chat assistant that also makes and edits pictures,
                and a growing library of <Link href="/guides" className="text-gold-deep font-semibold underline underline-offset-4">free guides</Link> on
                studying, writing CVs and emails, learning English, typing Urdu and using AI safely.
              </p>
              <p>
                It is built for students, job seekers and anyone who wants quick help with writing, ideas and learning,
                in English or Urdu. Its replies are written by AI and can be wrong, so check anything
                important. You can read <Link href="/about" className="text-gold-deep font-semibold underline underline-offset-4">who runs the site</Link> or{" "}
                <Link href="/contact" className="text-gold-deep font-semibold underline underline-offset-4">contact us</Link> at any time.
              </p>
            </div>
          </section>
          <Reveal><section aria-labelledby="features" className="py-16">
            <p className="text-gold-deep mb-3 text-center text-xs font-semibold uppercase tracking-[0.25em]">Features</p>
            <h2 id="features" className="font-display text-center text-4xl font-semibold">What you can do</h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-3">
              {FEATURES.map((f, i) => (
                <TiltCard key={f.title} className="anim-slideup bg-paper ring-gold-deep/20 shadow-pop-sm rounded-3xl p-7 ring-1" style={{ animationDelay: `${80 * i}ms` }}>
                  <span className="font-display text-gold-deep text-sm font-semibold tracking-widest">{f.n}</span>
                  <h3 className="font-display mt-3 text-2xl font-semibold">{f.title}</h3>
                  <p className="text-ink/70 mt-2 text-sm leading-6">{f.text}</p>
                </TiltCard>
              ))}
            </div>
          </section></Reveal>

          <Reveal delay={80}><section aria-labelledby="how" className="py-10">
            <p className="text-gold-deep mb-3 text-center text-xs font-semibold uppercase tracking-[0.25em]">Process</p>
            <h2 id="how" className="font-display text-center text-4xl font-semibold">How it works</h2>
            <ol className="mt-10 grid gap-5 sm:grid-cols-3">
              {STEPS.map(([n, title, text]) => (
                <li key={n} className="tilt-card ring-gold-deep/20 rounded-3xl p-7 ring-1">
                  <span className="font-display gold-text text-4xl font-semibold italic">{n}</span>
                  <h3 className="font-display mt-3 text-xl font-semibold">{title}</h3>
                  <p className="text-ink/70 mt-2 text-sm leading-6">{text}</p>
                </li>
              ))}
            </ol>
          </section></Reveal>

          <Reveal delay={80}><section aria-labelledby="faq" className="mx-auto max-w-2xl py-14">
            <h2 id="faq" className="font-display text-center text-4xl font-semibold">Questions</h2>
            <div className="mt-8 space-y-3">
              {FAQ.map(([q, a]) => (
                <details key={q} className="bg-paper ring-gold-deep/20 rounded-2xl px-5 py-4 ring-1">
                  <summary className="cursor-pointer text-sm font-semibold">{q}</summary>
                  <div className="text-ink/70 mt-2 text-sm leading-6">{a}</div>
                </details>
              ))}
            </div>
          </section></Reveal>
        </main>

        <SiteFooter />
      </div>
    </div>
  );
}
