/**
 * Ordering and price labels for /wishlist. Each person's gifts are rendered
 * A–Z (`byName`); the section's sort toggle (`src/scripts/wishlist-sort.ts`)
 * reorders them cheapest first with `byPrice` and back.
 */

/** How a person's gifts are listed. */
export type GiftOrder = 'name' | 'price';

/**
 * A–Z by title in the page's language (`localeTag`), ignoring case and
 * accents, with numbers compared as numbers. Returns a new array.
 */
export function byName<T extends { title: string }>(gifts: readonly T[], localeTag: string): T[] {
  const collator = new Intl.Collator(localeTag, { sensitivity: 'base', numeric: true });
  return [...gifts].sort((a, b) => collator.compare(a.title, b.title));
}

/**
 * Cheapest first. Gifts at the same price keep the order they came in (A–Z,
 * as rendered). Returns a new array.
 */
export function byPrice<T extends { price: number }>(gifts: readonly T[]): T[] {
  return [...gifts].sort((a, b) => a.price - b.price);
}

/** An expected price in whole euros, the locale's way round: "≈ €27" or "≈ 27 €". */
export function formatPrice(price: number, localeTag: string): string {
  const amount = new Intl.NumberFormat(localeTag, {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0,
  }).format(price);
  return `≈ ${amount}`;
}
