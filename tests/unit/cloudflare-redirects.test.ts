import { describe, expect, it } from 'vitest';
import { redirectLines } from '../../src/integrations/cloudflare-redirects';

describe('redirectLines', () => {
  it('writes a 301 for the route and its .html file', () => {
    expect(redirectLines({ '/tools': '/games' })).toEqual([
      '/tools /games 301',
      '/tools.html /games 301',
    ]);
  });

  it('keeps fragments in the destination', () => {
    expect(redirectLines({ '/tools/loopgain': '/my-apps#loopgain' })[0]).toBe(
      '/tools/loopgain /my-apps#loopgain 301',
    );
  });

  it('prefixes sources with the base path', () => {
    expect(redirectLines({ '/home': '/x/' }, '/x')[0]).toBe('/x/home /x/ 301');
  });
});
