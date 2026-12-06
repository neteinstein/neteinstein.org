import { describe, expect, it } from 'vitest';
import { NAV, SOCIALS, UNLISTED_PAGES, WISHLIST, navPages } from '../../src/config/site';
import { people } from '../../src/data/wishlist';
import { localizePath } from '../../src/i18n';
import { byName, byPrice, formatPrice } from '../../src/lib/wishlist';

const gift = (title: string, price = 10) => ({ title, price });
const titles = (gifts: { title: string }[]) => gifts.map((entry) => entry.title);

describe('byName', () => {
  it('sorts A–Z ignoring case and accents', () => {
    const gifts = [gift('uno'), gift('Ábaco'), gift('Monopoly'), gift('bola')];
    expect(titles(byName(gifts, 'pt-PT'))).toEqual(['Ábaco', 'bola', 'Monopoly', 'uno']);
  });

  it('compares numbers as numbers', () => {
    const gifts = [gift('Pack of 12'), gift('Pack of 2')];
    expect(titles(byName(gifts, 'en'))).toEqual(['Pack of 2', 'Pack of 12']);
  });

  it('does not change the list it was given', () => {
    const gifts = [gift('b'), gift('a')];
    byName(gifts, 'en');
    expect(titles(gifts)).toEqual(['b', 'a']);
  });
});

describe('byPrice', () => {
  it('puts the cheapest first', () => {
    const gifts = [gift('a', 30), gift('b', 12), gift('c', 70)];
    expect(titles(byPrice(gifts))).toEqual(['b', 'a', 'c']);
  });

  it('keeps the given order between equal prices', () => {
    const gifts = [gift('a', 15), gift('b', 14), gift('c', 15), gift('d', 14)];
    expect(titles(byPrice(gifts))).toEqual(['b', 'd', 'a', 'c']);
  });

  it('does not change the list it was given', () => {
    const gifts = [gift('a', 2), gift('b', 1)];
    byPrice(gifts);
    expect(titles(gifts)).toEqual(['a', 'b']);
  });
});

describe('formatPrice', () => {
  it('shows whole euros, the locale’s way round', () => {
    expect(formatPrice(27, 'en')).toBe('≈ €27');
    expect(formatPrice(27, 'pt-PT').replace(/\s/g, ' ')).toBe('≈ 27 €');
  });
});

describe('the wishlist data', () => {
  it('gives every person a unique anchor and at least one gift', () => {
    const ids = people.map((person) => person.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const person of people) expect(person.gifts.length).toBeGreaterThan(0);
  });

  it('gives every gift a positive price, a link and a picture', () => {
    for (const { gifts } of people) {
      for (const entry of gifts) {
        expect(entry.price, entry.title).toBeGreaterThan(0);
        expect(entry.links[0].href, entry.title).toMatch(/^https:\/\//);
        expect(Boolean(entry.image) !== Boolean(entry.emoji), entry.title).toBe(true);
      }
    }
  });
});

describe('the wishlist page', () => {
  // Header, MobileNav and Footer read NAV and the footer leaves; the sitemap,
  // breadcrumb labels and 404 suggestions read navPages().
  const linked = [
    ...NAV.flatMap((item) => [item.href, ...(item.children ?? []).map((child) => child.href)]),
    ...navPages().map((page) => page.href),
    ...SOCIALS.map((social) => social.href),
  ];

  it('is only reachable by its link', () => {
    expect(UNLISTED_PAGES).toContainEqual(WISHLIST);
    expect(linked).not.toContain(WISHLIST.href);
  });

  it('still has a Portuguese mirror', () => {
    expect(localizePath(WISHLIST.href, 'pt')).toBe('/pt/wishlist');
  });
});
