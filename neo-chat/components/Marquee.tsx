const ITEMS = ["Instant answers", "Nano Image", "Photo editing", "Virtual try-on", "اردو + English", "Study helper", "Interview coach", "Saved chats", "Share links", "Dark mode"];

/** A slow, endless strip of what the app can do. Pure CSS, no scripts. */
export function Marquee() {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div aria-hidden className="marquee border-gold-deep/20 relative overflow-hidden border-y py-4">
      <div className="marquee-track flex w-max gap-10">
        {row.map((t, i) => (
          <span key={i} className="font-display text-cream/60 flex items-center gap-10 whitespace-nowrap text-lg italic">
            {t}
            <span className="text-mint/70 text-xs not-italic">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}
