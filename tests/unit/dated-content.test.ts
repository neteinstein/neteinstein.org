import { describe, expect, it } from 'vitest';
import { shows } from '../../src/data/podcasts';
import { highlights } from '../../src/data/articles';

// /whats-new places podcast episodes and articles by their `date` (`YYYY-MM`).
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;

describe('podcast episode dates', () => {
  it('gives every episode a month', () => {
    for (const show of shows) {
      for (const episode of show.episodes) {
        expect(episode.date, `${show.name}: ${episode.title}`).toMatch(MONTH);
      }
    }
  });
});

describe('article dates', () => {
  it('are months within the year the article is listed under', () => {
    for (const group of highlights) {
      for (const year of group.years) {
        for (const article of year.articles) {
          if (article.date === undefined) continue;
          expect(article.date, article.label).toMatch(MONTH);
          expect(article.date.slice(0, 4), article.label).toBe(year.year);
        }
      }
    }
  });
});
