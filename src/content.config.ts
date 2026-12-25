import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const hex = z.string().regex(/^#[0-9a-f]{6}$/i, 'Use a six-digit hex colour');

const projects = defineCollection({
  loader: glob({
    base: './src/content/projects',
    pattern: '*/index.md',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) => {
    const shot = z.object({ src: image(), alt: z.string() });
    return z.object({
      title: z.string(),
      client: z.string(),
      summary: z.string(),
      /** Position on the home page and in the project list. */
      order: z.number(),
      /** Wide tiles fill the row on the home page. The rest pair up. */
      wide: z.boolean().default(false),
      /** How the project appears in the home page sentence. Leave out to skip. */
      noun: z.string().optional(),
      /** Background colour, and the text colour that sits on it. */
      field: hex,
      ink: hex,
      tech: z.array(z.string()),
      cover: shot.optional(),
      mobile: shot.optional(),
      /** Rows of screenshots. Images in a row share the same height. */
      screens: z.array(z.array(shot)).default([]),
    });
  },
});

export const collections = { projects };
