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
 * Every item and every talk, newest month first, one group per month
 * (`YYYY-MM`). Within a month, items and talks keep their listed order.
 */
export function byMonth<T extends { date: string }, U extends { date: string } = never>(
  items: readonly T[],
  talks: readonly U[] = [],
): { date: string; items: T[]; talks: U[] }[] {
  const months = new Map<string, { date: string; items: T[]; talks: U[] }>();
  const month = (date: string) => {
    let group = months.get(date);
    if (!group) months.set(date, (group = { date, items: [], talks: [] }));
    return group;
  };
  for (const item of items) month(item.date).items.push(item);
  for (const talk of talks) month(talk.date).talks.push(talk);
  return [...months.values()].sort((a, b) => b.date.localeCompare(a.date));
}
