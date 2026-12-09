import { describe, expect, it } from 'vitest';
import { CHILD_SAFETY_STANDARDS, PRIVACY, PRIVACY_POLICIES } from '../../src/config/site';

/**
 * The app stores (Google Play, the Chrome Web Store, Firefox Add-ons…) link to
 * these URLs from each listing, and a broken link can get a listing pulled.
 * They must not change without the owner's say-so: see "Privacy policy URLs"
 * in CLAUDE.md.
 *
 * Adding a policy is fine — append its URL here. Removing or renaming one
 * needs the owner's explicit approval first (they must update the store
 * listing), plus a redirect in `astro.config.mjs`; only then edit this list.
 */
const PUBLISHED = [
  '/privacy',
  '/privacy/loopgain-teams',
  '/privacy/loopgain-family-moments',
  '/privacy/loopgain-couple-moments',
  '/privacy/sms-toolbox',
  '/privacy/portuguese-allowed-names',
  '/privacy/tempus-remedium',
  '/privacy/private-dns-changer',
  '/privacy/scam-detector-chrome-plugin',
  '/privacy/perfsentient',
  '/privacy/gamebox-app',
  '/privacy/dashface-watch-face',
  '/privacy/good-company',
  '/privacy/receipt2sheet',
  '/privacy/bachelor-party-box-app',
  '/privacy/wifi-doctor',
  // Child safety standards, linked from the Play Console for apps in the social category.
  '/child-safety/good-company',
];

describe('privacy policy URLs linked from the app stores', () => {
  const live = new Set([
    PRIVACY.href,
    ...PRIVACY_POLICIES.map((policy) => policy.href),
    ...CHILD_SAFETY_STANDARDS.map((standards) => standards.href),
  ]);

  it.each(PUBLISHED)('%s still exists', (url) => {
    expect(
      live.has(url),
      `${url} is linked from a store listing. Ask the owner before moving or removing it.`,
    ).toBe(true);
  });

  it('every policy is pinned here, so a later rename is caught', () => {
    const unpinned = [...live].filter((url) => !PUBLISHED.includes(url));
    expect(unpinned, 'Add new policy URLs to PUBLISHED in this test.').toEqual([]);
  });
});
