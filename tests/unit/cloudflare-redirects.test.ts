import { describe, expect, it } from 'vitest';
import { canonicalLines, redirectLines } from '../../src/integrations/cloudflare-redirects';

describe('redirectLines', () => {
  it('writes a 301 for the route, its .html file and its trailing slash', () => {
    expect(redirectLines({ '/tools': '/games' })).toEqual([
      '/tools /games 301',
      '/tools.html /games 301',
      '/tools/ /games 301',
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

describe('canonicalLines', () => {
  it('sends the .html and trailing-slash spellings to the clean URL', () => {
    expect(canonicalLines(['porto/with-kids.html'])).toEqual([
      '/porto/with-kids.html /porto/with-kids 301',
      '/porto/with-kids/ /porto/with-kids 301',
    ]);
  });

  it('sends index files to their directory', () => {
    expect(canonicalLines(['index.html', 'pt/index.html'])).toEqual([
      '/index.html / 301',
      '/index / 301',
      '/pt/index.html /pt/ 301',
      '/pt/index /pt/ 301',
    ]);
  });

  it('leaves /x/ alone when a twin x/index.html serves it', () => {
    expect(canonicalLines(['pt.html', 'pt/index.html'])).toContain('/pt.html /pt 301');
    expect(canonicalLines(['pt.html', 'pt/index.html'])).not.toContain('/pt/ /pt 301');
  });

  it('skips 404.html and pages that are redirect sources', () => {
    expect(canonicalLines(['404.html', 'home.html'], ['/home'])).toEqual([]);
  });

  it('prefixes sources and targets with the base path', () => {
    expect(canonicalLines(['games.html'], [], '/x')).toEqual([
      '/x/games.html /x/games 301',
      '/x/games/ /x/games 301',
    ]);
  });
});
