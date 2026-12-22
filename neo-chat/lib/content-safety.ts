/**
 * A simple first filter for picture and photo-edit requests. Sexually explicit
 * material, and anything involving children in a sexual way, is not allowed on
 * this site (and Google AdSense does not allow ads next to it either).
 * This is not perfect: it only stops the most obvious requests. The terms of use
 * and the AI provider's own safety filter do the rest.
 */
const BLOCKED =
  /\b(nude|nudes|naked|nsfw|porn|porno|pornographic|xxx|sex|sexual|sexy|erotic|hentai|topless|nipple|nipples|genitals|lingerie|bikini\s+model|strip(?:per|tease)|fetish|undress|undressing|remove\s+(?:her|his|their|the)?\s*cloth(?:es|ing)|loli|lolita|shota|child\s*porn|minor\s+sex|nanga|nangi|bekapra|chudai|sexy\s*video)\b/i;

export function isBlockedPrompt(text: string): boolean {
  return BLOCKED.test(text);
}

export const BLOCKED_MESSAGE =
  "Sorry, I can't create or edit that. Cheap Mind AI does not allow sexual, explicit or harmful pictures. Please try a different idea.";
