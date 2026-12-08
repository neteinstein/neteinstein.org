/**
 * "I'll give this" on /wishlist (`GiftCard.astro`). Each card's claim box ships
 * `hidden`; once the claims API (`worker/claims.ts`) answers, every box shows
 * whether the gift is free, claimed by this browser, or claimed by someone
 * else. This browser proves it made a claim with a random token kept in
 * localStorage, so only it can undo one. Without JS, or where the API is
 * missing (`astro preview`, a BASE_PATH build), the cards stay as they were.
 */
import {
  TOKEN_HEADER,
  claimState,
  type ClaimState,
  type ClaimsResponse,
} from '../lib/wishlist-claims';

const STORAGE_KEY = 'wishlist-claim-token';

/** This browser's token: kept in localStorage, or for this page view if that is blocked. */
function browserToken(): string {
  const fresh = crypto.randomUUID();
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return stored;
    localStorage.setItem(STORAGE_KEY, fresh);
  } catch {
    // Storage disabled: claims made now can be undone until the page is left.
  }
  return fresh;
}

const api = document.querySelector<HTMLElement>('[data-claims-api]')?.dataset.claimsApi;
const boxes = [...document.querySelectorAll<HTMLElement>('[data-gift-claim]')];

function show(box: HTMLElement, state: ClaimState) {
  box.closest('article')?.setAttribute('data-claim', state);
  for (const part of box.querySelectorAll<HTMLElement>('[data-claim-when]')) {
    part.hidden = part.dataset.claimWhen !== state;
  }
}

async function start(base: string) {
  const token = browserToken();
  const headers = { [TOKEN_HEADER]: token };

  const response = await fetch(base, { headers, cache: 'no-store' });
  if (!response.ok || !response.headers.get('Content-Type')?.includes('application/json')) return;
  const claims = (await response.json()) as ClaimsResponse;

  for (const box of boxes) {
    const key = box.dataset.giftClaim ?? '';
    const status = box.querySelector<HTMLElement>('[data-claim-status]');
    show(box, claimState(key, claims));
    box.hidden = false;

    box.addEventListener('click', async (event) => {
      const button = (event.target as Element | null)?.closest<HTMLButtonElement>(
        'button[data-claim-action]',
      );
      if (!button || button.disabled) return;
      const claiming = button.dataset.claimAction === 'claim';
      button.disabled = true;
      if (status) status.textContent = '';
      try {
        const answer = await fetch(`${base}/${key}`, {
          method: claiming ? 'PUT' : 'DELETE',
          headers,
        });
        if (claiming && (answer.status === 201 || answer.status === 200)) {
          show(box, 'mine');
          if (status) status.textContent = box.dataset.claimDone ?? '';
          box.querySelector<HTMLButtonElement>('[data-claim-action="release"]')?.focus();
        } else if (!claiming && answer.status === 204) {
          show(box, 'free');
          if (status) status.textContent = box.dataset.claimUndone ?? '';
          box.querySelector<HTMLButtonElement>('[data-claim-action="claim"]')?.focus();
        } else if (answer.status === 409 || answer.status === 403) {
          // Someone else got there first, or this browser lost its token.
          show(box, 'taken');
        } else if (status) {
          status.textContent = box.dataset.claimError ?? '';
        }
      } catch {
        if (status) status.textContent = box.dataset.claimError ?? '';
      } finally {
        button.disabled = false;
      }
    });
  }
}

if (api && boxes.length > 0) {
  start(api).catch(() => {
    // No API here: leave the claim boxes hidden.
  });
}
