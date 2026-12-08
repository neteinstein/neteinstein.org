import { beforeEach, describe, expect, it } from 'vitest';
import { people } from '../../src/data/wishlist';
import {
  CLAIMS_API,
  TOKEN_HEADER,
  claimState,
  giftKey,
  isGiftKey,
  slugify,
  type ClaimsResponse,
} from '../../src/lib/wishlist-claims';
import { MAX_CLAIMS, checkRequest, handleClaims, type ClaimStorage } from '../../worker/claims';

describe('giftKey', () => {
  it('slugs the person and the English title', () => {
    expect(giftKey('pedro', 'Premium-Line 10-Way Power Strip')).toBe(
      'pedro/premium-line-10-way-power-strip',
    );
    expect(giftKey('simao', 'Água de Colónia (200 ml)')).toBe('simao/agua-de-colonia-200-ml');
  });

  it('gives every gift on the page a distinct, valid key', () => {
    const keys = people.flatMap((person) =>
      person.gifts.map((gift) => giftKey(person.id, gift.title)),
    );
    expect(new Set(keys).size).toBe(keys.length);
    for (const key of keys) expect(isGiftKey(key), key).toBe(true);
  });

  it('rejects anything that is not a key', () => {
    for (const bad of ['', 'pedro', 'pedro/', '/x', 'a/b/c', 'Pedro/x', 'a/-b', 'a/b c']) {
      expect(isGiftKey(bad), bad).toBe(false);
    }
    expect(isGiftKey(`a/${slugify('x'.repeat(200))}`)).toBe(true);
  });
});

describe('claimState', () => {
  const response: ClaimsResponse = {
    claims: [
      { gift: 'pedro/a', mine: true },
      { gift: 'pedro/b', mine: false },
    ],
  };
  it('tells free, mine and taken apart', () => {
    expect(claimState('pedro/a', response)).toBe('mine');
    expect(claimState('pedro/b', response)).toBe('taken');
    expect(claimState('pedro/c', response)).toBe('free');
  });
});

/** Durable Object storage, in memory. */
function memoryStorage(): ClaimStorage {
  const map = new Map<string, unknown>();
  return {
    async get<T>(key: string) {
      return map.get(key) as T | undefined;
    },
    async put(key, value) {
      map.set(key, value);
    },
    async delete(key) {
      return map.delete(key);
    },
    async list<T>({ prefix, limit }: { prefix: string; limit?: number }) {
      const entries = [...map].filter(([key]) => key.startsWith(prefix)).slice(0, limit);
      return new Map(entries) as Map<string, T>;
    },
  };
}

const ALICE = 'alice-token-0000000000000000';
const BOB = 'bob-token-00000000000000000000';
const site = 'https://www.pedrovicente.pt';

const call = (storage: ClaimStorage, method: string, path = '', token?: string) =>
  handleClaims(
    new Request(`${site}${CLAIMS_API}${path}`, {
      method,
      headers: token ? { [TOKEN_HEADER]: token } : {},
    }),
    storage,
  );

const list = async (storage: ClaimStorage, token?: string) =>
  ((await (await call(storage, 'GET', '', token)).json()) as ClaimsResponse).claims;

describe('handleClaims', () => {
  let storage: ClaimStorage;
  beforeEach(() => {
    storage = memoryStorage();
  });

  it('lets one browser claim a gift and everyone see it', async () => {
    expect((await call(storage, 'PUT', '/pedro/socks', ALICE)).status).toBe(201);
    expect(await list(storage, ALICE)).toEqual([{ gift: 'pedro/socks', mine: true }]);
    expect(await list(storage, BOB)).toEqual([{ gift: 'pedro/socks', mine: false }]);
    expect(await list(storage)).toEqual([{ gift: 'pedro/socks', mine: false }]);
  });

  it('never stores the token itself', async () => {
    await call(storage, 'PUT', '/pedro/socks', ALICE);
    const stored = await storage.list({ prefix: '' });
    expect(JSON.stringify([...stored])).not.toContain(ALICE);
  });

  it('refuses a second claim and lets only the claimer undo it', async () => {
    await call(storage, 'PUT', '/pedro/socks', ALICE);
    expect((await call(storage, 'PUT', '/pedro/socks', ALICE)).status).toBe(200);
    expect((await call(storage, 'PUT', '/pedro/socks', BOB)).status).toBe(409);
    expect((await call(storage, 'DELETE', '/pedro/socks', BOB)).status).toBe(403);
    expect((await call(storage, 'DELETE', '/pedro/socks', ALICE)).status).toBe(204);
    expect(await list(storage)).toEqual([]);
    expect((await call(storage, 'DELETE', '/pedro/socks', ALICE)).status).toBe(204);
  });

  it('needs a token to change anything', async () => {
    expect((await call(storage, 'PUT', '/pedro/socks')).status).toBe(401);
    expect((await call(storage, 'PUT', '/pedro/socks', 'short')).status).toBe(401);
  });

  it('rejects bad keys and methods', async () => {
    expect((await call(storage, 'PUT', '/pedro', ALICE)).status).toBe(404);
    expect((await call(storage, 'PUT', '/pedro/Socks%20x', ALICE)).status).toBe(404);
    expect((await call(storage, 'POST', '/pedro/socks', ALICE)).status).toBe(405);
    expect((await call(storage, 'DELETE', '', ALICE)).status).toBe(405);
  });

  it('stops at MAX_CLAIMS', async () => {
    for (let i = 0; i < MAX_CLAIMS; i++) await storage.put(`claim:x/g${i}`, { owner: 'o', at: '' });
    expect((await call(storage, 'PUT', '/pedro/socks', ALICE)).status).toBe(507);
  });
});

describe('checkRequest', () => {
  const request = (headers: Record<string, string>) =>
    new Request(`${site}${CLAIMS_API}/pedro/socks`, { method: 'PUT', headers });

  it('accepts the site itself, or no Origin', () => {
    expect(checkRequest(request({ Origin: site }))).toBeUndefined();
    expect(checkRequest(request({}))).toBeUndefined();
  });

  it('turns away other sites and big bodies', () => {
    expect(checkRequest(request({ Origin: 'https://evil.example' }))?.status).toBe(403);
    expect(checkRequest(request({ 'Content-Length': '5000' }))?.status).toBe(413);
  });
});
