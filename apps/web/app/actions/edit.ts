"use server"

import { metadataSchema } from "@/lib/metadata-schema"
import path from "path"
import z from "zod"
import fs from "fs"

export default async function editFileAction(formData: FormData) {
  const formObj = Object.fromEntries(formData.entries())

  const { data: fileMetadata, error: fileMetadataError } =
    metadataSchema.safeParse(formObj)
  if (fileMetadataError || !fileMetadata) return { ok: false }

  const id = formData.get("id")?.toString()
  if (!id) return { ok: false }

  const configPath = path.join(process.env.SS_PATH!, "config.json")
  const metadata: Record<
    string,
    z.infer<typeof metadataSchema>
  > = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, "utf-8"))
    : {}

  const trueMetadata = metadata[id]
  const newMetadata = { ...trueMetadata, ...fileMetadata }

  metadata[id] = newMetadata
  fs.writeFileSync(configPath, JSON.stringify(metadata))

  return { ok: true }
}
