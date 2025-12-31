"use server"

import path from "path"
import z from "zod"
import fs from "fs"
import { metadataSchema } from "@repo/lib/constants"

export default async function getAllFilesAction() {
  const configPath = path.join(process.env.SS_PATH!, "config.json")
  const metadata: Record<
    string,
    z.infer<typeof metadataSchema>
  > = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, "utf-8"))
    : {}

  return { ok: true, files: Object.keys(metadata) }
}
