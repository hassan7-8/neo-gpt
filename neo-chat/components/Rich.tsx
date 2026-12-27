import Link from "next/link";
import type { ReactNode } from "react";

/** Renders text with [label](url) links. Internal links start with "/", others open in a new tab. */
export function Rich({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)\s]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    const [, label, href] = m;
    const cls = "text-gold-deep font-semibold underline underline-offset-4";
    out.push(
      href.startsWith("/") ? (
        <Link key={i++} href={href} className={cls}>{label}</Link>
      ) : (
        <a key={i++} href={href} target="_blank" rel="noopener noreferrer" className={cls}>{label}</a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}
