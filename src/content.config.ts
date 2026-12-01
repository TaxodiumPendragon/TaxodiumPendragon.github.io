import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  i18n: defineCollection({ loader: i18nLoader(), schema: i18nSchema() }),
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({ extend: z.object({
      course: z.string().optional(),
      category: z.string().optional(),
      order: z.number().optional(),
      venue: z.string().optional(),
      year: z.number().optional(),
      authors: z.string().optional(),
      tags: z.array(z.string()).default([]),
      source_file: z.string().optional(),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
      type: z.enum(['course-note', 'paper', 'project', 'essay', 'page']).optional(),
      date: z.union([z.string(), z.date()]).transform((value) => value instanceof Date ? value.toISOString().slice(0, 10) : value).optional(),
      updated: z.union([z.string(), z.date()]).transform((value) => value instanceof Date ? value.toISOString().slice(0, 10) : value).optional(),
      related: z.array(z.string()).default([]),
      status: z.enum(['reading', 'noted', 'revisiting', 'active', 'maintained', 'completed', 'archived']).optional(),
      featured: z.boolean().default(false),
      question: z.string().optional(),
      method: z.string().optional(),
      takeaway: z.string().optional(),
      stack: z.array(z.string()).default([]),
      contribution: z.string().optional(),
      project_url: z.url().optional(),
    }) }),
  }),
};
