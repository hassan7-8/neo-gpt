import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { CONTACT_EMAIL } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The rules for using Cheap Mind AI, including acceptable use, AI limitations and ownership.",
  alternates: { canonical: "/terms" },
};

const H = ({ children }: { children: React.ReactNode }) => <h2 className="font-display mt-10 text-2xl font-semibold">{children}</h2>;

export default function TermsPage() {
  return (
    <LegalShell title="Terms of Use" updated="24 December 2026" ads>
      <p>
        By using Cheap Mind AI you agree to these terms. If you do not agree, please do not use the website.
        Cheap Mind AI is owned by MUHAMMAD.HASSAN of the Cheap Mind organization.
      </p>

      <H>The service</H>
      <p>
        Cheap Mind AI offers an AI chat assistant, picture creation and photo editing. Features may change, be limited
        or be removed at any time, and the service is provided free of charge on an &quot;as is&quot; basis.
      </p>

      <H>AI replies can be wrong</H>
      <p>
        Answers and pictures are produced by artificial intelligence. They may be inaccurate, incomplete or out of
        date. Check anything important yourself. Do not rely on the service for medical, legal, financial or
        safety-critical decisions.
      </p>

      <H>Acceptable use</H>
      <p>You agree not to use the service to:</p>
      <ul className="list-disc space-y-2 pl-6">
        <li>break the law or help others do so;</li>
        <li>create or share sexual content involving minors, or any content that harms or exploits children;</li>
        <li>harass, threaten, deceive or impersonate other people, including by editing their photos without permission;</li>
        <li>create malware, scams, spam or content meant to mislead;</li>
        <li>upload photos of people without the right to use them;</li>
        <li>copy, scrape or attack the website, or try to bypass its limits or security.</li>
      </ul>
      <p>We may limit or end access for anyone who breaks these rules.</p>

      <H>Your content</H>
      <p>
        You keep the rights to what you write and upload. You give us permission to process it only to run the service
        for you, for example by sending it to our AI providers (Pollinations and, as backups, Google Gemini or Cloudflare Workers AI) to create a reply or an edit. You are responsible for
        having the right to use any photo you upload. Pictures made by AI may have limits on commercial use, so
        review the rules that apply before you publish or sell them.
      </p>

      <H>Accounts</H>
      <p>
        You are responsible for keeping your login safe and for what happens in your account. You must give accurate
        information. If you are under 18, you must have a parent or guardian&apos;s permission.
      </p>

      <H>Limits, availability and ending access</H>
      <p>
        Guests can send a limited number of free messages per hour, and accounts may also have limits. The current limits are listed on our <a href="/about#free-use" className="text-gold-deep underline underline-offset-4">About page</a>. The website may
        be slow, change or be unavailable at times, for example during maintenance or when an outside service we rely
        on has problems. We may suspend or close an account that breaks these terms or abuses the service, and you can
        stop using the service or ask us to delete your account at any time.
      </p>

      <H>Invisible marks on AI output</H>
      <p>
        Pictures and chat text made by Cheap Mind AI may carry a small hidden mark that people cannot see. It shows
        that the content came from this website, it is the same for every user, and it holds no personal
        information. You can check for it on our <a href="/verify" className="text-gold-deep underline underline-offset-4">Verify page</a>.
        Please do not try to remove the mark in order to pass AI-made content off as human-made or to hide where it
        came from.
      </p>

      <H>Our property</H>
      <p>
        The Cheap Mind AI name, logo, design and written content belong to the owner and are protected. The website is built with open-source software and third-party services that remain under their own licences and terms, and the AI models and the pictures they produce are subject to their providers&apos; terms. You may not copy or reuse the owner&apos;s material without written permission.
      </p>

      <H>Advertising and links</H>
      <p>
        The website may show advertising and may link to other websites. We do not control other websites and are not
        responsible for their content or practices.
      </p>

      <H>Limit of liability</H>
      <p>
        To the extent the law allows, we are not liable for any loss or damage that comes from using, or being unable
        to use, the service, or from relying on AI replies.
      </p>

      <H>Changes</H>
      <p>We may update these terms. Continuing to use the website after a change means you accept the new terms.</p>

      <H>Contact</H>
      <p>
        Questions? Email{" "}
        <a className="text-gold-deep underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </LegalShell>
  );
}
