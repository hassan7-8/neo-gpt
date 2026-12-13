/**
 * Google AdSense code. It is added only to pages that have real written content
 * (home, About, guides, tool pages). It is not on the chat, login or profile screens,
 * because AdSense does not allow ads on pages that are mainly an app screen.
 * React moves this script into the page's <head> by itself.
 */
export function AdSenseScript() {
  return (
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-8621118119905256"
      crossOrigin="anonymous"
    />
  );
}
