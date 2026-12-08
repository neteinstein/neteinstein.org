import type { ImageMetadata } from 'astro';
import type { Drawing } from './home';
import type { LinkRef } from './shared';

/** Shapes for /wishlist. */

/** A product photo, or an emoji standing in when no photo could be fetched. */
type GiftPicture =
  | { image: ImageMetadata; imageAlt: string; emoji?: never }
  | { emoji: string; image?: never; imageAlt?: never };

/** One gift idea: a card with a photo, an expected price and where to buy it. */
export type Gift = GiftPicture & {
  /** The product's own name, as the shop lists it. Names get no translation. */
  title: string;
  /** Maker or author, shown above the title. */
  brand?: string;
  /** What it is, in a few words. */
  description: string;
  /** Expected price in whole euros: what the first listing asked when it was added. */
  price: number;
  /**
   * Where to buy it: the listing it was wished for first (the card's own link),
   * then other shops that sell it, or a search for similar ones.
   */
  links: [LinkRef, ...LinkRef[]];
};

/**
 * A gift as the page renders it: `id` is its claim key (`giftKey()` in
 * `src/lib/wishlist-claims.ts`), worked out from the English title before the
 * page is translated. Data never sets it.
 */
export type ClaimableGift = Gift & { id: string };

/** Someone's list: a section with their face, name and gift ideas. */
export interface WishlistPerson {
  /** The section's anchor (`/wishlist#gui`). */
  id: string;
  name: string;
  /** Round drawing beside the name, in the style of the home page's portraits. */
  face: Drawing;
  /** In any order: the page sorts them A–Z, or by price on request. */
  gifts: Gift[];
}
