import { defineCollection } from 'astro:content';
import { z } from 'zod';
import { glob } from 'astro/loaders';

/**
 * Long-form prose lives here as MDX. Structured lists (talks, podcasts, Porto
 * places) live in `src/data/` as typed TS instead — see `src/data/types.ts`.
 */
const pages = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    /** The <title> and social-card title, when `title` is too long for a search result. */
    metaTitle: z.string().optional(),
    description: z.string(),
    /** Small uppercase label above the title — usually the nav group. */
    eyebrow: z.string().optional(),
    /** Words of the title painted with the brand gradient. */
    highlight: z.array(z.string()).default([]),
    /** Optional intro paragraph rendered under the title by PageHero. */
    lead: z.string().optional(),
    updated: z.coerce.date().optional(),
    /** The language the prose is written in, when it is not the page's own (a policy published only in Portuguese). */
    lang: z.enum(['en', 'pt']).optional(),
    draft: z.boolean().default(false),
    /** Set when the original page's copy still needs recovering. */
    needsContent: z.boolean().default(false),
    /** Free-text note on what still needs recovering. Grep for TODO(content). */
    todo: z.string().optional(),
  }),
});

export const collections = { pages };
