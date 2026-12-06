/**
 * What's new on the site, newest first: a handful in the home page's
 * "Recently" section, every one of them on /whats-new, alongside the talk log.
 */
import { monthIndex } from './feed';

/** The most items the home page's section shows; /whats-new shows them all. */
export const MAX_RECENT = 4;

/** The newest `max` items by `date` (`YYYY-MM`); items from the same month keep their order. */
export function latest<T extends { date: string }>(items: readonly T[], max = MAX_RECENT): T[] {
  return [...items].sort((a, b) => b.date.localeCompare(a.date)).slice(0, max);
}

/**
 * `2026-11` as "Nov 2026", in the language tagged `tag` ("pt-PT" → "nov. 2026").
 * The month is formatted on its own: with a year, some locales (pt-PT) switch
 * to digits ("11/2026").
 */
export function formatMonth(date: string, tag: string): string {
  const [year = 0, month = 1] = date.split('-').map(Number);
  const name = new Intl.DateTimeFormat(tag, { month: 'short', timeZone: 'UTC' }).format(
    new Date(Date.UTC(year, month - 1)),
  );
  return `${name} ${year}`;
}

/** A talk-log line's `YYYY-MM`, from its year and its month as written ("Set" is September). */
export function talkDate(year: string, month: string): string {
  return `${year}-${String(monthIndex(month) + 1).padStart(2, '0')}`;
}

/**
 * Every dated entry, newest month first, one group per month (`YYYY-MM`).
 * `groups` names the kinds of entry (`{ items, talks, episodes }`); each month
 * holds every kind, empty where it has none, and keeps the listed order.
 */
export function byMonth<G extends Record<string, readonly { date: string }[]>>(
  groups: G,
): ({ date: string } & { [K in keyof G]: G[K][number][] })[] {
  type Month = { date: string } & { [K in keyof G]: G[K][number][] };
  const months = new Map<string, Month>();
  const entries = Object.entries(groups) as [keyof G, G[keyof G]][];
  const keys = entries.map(([key]) => key);
  for (const [key, group] of entries) {
    for (const entry of group) {
      let month = months.get(entry.date);
      if (!month) {
        month = { date: entry.date } as Month;
        for (const name of keys) (month as Record<keyof G, unknown[]>)[name] = [];
        months.set(entry.date, month);
      }
      month[key].push(entry);
    }
  }
  return [...months.values()].sort((a, b) => b.date.localeCompare(a.date));
}
