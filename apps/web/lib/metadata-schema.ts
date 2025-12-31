import z from "zod"

export const metadataSchema = z.object({
  title: z.string(),
  description: z.string(),
  duration: z.coerce.number(),
})
