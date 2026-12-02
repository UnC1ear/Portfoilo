import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';

export type WorkImageSource = ImageMetadata | string;

export function isLocalImage(src: WorkImageSource): src is ImageMetadata {
  return typeof src !== 'string';
}

function imageKey(src: WorkImageSource): string {
  return typeof src === 'string' ? src : src.src;
}

/**
 * 合并封面图与图集数组，并在封面图重复出现于 gallery 时自动去重。
 */
export function getWorkGalleryImages(
  cover: WorkImageSource,
  gallery: readonly WorkImageSource[] = [],
): WorkImageSource[] {
  const seen = new Set<string>();
  const result: WorkImageSource[] = [];

  for (const item of [cover, ...gallery]) {
    const key = imageKey(item);
    if (!seen.has(key)) {
      seen.add(key);
      result.push(item);
    }
  }
  return result;
}

/**
 * 为灯箱生成优化后的大图 URL（本地图片转码为宽 1600px 的 WebP，远程 URL 原样返回）。
 */
export async function resolveLightboxImage(
  src: WorkImageSource,
): Promise<{ src: string; width?: number; height?: number }> {
  if (!isLocalImage(src)) {
    return { src };
  }

  const targetWidth = Math.min(src.width, 1600);
  const optimized = await getImage({
    src,
    width: targetWidth,
    format: 'webp',
    quality: 85,
  });

  return {
    src: optimized.src,
    width: optimized.attributes.width
      ? Number(optimized.attributes.width)
      : undefined,
    height: optimized.attributes.height
      ? Number(optimized.attributes.height)
      : undefined,
  };
}
