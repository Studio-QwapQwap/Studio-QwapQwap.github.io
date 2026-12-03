import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const categoryEnum = z.enum([
  'game',
  'web-service',
  'ai-iot',
  'university',
  'concept',
]);

const statusEnum = z.enum([
  'released',
  'in-development',
  'prototype',
  'planning',
  'completed',
]);

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    englishTitle: z.string().optional(),
    subtitle: z.string(),
    summary: z.string(),
    category: categoryEnum,
    status: statusEnum,
    featured: z.boolean().default(false),
    featuredOrder: z.number().optional(),
    featuredTag: z.string().optional(),
    showcase: z.boolean().default(false),
    showcaseOrder: z.number().optional(),
    showcaseBadge: z.string().optional(),
    showcasePitch: z.string().optional(),
    ctaLabel: z.string().optional(),
    ctaHref: z.string().optional(),
    ctaExternal: z.boolean().optional(),
    seoTitle: z.string().optional(),
    seoDescription: z.string().optional(),
    ogTitle: z.string().optional(),
    ogDescription: z.string().optional(),
    ogImage: z.string().optional(),
    ogImageAlt: z.string().optional(),
    order: z.number().default(99),
    period: z.string(),
    team: z.string().default('스튜디오 쾁쾁'),
    roles: z.array(z.string()),
    stack: z.array(z.string()),
    highlights: z.array(z.string()).default([]),
    cover: z.string().optional(),
    coverDark: z.string().optional(),
    coverStyle: z.enum(['photo', 'brand', 'poster']).default('photo'),
    accent: z.string().default('#D95D39'),
    monogram: z.string().default('PRJ'),
    demoUrl: z.string().url().optional(),
    repoUrl: z.string().url().optional(),
    screenshots: z
      .array(
        z.object({
          src: z.string(),
          caption: z.string(),
        })
      )
      .default([]),
  }),
});

const devlog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/devlog' }),
  schema: z.object({
    title: z.string(),
    date: z.string(),
    project: z.string(),
    projectSlug: z.string().optional(),
    tags: z.array(z.string()),
    summary: z.string(),
  }),
});

export const collections = { projects, devlog };
