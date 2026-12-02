import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig, type CategoryConfig } from '@/config/site';

export type WorkEntry = CollectionEntry<'works'>;
export type WorkSortMode = 'manual' | 'newest' | 'oldest';

export function sortWorks(
  works: readonly WorkEntry[],
  mode: WorkSortMode = 'manual',
): WorkEntry[] {
  const list = [...works];
  if (mode === 'newest') {
    return list.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
  }
  if (mode === 'oldest') {
    return list.sort((a, b) => a.data.date.getTime() - b.data.date.getTime());
  }
  return list.sort((a, b) => {
    if (a.data.order !== b.data.order) {
      return a.data.order - b.data.order;
    }
    const dateDiff = b.data.date.getTime() - a.data.date.getTime();
    if (dateDiff !== 0) {
      return dateDiff;
    }
    return a.id.localeCompare(b.id);
  });
}

export async function getPublishedWorks(
  mode: WorkSortMode = 'manual',
): Promise<WorkEntry[]> {
  const entries = await getCollection('works', ({ data }) => !data.draft);
  return sortWorks(entries, mode);
}

export function getCategoryLabel(categoryId: string): string {
  const match = siteConfig.categories.find((c) => c.id === categoryId);
  return match ? match.label : categoryId;
}

export function getActiveCategories(
  works: readonly WorkEntry[],
): CategoryConfig[] {
  const usedIds = new Set(works.map((w) => w.data.category));
  return siteConfig.categories.filter((c) => usedIds.has(c.id));
}
