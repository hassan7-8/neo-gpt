import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { CONTACT_EMAIL } from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Cheap Mind AI collects, uses and protects information, including cookies and advertising.",
  alternates: { canonical: "/privacy" },
};

const H = ({ children, id }: { children: React.ReactNode; id?: string }) => <h2 id={id} className="font-display mt-10 scroll-mt-6 text-2xl font-semibold">{children}</h2>;

export default function PrivacyPage() {
  return (
    <LegalShell title="Privacy Policy" updated="28 December 2026" ads>
      <p>
        This policy explains what information Cheap Mind AI (&quot;we&quot;, &quot;us&quot;) handles when you use
        https://dark-synapse.vercel.app and how we protect it. Cheap Mind AI is owned by MUHAMMAD.HASSAN of the Cheap
        Mind organization. If you do not agree with this policy, please do not use the website.
      </p>

      <H id="information-we-collect">Information we collect</H>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Account details.</b> If you sign up, we receive your email address and, if you use Google or X to log in, your name and profile picture from that service. Passwords are handled by our login provider, Supabase, and are never visible to us.</li>
        <li><b>Profile and settings.</b> Things you choose to add, such as a display name, photo, AI preferences, theme and sound settings.</li>
        <li><b>Your messages.</b> What you type into the chat is sent to our AI providers to create a reply: Pollinations first and, only if it is busy or unavailable, Google Gemini or Cloudflare Workers AI as backups. If you are logged in, chats you save are stored in your account so you can open them again. Saved chats are kept until you delete them or close your account, and are used only to show them back to you. We cannot control how these providers handle text after they receive it, so please read their privacy policies and do not send anything you need to keep private.</li>
        <li><b>Guests.</b> If you use the chat without an account, your IP address is held briefly in our server&apos;s memory to count free messages. It is not saved to a database, and guest chats are not saved to an account. The count is approximate: it lives in the memory of the server that handled your request, so it can reset when that server restarts and may differ between servers.</li>
        <li><b>Photos you upload.</b> To edit a photo, it is uploaded to a temporary folder in our storage and sent to an image provider (Pollinations or, as a backup, Google Gemini). Your browser deletes the uploaded copy as soon as the edited picture has loaded. If you close the page or lose your connection first, the copy can stay until we remove it, so email us if you want it deleted. The edited picture is not kept by us. Profile pictures stay until you remove them.</li>
        <li><b>Approximate location.</b> To show local weather, your approximate city is worked out from your internet connection by our hosting provider. We do not ask for GPS, and we do not store it.</li>
        <li><b>Hidden marks.</b> Pictures and chat text made here may carry an invisible mark showing they came from Cheap Mind AI. It is the same for everyone and contains no information about you.</li>
        <li><b>Technical data.</b> Our hosting provider (Vercel) may log basic technical data such as IP address, browser type and pages visited, for security and to keep the site running. Those logs are kept by Vercel for a limited period set by its own settings and plan.</li>
        <li><b>Messages to us.</b> If you email us, we keep your message and address so that we can reply.</li>
      </ul>

      <H id="how-we-use-information">How we use information</H>
      <ul className="list-disc space-y-2 pl-6">
        <li>To provide the chat, image and photo-editing features and to remember your settings and saved chats.</li>
        <li>To keep the website secure, prevent abuse and fix problems.</li>
        <li>To find and fix problems and improve the site, using the technical logs described above. We do not currently run our own analytics or tracking tools.</li>
        <li>To show advertising that helps keep the service free.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <H>Cookies and similar storage</H>
      <p>
        We use cookies and your browser&apos;s local storage to keep you logged in and to remember settings such as
        theme, typing sound and weather effect. You can clear these in your browser at any time, but some features may
        stop working while logged out.
      </p>

      <H>Advertising and Google AdSense</H>
      <p>
        We may show ads provided by Google AdSense. Third-party vendors, including Google, use cookies to serve ads
        based on a user&apos;s prior visits to this website or other websites. Google&apos;s use of advertising cookies
        enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the
        internet. You may opt out of personalised advertising by visiting{" "}
        <a className="text-gold-deep underline" href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>.
        You can also opt out of some third-party vendors&apos; use of cookies for personalised advertising at{" "}
        <a className="text-gold-deep underline" href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">aboutads.info/choices</a>. You can learn how Google uses information from sites that use its services at{" "}
        <a className="text-gold-deep underline" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">policies.google.com/technologies/partner-sites</a>.
        For visitors in the European Economic Area, the United Kingdom and Switzerland, personalised ads may be shown only after consent is given through a Google-certified consent message. Without consent, only non-personalised ads may be shown, or none.
      </p>

      <H>Technologies that collect information</H>
      <p>
        Like most websites, we and our partners may use cookies, web beacons (small invisible images), local storage,
        IP addresses and similar identifiers. They are used to keep you logged in, remember settings, keep it secure, and, where ads are shown, to deliver and measure advertising. Advertising
        partners such as Google may place and read their own cookies in your browser. We do not control those cookies,
        and their use is covered by the partner&apos;s own privacy policy. You can block or delete cookies in your
        browser settings.
      </p>

      <H id="other-services-we-use">Other services we use</H>
      <ul className="list-disc space-y-2 pl-6">
        <li><b>Supabase</b> for login, profile data, saved chats and file storage.</li>
        <li><b>Vercel</b> for hosting.</li>
        <li><b>Pollinations</b> to generate AI text and pictures from your messages.</li>
        <li><b>Google Gemini</b> and <b>Cloudflare Workers AI</b> as backup AI providers for chat and pictures (Gemini also for photo edits), used only when Pollinations cannot answer.</li>
        <li><b>Open-Meteo</b> for weather data (it receives approximate coordinates, not your identity).</li>
        <li><b>Google</b> for login (if you choose it), search listing and advertising.</li>
      </ul>
      <p>Each of these services has its own privacy policy, and we encourage you to read them.</p>

      <H>Do not share sensitive information</H>
      <p>
        Please do not type passwords, bank details, identity numbers or other highly sensitive information into the
        chat. AI replies can be wrong, so do not rely on them for medical, legal or financial decisions.
      </p>

      <H>Children</H>
      <p>
        Cheap Mind AI is a general-audience website and is not directed at children under 13. We do not knowingly
        collect personal information from children under 13. If you are under 18, please use the service with a
        parent or guardian&apos;s permission, and do not share your full name, address, school or phone number in the chat. If you believe a child has given us personal information, contact us and
        we will delete it.
      </p>

      <H id="your-choices-and-rights">Your choices and rights</H>
      <p>
        You can edit your profile, download your profile data as a file, and delete saved chats from the website. To get a copy of your saved chats, to delete your account or to ask what we hold about you, email us. When an account is deleted, its profile and saved chats are deleted with it. Depending on where you live you may have legal rights to
        access, correct or erase your data, and we will respect them.
      </p>

      <H id="data-security-and-retention">Data security and retention</H>
      <p>
        We use trusted providers and secure connections (HTTPS) to protect your information. No method of transfer or
        storage is perfectly secure, so we cannot guarantee absolute security. We keep account data while your account
        is active and delete it when you ask us to, unless the law requires us to keep it.
      </p>

      <H>Changes to this policy</H>
      <p>We may update this policy from time to time. The date at the top shows when it was last changed.</p>

      <H id="contact">Contact</H>
      <p>
        Questions about this policy, your account or your data (access, correction or deletion)? Email{" "}
        <a className="text-gold-deep underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>, or use our{" "}
        <a className="text-gold-deep underline" href="/contact#data-requests">contact page</a>. We usually reply within a few days.
      </p>
    </LegalShell>
  );
}
