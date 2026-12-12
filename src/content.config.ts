import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    service: z.string().optional(), // 對應服務頁 slug，文末會帶到那一頁
    draft: z.boolean().default(false),
  }),
});

// 日文文章（2026-12-12）：放 src/content/blog-ja/，網址 /ja/blog/<檔名>/，欄位跟中文一樣
const blogJa = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog-ja' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    updated: z.coerce.date().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog, blogJa };
