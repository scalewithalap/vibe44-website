import { defineDocs, defineConfig } from "fumadocs-mdx/config";
import { rehypeCode } from "fumadocs-core/mdx-plugins";
import remarkGfm from "remark-gfm";
import { z } from "zod";
import { pageSchema } from "fumadocs-core/source/schema";

export const docs = defineDocs({ dir: "content" });

export const blog = defineDocs({
  dir: "posts",
  docs: {
    schema: pageSchema.extend({
      author: z.string(),
      date: z.string(),
      excerpt: z.string(),
      coverImage: z.string().optional(),
      coverImageAlt: z.string().optional(),
      category: z.enum([
        "AI & Agents",
        "Auth & Security",
        "SaaS Ideas",
        "SEO & AEO",
        "Startups & Business",
        "Architecture & Database",
        "Payments & Production",
      ]),
      tags: z.array(z.string()).optional(),
      featured: z.boolean().optional(),
    }),
  },
});

export default defineConfig({
  mdxOptions: {
    rehypePlugins: [
      [rehypeCode, { themes: { light: "github-light", dark: "github-dark" } }],
    ],
    remarkPlugins: [remarkGfm],
  },
});
