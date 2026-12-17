import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(), description: z.string().default(''),
    date: z.coerce.date(), category: z.string().default('Writing'),
    cover: z.string().optional(), embedUrl: z.string().optional(),
    draft: z.boolean().default(false), sample: z.boolean().default(false),
  }),
});
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(), summary: z.string(), status: z.enum(['Live','Completed — not released','Upcoming','Vision']),
    kind: z.string().default('Project'), image: z.string().optional(), link: z.string().optional(), embedUrl: z.string().optional(),
    order: z.number().default(99), sample: z.boolean().default(false),
  }),
});
const achievements = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/achievements' }),
  schema: z.object({
    title: z.string(), issuer: z.string().default(''), date: z.string().default(''),
    certificate: z.string().optional(), verifyUrl: z.string().optional(), order: z.number().default(99),
  }),
});
const experience = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experience' }),
  schema: z.object({
    role: z.string(), org: z.string().default(''), period: z.string().default(''),
    kind: z.string().default('Experience'), order: z.number().default(99),
  }),
});
const skills = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/skills' }),
  schema: z.object({ title: z.string(), group: z.string().default('Core'), note: z.string().default(''), order: z.number().default(99) }),
});
const music = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/music' }),
  schema: z.object({
    title: z.string(), kind: z.string().default('Song'), embedUrl: z.string().optional(),
    note: z.string().default(''), order: z.number().default(99),
  }),
});
const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({ tag: z.string().default('Service'), title: z.string(), summary: z.string(), order: z.number().default(99) }),
});
export const collections = { blog, projects, achievements, experience, skills, music, services };
