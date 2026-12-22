import Link from "next/link";

const LINKS = [
  ["/", "Home"],
  ["/chat", "Chat"],
  ["/guides", "Guides"],
  ["/about", "About"],
  ["/contact", "Contact"],
] as const;

/** A plain, always-visible menu so visitors and search robots can reach every main page. */
export function MainNav({ dark = false }: { dark?: boolean }) {
  return (
    <nav aria-label="Main" className={`flex flex-wrap gap-x-5 gap-y-1 pb-4 text-sm font-medium ${dark ? "text-cream/70" : "text-ink/65"}`}>
      {LINKS.map(([href, label]) => (
        <Link key={href} href={href} className={dark ? "hover:text-cream" : "hover:text-ink"}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
