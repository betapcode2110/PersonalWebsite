import { defineCollection, z } from 'astro:content';

const notes = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tag: z.string().optional(),
    heroImage: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().optional(),
    pubDate: z.coerce.date().optional(),
    link: z.string().optional().nullable(),
    videoSrc: z.string().optional().nullable(),
    imageSrc: z.string().optional().nullable(),
  }),
});

export const collections = { notes, projects };
