import type { Card } from "@/types/Card";
import type { Segment } from "@/types/Segment";

export interface SearchItem {
  card: Card;
  segment: string;
}

export interface SearchResult extends SearchItem {
  matches: number[];
}

export function flattenCards(segments: Segment[]): SearchItem[] {
  return segments.flatMap((segment) =>
    segment.cards.map((card) => ({ card, segment: segment.title })),
  );
}

interface Match {
  score: number;
  indexes: number[];
}

function fuzzy(text: string, query: string): Match | null {
  const t = text.toLowerCase();
  const indexes: number[] = [];
  let score = 0;
  let pos = 0;
  let prev = -2;

  for (const ch of query) {
    const found = t.indexOf(ch, pos);
    if (found === -1) return null;
    indexes.push(found);
    if (found === prev + 1) score += 5;
    if (found === 0 || /[\s\-_./]/.test(t[found - 1])) score += 3;
    score -= found - pos;
    prev = found;
    pos = found + 1;
  }

  return { score, indexes };
}

export function search(items: SearchItem[], rawQuery: string): SearchResult[] {
  const query = rawQuery.trim().toLowerCase().replace(/\s+/g, "");
  if (!query) return items.map((item) => ({ ...item, matches: [] }));

  const results: (SearchResult & { score: number })[] = [];

  for (const item of items) {
    const byName = fuzzy(item.card.name, query);
    if (byName) {
      results.push({
        ...item,
        matches: byName.indexes,
        score: byName.score + 100,
      });
      continue;
    }
    const bySegment = fuzzy(item.segment, query);
    const byUrl = fuzzy(item.card.url, query);
    const score = Math.max(
      bySegment?.score ?? -Infinity,
      byUrl?.score ?? -Infinity,
    );
    if (score !== -Infinity) results.push({ ...item, matches: [], score });
  }

  return results.sort((a, b) => b.score - a.score);
}
