import { describe, expect, it } from 'vitest';
import { MAX_RECENT, byMonth, formatMonth, latest, talkDate } from '../../src/lib/recent';

describe('latest', () => {
  const item = (date: string, title: string) => ({ date, title });

  it('keeps the newest four, newest first', () => {
    const items = [
      item('2026-08', 'a'),
      item('2026-11', 'b'),
      item('2026-09', 'c'),
      item('2026-10', 'd'),
      item('2026-07', 'e'),
    ];
    expect(latest(items).map((entry) => entry.title)).toEqual(['b', 'd', 'c', 'a']);
    expect(MAX_RECENT).toBe(4);
  });

  it('keeps the listed order within a month', () => {
    const items = [item('2026-11', 'first'), item('2026-11', 'second'), item('2026-12', 'newest')];
    expect(latest(items).map((entry) => entry.title)).toEqual(['newest', 'first', 'second']);
  });

  it('does not change the list it was given', () => {
    const items = [item('2026-01', 'a'), item('2026-02', 'b')];
    latest(items);
    expect(items.map((entry) => entry.title)).toEqual(['a', 'b']);
  });
});

describe('formatMonth', () => {
  it('names the month in the page language', () => {
    expect(formatMonth('2026-11', 'en')).toBe('Nov 2026');
    expect(formatMonth('2026-11', 'pt-PT')).toBe('nov. 2026');
  });
});

describe('byMonth', () => {
  const item = (date: string, title: string) => ({ date, title });

  it('keeps every item, grouped by month, newest month first, in the listed order', () => {
    const items = [
      item('2026-11', 'a'),
      item('2026-10', 'b'),
      item('2026-12', 'c'),
      item('2026-11', 'd'),
      item('2026-09', 'e'),
      item('2026-11', 'f'),
    ];
    expect(
      byMonth({ items }).map((month) => [month.date, month.items.map((entry) => entry.title)]),
    ).toEqual([
      ['2026-12', ['c']],
      ['2026-11', ['a', 'd', 'f']],
      ['2026-10', ['b']],
      ['2026-09', ['e']],
    ]);
  });

  it('is empty for no items', () => {
    expect(byMonth({ items: [] })).toEqual([]);
  });

  it('puts talks in their month, alongside the items or on their own', () => {
    const talk = (date: string, event: string) => ({ date, event });
    const months = byMonth({
      items: [item('2026-11', 'app')],
      talks: [talk('2026-11', 'meetup'), talk('2024-06', 'school'), talk('2026-11', 'workshop')],
    });
    expect(months.map((month) => month.date)).toEqual(['2026-11', '2024-06']);
    expect(months[0]!.items.map((entry) => entry.title)).toEqual(['app']);
    expect(months[0]!.talks.map((entry) => entry.event)).toEqual(['meetup', 'workshop']);
    expect(months[1]!.items).toEqual([]);
  });
});

describe('talkDate', () => {
  it('turns a talk-log year and month into YYYY-MM', () => {
    expect(talkDate('2024', 'Jun')).toBe('2024-06');
    expect(talkDate('2026', 'Set')).toBe('2026-09');
    expect(talkDate('2010', 'Dec')).toBe('2010-12');
  });
});
