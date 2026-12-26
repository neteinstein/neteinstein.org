/**
 * "I'll give this" on /wishlist: the gift keys and the API's shapes, shared by
 * the page (`src/scripts/wishlist-claims.ts`) and the Worker that stores the
 * claims (`worker/claims.ts`).
 *
 * A gift's key is `<person>/<slug of its English title>`, so the English and
 * Portuguese pages agree. Renaming a gift in `src/data/wishlist.ts` gives it a
 * new key, and any claim on the old one is simply forgotten.
 */

/** Where the Worker answers, before `withBase()`. */
export const CLAIMS_API = '/api/wishlist/claims';

/** The header that carries this browser's secret token. */
export const TOKEN_HEADER = 'X-Wishlist-Token';

/** `GET` answer: every claimed gift, and whether this browser claimed it. */
export interface ClaimsResponse {
  claims: { gift: string; mine: boolean }[];
}

/** What a card shows. */
export type ClaimState = 'free' | 'mine' | 'taken';

/** "Premium-Line 10-Way Power Strip" → "premium-line-10-way-power-strip". */
export function slugify(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
    .replace(/-+$/, '');
}

/** The key a gift is claimed under: `pedro/long-distance-running-socks-3-pack`. */
export function giftKey(personId: string, englishTitle: string): string {
  return `${slugify(personId)}/${slugify(englishTitle)}`;
}

const KEY = /^[a-z0-9]+(?:-[a-z0-9]+)*\/[a-z0-9]+(?:-[a-z0-9]+)*$/;

/** Whether `value` is shaped like a gift key (the Worker rejects anything else). */
export function isGiftKey(value: string): boolean {
  return value.length <= 121 && KEY.test(value);
}

/** Tokens are `crypto.randomUUID()`s; anything 20–100 URL-safe characters is accepted. */
export function isToken(value: string | null | undefined): value is string {
  return !!value && /^[A-Za-z0-9_-]{20,100}$/.test(value);
}

/** A card's state from the `GET` answer. */
export function claimState(key: string, response: ClaimsResponse): ClaimState {
  const claim = response.claims.find((entry) => entry.gift === key);
  if (!claim) return 'free';
  return claim.mine ? 'mine' : 'taken';
}
