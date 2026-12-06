"use client";

/** Shares the site with friends: the phone's share sheet when there is one, WhatsApp otherwise. */
export function ShareButton({ className = "", label = "Share with friends" }: { className?: string; label?: string }) {
  const share = async () => {
    const url = window.location.origin;
    const text = "Try Cheap Mind AI: free AI chat, images and photo edits, in English and اردو.";
    try {
      if (navigator.share) {
        await navigator.share({ title: "Cheap Mind AI", text, url });
        return;
      }
    } catch {
      return; // the person closed the share sheet
    }
    window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener,noreferrer");
  };
  return (
    <button type="button" onClick={share} className={`press ${className}`}>
      {label}
    </button>
  );
}
