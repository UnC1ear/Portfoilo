import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { siteConfig } from './config/site';

const categoryIds = siteConfig.categories.map((c) => c.id);

export const collections = {
  works: defineCollection({
    loader: glob({ pattern: '**/index.md', base: './src/content/works' }),
    schema: ({ image }) => {
      const httpUrl = z.url({ protocol: /^https?$/ });
      const imageOrUrl = z.union([image(), httpUrl]);
      return z.object({
        title: z.string().min(1),
        summary: z.string().default(''),
        category: z.string().refine((val) => categoryIds.includes(val), {
          message: `category must be one of: ${categoryIds.join(', ')}`,
        }),
        tags: z.array(z.string()).default([]),
        date: z.coerce.date(),
        featured: z.boolean().default(false),
        order: z.number().default(0),
        cover: imageOrUrl,
        gallery: z.array(imageOrUrl).default([]),
        credits: z.record(z.string(), z.string()).optional(),
        links: z
          .array(
            z.object({
              label: z.string().min(1),
              url: httpUrl,
            }),
          )
          .optional(),
        draft: z.boolean().default(false),
      });
    },
  }),
};
