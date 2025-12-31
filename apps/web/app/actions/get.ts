"use server"

import path from "path"
import fs from "fs"
import { metadataSchema } from "@/lib/metadata-schema"

export default async function getFileAction(formData: FormData) {
  const file = formData.get("file")?.toString()!
  console.log(file)
  if (!file) return { ok: false }

  const configPath = path.join(process.env.SS_PATH!, "config.json")
  const metadata = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, "utf-8"))
    : {}

  const rawFileMetadata = metadata[file]
  if (!rawFileMetadata) return { ok: false }

  const { data: fileMetadata, error: fileMetadataError } =
    metadataSchema.safeParse(rawFileMetadata)
  if (fileMetadataError || !fileMetadata) return { ok: false }

  return { ok: true, file: fileMetadata }
}
