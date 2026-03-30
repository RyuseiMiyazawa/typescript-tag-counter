export function countTags(tags: string[]): Record<string, number> {
  return tags.reduce<Record<string, number>>((counts, tag) => {
    counts[tag] = (counts[tag] ?? 0) + 1;
    return counts;
  }, {});
}
