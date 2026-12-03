import { getCollection, type CollectionEntry } from 'astro:content';
import { siteConfig, type CategoryConfig } from '@/config/site';
import { compareWorkMeta, type WorkSortMode } from './work-sort';

export type WorkEntry = CollectionEntry<'works'>;
export type { WorkSortMode };

export function sortWorks(
  works: readonly WorkEntry[],
  mode: WorkSortMode = 'manual',
): WorkEntry[] {
  return [...works].sort((a, b) =>
    compareWorkMeta(
      { order: a.data.order, dateMs: a.data.date.getTime(), id: a.id },
      { order: b.data.order, dateMs: b.data.date.getTime(), id: b.id },
      mode,
    ),
  );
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
