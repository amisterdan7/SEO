import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const profiles = defineCollection({
  loader: glob({ base: "./src/content/profiles", pattern: "**/*.json" }),
  schema: ({ image }) =>
    z
      .object({
        slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
        primary: z.boolean().default(false),
        canonicalPath: z.string().startsWith("/").optional(),
        name: z.string().min(1),
        alternateName: z.string().min(1),
        title: z.string().min(1).max(60),
        description: z.string().min(1).max(155),
        specialty: z.string().min(1),
        bio: z.string().min(1),
        image: image(),
        imageAlt: z.string().min(1),
        ogImage: z.url(),
        telephone: z.string().min(1),
        whatsapp: z.url(),
        sameAs: z.array(z.url()).min(1),
        knowsAbout: z.array(z.string().min(1)).min(1),
        keywords: z.array(z.string().min(1)).min(1),
        skills: z.array(z.string().min(1)).min(1),
        location: z.object({
          locality: z.string().min(1),
          region: z.string().min(1),
          country: z.string().length(2),
          serviceArea: z.string().min(1),
        }).strict(),
        projects: z.array(
          z.object({
            name: z.string().min(1),
            description: z.string().min(1),
            url: z.url(),
            rel: z.array(z.enum(["nofollow", "ugc", "sponsored"])).default([]),
          }).strict(),
        ),
      })
      .strict(),
});

export const collections = { profiles };
