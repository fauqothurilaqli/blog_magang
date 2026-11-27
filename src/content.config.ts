import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const logbook = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/logbook' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    moment: z.string(),
    category: z.string().default('Cerita'),
    tags: z.array(z.string()).default([]),
    coverImage: z.string().optional(),
    coverAlt: z.string().optional(),
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string(),
    caption: z.string(),
    date: z.coerce.date(),
    moment: z.string(),
    image: z.string(),
    width: z.number().int().positive().default(1200),
    height: z.number().int().positive().default(800),
    location: z.string().optional(),
  }),
});

export const collections = { logbook, gallery };
