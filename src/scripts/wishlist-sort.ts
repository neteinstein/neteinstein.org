/**
 * The sort toggle on each /wishlist section (`GiftList.astro`). The gifts are
 * rendered A–Z; "Price" moves the cards themselves into price order (cheapest
 * first), so reading and tab order follow what is on screen, and "A–Z" puts
 * them back. The toggle ships `hidden` and is revealed here, so with JS off
 * every list simply stays alphabetical.
 */
import { byPrice, type GiftOrder } from '../lib/wishlist';

for (const toggle of document.querySelectorAll<HTMLElement>('[data-gift-sort]')) {
  const list = document.getElementById(toggle.dataset.giftSort ?? '');
  if (!list) continue;
  const status = toggle.querySelector<HTMLElement>('[data-gift-sort-status]');
  const buttons = [...toggle.querySelectorAll<HTMLButtonElement>('button[data-order]')];
  // As rendered, A–Z: the order "A–Z" restores.
  const cards = [...list.children].map((element) => ({
    element,
    price: Number((element as HTMLElement).dataset.price),
  }));

  const show = (order: GiftOrder) => {
    const sorted = order === 'price' ? byPrice(cards) : cards;
    list.append(...sorted.map((card) => card.element));
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.order === order));
    }
    if (status) {
      status.textContent =
        (order === 'price' ? toggle.dataset.byPrice : toggle.dataset.byName) ?? '';
    }
  };

  toggle.hidden = false;
  toggle.addEventListener('click', (event) => {
    const button = (event.target as Element | null)?.closest<HTMLButtonElement>(
      'button[data-order]',
    );
    if (button) show(button.dataset.order as GiftOrder);
  });
}
