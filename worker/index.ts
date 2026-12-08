/**
 * The site's Worker. Everything is a static asset from `dist/` (wrangler.jsonc),
 * except `/api/*`, which `run_worker_first` sends here: today only the
 * "I'll give this" claims on /wishlist (`worker/claims.ts`), all kept by a
 * single `WishlistClaims` Durable Object so two people can never claim the
 * same gift at once.
 */
import { CLAIMS_API } from '../src/lib/wishlist-claims';
import { checkRequest, handleClaims, withApiHeaders, type ClaimStorage } from './claims';

interface DurableObjectStub {
  fetch(request: Request): Promise<Response>;
}

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  CLAIMS: {
    idFromName(name: string): unknown;
    get(id: unknown): DurableObjectStub;
  };
}

interface DurableObjectState {
  storage: ClaimStorage;
}

/** The one Durable Object holding every claim. */
export class WishlistClaims {
  constructor(
    private readonly state: DurableObjectState,
    _env: Env,
  ) {}

  fetch(request: Request): Promise<Response> {
    return handleClaims(request, this.state.storage);
  }
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url);
    if (pathname !== CLAIMS_API && !pathname.startsWith(`${CLAIMS_API}/`)) {
      return pathname.startsWith('/api/')
        ? withApiHeaders(new Response(null, { status: 404 }))
        : env.ASSETS.fetch(request);
    }
    const refused = checkRequest(request);
    if (refused) return withApiHeaders(refused);
    const stub = env.CLAIMS.get(env.CLAIMS.idFromName('wishlist'));
    return withApiHeaders(await stub.fetch(request));
  },
};
