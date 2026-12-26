import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const journalCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedDate: z.date(),
    type: z.enum(['essay', 'doc']),
    readingTimeMinutes: z.number().int(),
    tags: z.array(z.string()),
  }),
});

export const collections = {
  journal: journalCollection,
};
