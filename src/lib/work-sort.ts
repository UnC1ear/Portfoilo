export type WorkSortMode = 'manual' | 'newest' | 'oldest';

export interface SortableWorkMeta {
  order: number;
  dateMs: number;
  id?: string;
}

export function isWorkSortMode(value: unknown): value is WorkSortMode {
  return value === 'manual' || value === 'newest' || value === 'oldest';
}

/**
 * 作品通用排序比较器（无服务端依赖，构建期与客户端筛选共用）。
 */
export function compareWorkMeta(
  a: SortableWorkMeta,
  b: SortableWorkMeta,
  mode: WorkSortMode = 'manual',
): number {
  if (mode === 'newest') {
    return b.dateMs - a.dateMs;
  }
  if (mode === 'oldest') {
    return a.dateMs - b.dateMs;
  }
  if (a.order !== b.order) {
    return a.order - b.order;
  }
  const dateDiff = b.dateMs - a.dateMs;
  if (dateDiff !== 0) {
    return dateDiff;
  }
  return (a.id ?? '').localeCompare(b.id ?? '');
}
