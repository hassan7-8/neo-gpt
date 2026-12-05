import Link from "next/link";

export function Logo({ size = "md", dark = false }: { size?: "sm" | "md"; dark?: boolean }) {
  return (
    <Link
      href="/"
      className={`font-display inline-flex items-center gap-2.5 font-semibold tracking-tight ${
        size === "sm" ? "text-base" : "text-xl"
      } ${dark ? "text-cream" : "text-ink"}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/logo-mark.png" alt="" width={34} height={28} className="h-7 w-auto rounded-lg bg-white px-1 py-0.5" />
      <span>
        Cheap Mind{" "}
        <span className={`italic ${dark ? "gold-text" : "text-gold-deep"}`}>AI</span>
      </span>
    </Link>
  );
}
