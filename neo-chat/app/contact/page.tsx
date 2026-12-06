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
    <LegalShell title="Contact us">
      <p>We read every message. Write to us about help with your account, feedback, a problem on the website, business questions, or a request about your data.</p>
      <p className="bg-paper ring-gold-deep/20 rounded-2xl p-6 ring-1">
        <span className="text-ink/60 block text-xs font-semibold uppercase tracking-widest">Email</span>
        <a className="text-gold-deep font-display mt-1 block text-2xl font-semibold underline underline-offset-4" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        <span className="text-ink/60 mt-3 block text-sm">We usually reply within a few days.</span>
      </p>
      <p><b>Owner:</b> MUHAMMAD.HASSAN<br /><b>Organization:</b> Cheap Mind</p>
      <p className="text-ink/70 text-sm">To report a copy of our work or something that breaks the rules, include the web address and what you found.</p>
    </LegalShell>
  );
}
