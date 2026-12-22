import { z } from 'zod'
import { defineCollection, defineConfig } from 'v0-cms/config'

const profileSchema = z.object({
  name: z.string(),
  role: z.string(),
  badge: z.string(),
  quote: z.string(),
  intro: z.string(),
  keywords: z.array(z.string()),
  school: z.string(),
  education: z.string(),
  value: z.string(),
  email: z.string().email(),
  instagram: z.string(),
  instagramUrl: z.string().url(),
  skills: z.array(z.object({
    category: z.string(),
    tools: z.string(),
    detail: z.string(),
  })),
})

const projectSchema = z.object({
  title: z.string(),
  period: z.string(),
  role: z.string(),
  summary: z.string(),
  tools: z.array(z.string()),
  outcome: z.string(),
  order: z.number(),
})

export default defineConfig({
  collections: {
    profile: defineCollection({
      label: '프로필',
      body: false,
      titleField: 'name',
      schema: profileSchema,
    }),
    projects: defineCollection({
      label: '프로젝트',
      body: false,
      titleField: 'title',
      schema: projectSchema,
    }),
  },
})
