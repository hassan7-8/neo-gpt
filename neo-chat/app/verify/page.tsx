import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { VerifyForm } from "./VerifyForm";

export const metadata: Metadata = {
  title: "Verify AI content",
  description: "Check whether a picture or a piece of text was made by Cheap Mind AI.",
  alternates: { canonical: "/verify" },
};

export default function VerifyPage() {
  return (
    <LegalShell title="Verify AI content">
      <p>
        Pictures and chat text made by Cheap Mind AI carry a small hidden mark that people cannot see. Paste text or
        choose a picture below to check for it. The mark is the same for every user and holds no personal information.
      </p>
      <VerifyForm />
      <p className="text-ink/60 text-sm">
        No hidden mark can be guaranteed to survive everything. Heavy cropping, resizing, screenshots of a different
        size, redrawing with another tool, or text-cleaning tools can remove it, so &quot;not found&quot; does not prove
        something was made elsewhere.
      </p>
    </LegalShell>
  );
}
