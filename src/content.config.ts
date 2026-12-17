import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const workCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    category: z.enum(['web', 'design', 'video', 'opensource']),
    liveUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    status: z.enum(['production', 'beta', 'concept']),
    owner: z.string(),
    ownerHandle: z.string(),
    languages: z.array(z.string()),
    stars: z.number().int().default(0),
    forks: z.number().int().default(0),
    techStack: z.array(z.string()),
    metrics: z.record(z.string(), z.string()).optional(),
    featuredOrder: z.number().int(),
  }),
});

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
  work: workCollection,
  journal: journalCollection,
};
