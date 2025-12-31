import dotenv from "dotenv"
import { z } from "zod"

dotenv.config({ path: "../../.env" })

export const SS_PATH = process.env.SS_PATH!
export const metadataSchema = z.object({
  title: z.string(),
  description: z.string(),
  duration: z.coerce.number(),
})
