import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

const point = z.object({
  title: z.string().min(1),
  detail: fields.textarea(),
})

export default defineConfig({
  collections: {
    'case-studies': defineCollection({
      label: 'Case studies',
      body: false,
      titleField: 'title',
      schema: z.object({
        title: z.string().min(1),
        cardTitle: z.string().optional(),
        summary: fields.textarea(),
        lede: fields.textarea(),
        description: fields.textarea().optional(),
        status: z.enum(['draft', 'published']).default('published'),
        featured: z.boolean().default(false),
        order: z.number().default(0),
        sector: z.string().min(1),
        focus: z.string().min(1),
        image: fields.image().optional(),
        imageAlt: z.string().optional(),
        imageCaption: z.string().optional(),
        facts: z
          .array(z.object({ label: z.string().min(1), value: z.string().min(1) }))
          .default([]),
        sections: z
          .array(
            z.object({
              label: z.string().min(1),
              heading: z.string().min(1),
              body: fields.markdown().optional(),
              items: z.array(point).default([]),
            }),
          )
          .default([]),
        architecture: z
          .object({
            heading: z.string().min(1),
            body: fields.markdown().optional(),
            layers: z
              .array(z.object({ name: z.string().min(1), detail: z.string().min(1) }))
              .default([]),
          })
          .optional(),
        results: z
          .object({
            heading: z.string().min(1),
            body: fields.markdown().optional(),
            outcomes: z.array(point).default([]),
          })
          .optional(),
        stack: fields.tags(),
      }),
    }),
  },
})
