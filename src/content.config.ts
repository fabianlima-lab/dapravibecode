import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { CATEGORIES } from './data/categories';
import { MOAT_KEYS } from './data/moats';

const apps = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/apps' }),
  schema: z
    .object({
      name: z.string(),
      slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
      category: z.enum(CATEGORIES),
      priceBRL: z.number().min(0),
      priceModel: z.enum(['monthly', 'fee']),
      verdict: z.enum(['sim', 'quase', 'nao']),
      moats: z.array(z.enum(MOAT_KEYS)),
      note: z.string().max(110),
      longTake: z.string(),
      seedVotes: z.number().int().min(0),
      addedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      priceCheckedAt: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      sources: z.array(z.string().url())
    })
    .refine((a) => a.verdict !== 'nao' || a.moats.length > 0, {
      message: 'Veredito NÃO DÁ exige pelo menos um moat'
    })
});

export const collections = { apps };
