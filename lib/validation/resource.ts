import { z } from 'zod'

export const resourceCreateSchema = z.object({
  title: z.string().min(3).max(120),
  url: z.string().url().refine((u) => /^https?:\/\//i.test(u), {
    message: 'URL must start with http or https',
  }),
  type: z.enum(['video', 'article', 'pdf']),
  description: z.string().max(500).optional().or(z.literal('')),
})

export type ResourceCreateInput = z.infer<typeof resourceCreateSchema>


