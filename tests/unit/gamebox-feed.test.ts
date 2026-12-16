import { describe, expect, it } from 'vitest';
import type { ImageMetadata } from 'astro';
import type { AppGroup, AppListing, GameShowcase } from '../../src/data/types';
import { gameGroups } from '../../src/data/apps';
import { buildFeed, groupMinAge, plainDescription, sectionIn } from '../../src/lib/gamebox-feed';

const icon = { src: '/icon.webp', width: 512, height: 512, format: 'webp' } as ImageMetadata;

const game = (id: string, extra: Partial<AppListing> = {}): AppListing => ({
  id,
  title: id,
  description: [`About ${id}`],
  image: icon,
  imageAlt: '',
  icon,
  links: [{ store: 'web', href: `https://${id}.example.com/` }],
  showIn: { gamebox: 'education' },
  ...extra,
});

const group = (id: string, apps: AppListing[], title = id): AppGroup => ({
  id,
  title,
  category: 'GameApplication',
  apps,
});

const iconUrl = async (app: AppListing) => `https://www.example.com/_astro/${app.id}.webp`;

const ids = async (groups: AppGroup[], showcase: GameShowcase) =>
  (await buildFeed({ en: groups, pt: groups }, 'en', iconUrl, showcase)).sections.map(
    (s) => `${s.id}: ${s.games.map((g) => g.id).join(', ')}`,
  );

describe('sectionIn', () => {
  it('needs the opt-in and a web link', () => {
    expect(sectionIn(game('a'), 'gamebox')).toBe('education');
    expect(sectionIn(game('a'), 'bachelor-party-box')).toBeUndefined();
    expect(sectionIn(game('b', { showIn: undefined }), 'gamebox')).toBeUndefined();
    expect(sectionIn(game('c', { showIn: { gamebox: '' } }), 'gamebox')).toBeUndefined();
    expect(
      sectionIn(
        game('d', { links: [{ store: 'github', href: 'https://github.com/x' }] }),
        'gamebox',
      ),
    ).toBeUndefined();
  });
});

describe('groupMinAge', () => {
  it('reads the age sections and gives 0 to the others', () => {
    expect(groupMinAge('age-3')).toBe(3);
    expect(groupMinAge('age-18')).toBe(18);
    expect(groupMinAge('all-in-one')).toBe(0);
  });
});

describe('plainDescription', () => {
  it('reduces links to their labels and trims', () => {
    expect(plainDescription(['Made at ', { label: 'Mindera', href: 'https://x' }, '. '])).toBe(
      'Made at Mindera.',
    );
  });
});

describe('buildFeed', () => {
  it('writes every language, the play link, the icon and the player counts', async () => {
    const en = [group('age-5', [game('alpha', { players: { min: 2, max: 4 }, maxAge: 6 })])];
    const pt = [
      group('age-5', [
        game('alpha', {
          title: 'Alfa',
          description: ['Sobre alfa'],
          players: { min: 2, max: 4 },
          maxAge: 6,
        }),
      ]),
    ];
    expect(await buildFeed({ en, pt }, 'en', iconUrl, 'gamebox')).toEqual({
      version: 1,
      sections: [
        {
          id: 'education',
          games: [
            {
              id: 'alpha',
              title: { en: 'alpha', pt: 'Alfa' },
              description: { en: 'About alpha', pt: 'Sobre alfa' },
              playUrl: 'https://alpha.example.com/',
              iconUrl: 'https://www.example.com/_astro/alpha.webp',
              minPlayers: 2,
              maxPlayers: 4,
              minAge: 5,
              maxAge: 6,
            },
          ],
        },
      ],
    });
  });

  it('groups by the app’s own sections, whatever the page’s groups', async () => {
    const groups = [
      group('age-3', [game('memory')]),
      group('age-4', [game('spooky', { showIn: { gamebox: 'festive' } })]),
      group('age-5', [game('maths'), game('hidden', { showIn: undefined })]),
    ];
    expect(await ids(groups, 'gamebox')).toEqual(['education: memory, maths', 'festive: spooky']);
  });

  it('writes null for unknown player counts and no upper age', async () => {
    const feed = await buildFeed(
      { en: [group('g', [game('free')])], pt: [group('g', [game('free')])] },
      'en',
      iconUrl,
      'gamebox',
    );
    expect(feed.sections[0]!.games[0]).toMatchObject({
      minPlayers: null,
      maxPlayers: null,
      minAge: 0,
      maxAge: null,
    });
  });

  it('keeps each app to its own opted-in games', async () => {
    const groups = [
      group('g', [
        game('both', { showIn: { gamebox: 'education', 'bachelor-party-box': 'party' } }),
        game('party', { showIn: { 'bachelor-party-box': 'party' } }),
        game('box'),
      ]),
    ];
    expect(await ids(groups, 'gamebox')).toEqual(['education: both, box']);
    expect(await ids(groups, 'bachelor-party-box')).toEqual(['party: both, party']);
  });
});

describe('the real /my-games data', () => {
  it('lists the web games GameBox shows, in its two sections, and not the all-in-one apps', async () => {
    expect(await ids(gameGroups, 'gamebox')).toEqual([
      'education: memory-clash, abecedario, math-clash, desvio-fatal, pensatempo',
      'festive: halloween-minder',
    ]);
  });

  it('gives GameBox only sections it knows, and every game an age section', () => {
    for (const group of gameGroups) {
      for (const app of group.apps) {
        const section = sectionIn(app, 'gamebox');
        if (!section) continue;
        expect(['education', 'festive']).toContain(section);
        expect(groupMinAge(group.id), app.id).toBeGreaterThan(0);
      }
    }
  });

  it('lists only https games', () => {
    for (const app of gameGroups.flatMap((g) => g.apps).filter((a) => sectionIn(a, 'gamebox'))) {
      expect(app.links.find((link) => link.store === 'web')!.href).toMatch(/^https:\/\//);
    }
  });
});
