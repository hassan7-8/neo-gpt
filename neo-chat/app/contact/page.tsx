import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { CONTACT_EMAIL } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the Cheap Mind AI team for help, feedback, business questions or to report a problem.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <LegalShell title="Contact us" ads>
      <p>We read every message. Write to us about help with your account, feedback, a problem on the website, business questions, or a request about your data.</p>
      <p className="bg-paper ring-gold-deep/20 rounded-2xl p-6 ring-1">
        <span className="text-ink/60 block text-xs font-semibold uppercase tracking-widest">Email</span>
        <a className="text-gold-deep font-display mt-1 block text-2xl font-semibold underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <span className="text-ink/60 mt-3 block text-sm">We usually reply within a few days.</span>
      </p>
      <p><b>Owner:</b> MUHAMMAD.HASSAN<br /><b>Organization:</b> Cheap Mind organization<br /><b>Email:</b> {CONTACT_EMAIL}</p>
      <h2 id="data-requests" className="font-display scroll-mt-6 pt-4 text-2xl font-semibold">Account and data concerns</h2>
      <p>
        Write to the email above if you want to know what we hold about you, correct it, or delete your account and saved chats. Put
        &quot;Account&quot; or &quot;Data request&quot; in the subject and write from the email address you signed up with, so we can match it
        to your account. We do not need your password and will never ask for it. We usually reply within a few days. You can also export your data
        and delete saved chats yourself from your profile page. How we handle information is explained in the{" "}
        <a className="text-gold-deep underline underline-offset-4" href="/privacy#information-we-collect">Privacy Policy</a>, and your options are in{" "}
        <a className="text-gold-deep underline underline-offset-4" href="/privacy#your-choices-and-rights">Your choices and rights</a>.
      </p>
      <h2 className="font-display pt-4 text-2xl font-semibold">Corrections to our guides</h2>
      <p>Spotted a mistake in a guide? Send the guide title, the sentence and the source that shows the error, and we will check and correct it. See our <a className="text-gold-deep underline underline-offset-4" href="/about#editorial">editorial process</a>.</p>
      <p className="text-ink/70 text-sm">To report a copy of our work or something that breaks the rules, include the web address and what you found.</p>
    </LegalShell>
  );
}
