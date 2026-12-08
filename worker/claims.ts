/**
 * The claims behind "I'll give this" on /wishlist, kept by one Durable Object
 * (`WishlistClaims` in `worker/index.ts`). Everything here is plain logic over
 * a small key-value `ClaimStorage`, so `tests/unit/wishlist-claims.test.ts`
 * runs it against a `Map`.
 *
 * Whoever claims a gift sends a random token their browser keeps; only its
 * SHA-256 is stored. Anyone can see that a gift is claimed, but only a request
 * carrying the same token can release it.
 *
 *   GET    /api/wishlist/claims                → 200 { claims: [{ gift, mine }] }
 *   PUT    /api/wishlist/claims/<person>/<gift> → 201 claimed, 200 already yours, 409 someone else's
 *   DELETE /api/wishlist/claims/<person>/<gift> → 204 released (or was free), 403 someone else's
 */
import {
  CLAIMS_API,
  TOKEN_HEADER,
  isGiftKey,
  isToken,
  type ClaimsResponse,
} from '../src/lib/wishlist-claims';

/** The slice of Durable Object storage the claims use. */
export interface ClaimStorage {
  get<T>(key: string): Promise<T | undefined>;
  put<T>(key: string, value: T): Promise<void>;
  delete(key: string): Promise<boolean>;
  list<T>(options: { prefix: string; limit?: number }): Promise<Map<string, T>>;
}

interface Claim {
  /** SHA-256 of the claimer's token, hex. */
  owner: string;
  /** When it was claimed, ISO 8601. */
  at: string;
}

const PREFIX = 'claim:';
/** More claims than the page could ever have: a guard against junk keys. */
export const MAX_CLAIMS = 500;

async function sha256(text: string): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}

function empty(status: number): Response {
  return new Response(null, { status });
}

/** Answers one API request. `request` has already passed `checkRequest()`. */
export async function handleClaims(request: Request, storage: ClaimStorage): Promise<Response> {
  const { pathname } = new URL(request.url);
  const token = request.headers.get(TOKEN_HEADER);
  const owner = isToken(token) ? await sha256(token) : undefined;

  if (pathname === CLAIMS_API) {
    if (request.method !== 'GET') return empty(405);
    const stored = await storage.list<Claim>({ prefix: PREFIX, limit: MAX_CLAIMS });
    const body: ClaimsResponse = {
      claims: [...stored].map(([key, claim]) => ({
        gift: key.slice(PREFIX.length),
        mine: claim.owner === owner,
      })),
    };
    return json(body);
  }

  const gift = pathname.startsWith(`${CLAIMS_API}/`)
    ? decodeURIComponent(pathname.slice(CLAIMS_API.length + 1))
    : '';
  if (!isGiftKey(gift)) return empty(404);
  if (request.method !== 'PUT' && request.method !== 'DELETE') return empty(405);
  if (!owner) return empty(401);

  const key = PREFIX + gift;
  const claim = await storage.get<Claim>(key);

  if (request.method === 'PUT') {
    if (claim) return empty(claim.owner === owner ? 200 : 409);
    const count = (await storage.list({ prefix: PREFIX, limit: MAX_CLAIMS })).size;
    if (count >= MAX_CLAIMS) return empty(507);
    await storage.put<Claim>(key, { owner, at: new Date().toISOString() });
    return empty(201);
  }

  if (!claim) return empty(204);
  if (claim.owner !== owner) return empty(403);
  await storage.delete(key);
  return empty(204);
}

/**
 * Turns away what never came from the page: other sites (a browser always
 * sends `Origin` on a cross-site `PUT`/`DELETE`) and oversized bodies.
 * Returns the refusal, or `undefined` to go ahead.
 */
export function checkRequest(request: Request): Response | undefined {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return empty(403);
  if (Number(request.headers.get('Content-Length') ?? 0) > 1024) return empty(413);
  return undefined;
}

/** Headers every API answer gets: never cached, never indexed. */
export function withApiHeaders(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set('Cache-Control', 'no-store');
  headers.set('X-Robots-Tag', 'noindex');
  headers.set('X-Content-Type-Options', 'nosniff');
  return new Response(response.body, { status: response.status, headers });
}
