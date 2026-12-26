import { expect, test } from '@playwright/test';

/**
 * Smoke tests for the pieces that only break in a real browser: island
 * hydration, the inline theme/language scripts, and the search-and-filter
 * guides. Content is asserted structurally, never by copy, so wording changes
 * don't break them.
 */

test('the home page renders with the site title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Pedro Vicente/);
  await expect(page.locator('main')).toBeVisible();
});

test('the theme toggle switches to dark and the choice survives a reload', async ({ page }) => {
  await page.goto('/');
  const toggle = page.getByRole('button', { name: 'Switch to dark theme' });

  // `client:load` — React arrives just after the load event that `goto` waits
  // for, and a click before the island hydrates is lost. Wait for it.
  await expect(page.locator('astro-island', { has: toggle })).not.toHaveAttribute('ssr');

  await toggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('the header language switch opens the Portuguese page and is remembered', async ({ page }) => {
  await page.goto('/');
  await page.locator('a[data-set-locale="pt"]').first().click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'pt-PT');
  expect(await page.evaluate(() => localStorage.getItem('lang'))).toBe('pt');
});

test.describe('a browser that prefers Portuguese', () => {
  test.use({ locale: 'pt-PT' });

  test('is redirected to /pt on its first visit', async ({ page }) => {
    await page.goto('/');
    await page.waitForURL(/\/pt([/.]|$)/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'pt-PT');
  });
});

test('the Porto guide search filters the places', async ({ page }) => {
  await page.goto('/porto/visit-porto');

  // `client:visible` — scroll the guide into view and wait for it to hydrate.
  const island = page.locator('astro-island', { has: page.locator('[data-place-guide]') });
  const search = page.locator('[data-place-guide] input[type="search"]');
  await search.scrollIntoViewIfNeeded();
  await expect(island).not.toHaveAttribute('ssr', { timeout: 15_000 });

  const count = page.locator('[data-place-guide] p[aria-live]').first();
  const total = Number((await count.innerText()).split('/')[1]?.trim());
  expect(total).toBeGreaterThan(0);

  await search.fill('zzz-no-such-place');
  await expect(count).toContainText(`0 / ${total}`);

  await search.fill('');
  await expect(count).toContainText(`${total} / ${total}`);
});

test.describe('the feedback talk deck on /teams/feedback', () => {
  test('steps through its slides, opening reveals before moving on', async ({ page }) => {
    await page.goto('/teams/feedback');
    const deck = page.locator('[data-deck]');
    const slides = deck.locator('[data-deck-slide]');
    const counter = deck.locator('[data-deck-current]');
    const next = deck.locator('[data-deck-next]');
    const total = await slides.count();
    expect(total).toBeGreaterThan(1);

    // The controls only show up once the script has wired them.
    await expect(next).toBeVisible();
    await expect(counter).toHaveText('1');

    await deck.locator('[data-deck-track]').focus();
    await page.keyboard.press('End');
    await expect(counter).toHaveText(String(total));
    await page.keyboard.press('Home');
    await expect(counter).toHaveText('1');

    const tab = deck.locator('[data-deck-go]').last();
    await tab.click();
    await expect(counter).toHaveText(String(Number(await tab.getAttribute('data-deck-go')) + 1));
    await expect(tab).toHaveAttribute('aria-current', 'true');

    const revealing = await slides.evaluateAll((all) =>
      all.findIndex((slide) => slide.querySelector('details[data-deck-reveal]')),
    );
    expect(revealing).toBeGreaterThanOrEqual(0);
    await deck
      .locator('[data-deck-track]')
      .evaluate(
        (track, i) => track.scrollTo({ left: i * track.clientWidth, behavior: 'instant' }),
        revealing,
      );
    await expect(counter).toHaveText(String(revealing + 1));

    const reveals = slides.nth(revealing).locator('details[data-deck-reveal]');
    const pending = await reveals.count();
    for (let i = 0; i < pending; i++) await next.click();
    await expect(reveals.and(page.locator('[open]'))).toHaveCount(pending);
    await expect(counter).toHaveText(String(revealing + 1));

    await next.click();
    await expect(counter).toHaveText(String(revealing + 2));
  });

  test('recomputes the session length for the team size', async ({ page }) => {
    await page.goto('/teams/feedback');
    const timer = page.locator('[data-deck-timer]');
    const total = timer.locator('[data-deck-total]');
    const slider = timer.locator('input[type="range"]');

    await timer.evaluate((node) => node.closest('[data-deck-slide]')?.scrollIntoView());
    const before = await total.innerText();
    await slider.fill((await slider.getAttribute('max')) ?? '');
    await expect(total).not.toHaveText(before);
  });
});

test('a wishlist section sorts its gifts by price and back to A–Z', async ({ page }) => {
  await page.goto('/wishlist');
  const toggle = page.locator('[data-gift-sort]').first();
  await expect(toggle).toBeVisible();
  const list = page.locator(`#${await toggle.getAttribute('data-gift-sort')}`);
  const prices = () =>
    list.locator(':scope > li').evaluateAll((items) => items.map((item) => item.dataset.price));
  const titles = () => list.locator(':scope > li h3').allInnerTexts();

  const alphabetical = await titles();
  expect(alphabetical.length).toBeGreaterThan(1);

  await toggle.locator('button[data-order="price"]').click();
  await expect(toggle.locator('button[data-order="price"]')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  const sorted = (await prices()).map(Number);
  expect(sorted).toEqual([...sorted].sort((a, b) => a - b));

  await toggle.locator('button[data-order="name"]').click();
  expect(await titles()).toEqual(alphabetical);
});

test('a wishlist gift can be claimed and undone, with the API mocked', async ({ page }) => {
  const claims = new Map<string, boolean>([['pedro/the-diary-of-a-ceo', false]]);
  await page.route('**/api/wishlist/claims**', async (route) => {
    const request = route.request();
    const key = new URL(request.url()).pathname.split('/api/wishlist/claims/')[1];
    if (!key) {
      await route.fulfill({
        json: { claims: [...claims].map(([gift, mine]) => ({ gift, mine })) },
      });
    } else if (request.method() === 'PUT') {
      claims.set(key, true);
      await route.fulfill({ status: 201 });
    } else {
      claims.delete(key);
      await route.fulfill({ status: 204 });
    }
  });

  await page.goto('/wishlist');
  const taken = page.locator('[data-gift-claim="pedro/the-diary-of-a-ceo"]');
  await expect(taken.locator('[data-claim-when="taken"]')).toBeVisible();
  await expect(taken.locator('button')).toHaveCount(2);
  await expect(taken.locator('button:visible')).toHaveCount(0);

  const box = page.locator('[data-gift-claim="pedro/long-distance-running-socks-3-pack"]');
  await box.locator('[data-claim-action="claim"]').click();
  await expect(box.locator('[data-claim-when="mine"]')).toBeVisible();
  expect(claims.get('pedro/long-distance-running-socks-3-pack')).toBe(true);

  await box.locator('[data-claim-action="release"]').click();
  await expect(box.locator('[data-claim-action="claim"]')).toBeVisible();
  expect(claims.has('pedro/long-distance-running-socks-3-pack')).toBe(false);
});

test('wishlist cards hide "I\'ll give this" when there is no API', async ({ page }) => {
  await page.goto('/wishlist');
  await expect(page.locator('[data-gift-sort]').first()).toBeVisible();
  await expect(page.locator('[data-gift-claim]:visible')).toHaveCount(0);
});
