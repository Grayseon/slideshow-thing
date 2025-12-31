"use server"

import { metadataSchema } from "@/lib/metadata-schema"
import fs from "fs"
import path from "path"
import z from "zod"

export default async function uploadFilesAction(formData: FormData) {
  const files = formData.getAll("files") as File[]
  if (!files.length) throw new Error("No files uploaded")

  const uploadDir = path.join(process.env.SS_PATH!, "uploads")
  const configPath = path.join(process.env.SS_PATH!, "config.json")
  const metadata: Record<
    string,
    z.infer<typeof metadataSchema>
  > = fs.existsSync(configPath)
    ? JSON.parse(fs.readFileSync(configPath, "utf-8"))
    : {}
  await fs.promises.mkdir(uploadDir, { recursive: true })
  let newIds = []

  for (const file of files) {
    const id = crypto.randomUUID()
    metadata[id] = {
      title: file.name,
      description: "",
      duration: 5,
    }
    newIds.push(id)

    const buffer = Buffer.from(await file.arrayBuffer())
    const filePath = path.join(uploadDir, id)
    await fs.promises.writeFile(filePath, buffer)
  }

  await fs.promises.writeFile(configPath, JSON.stringify(metadata))

  return { ok: true, fileNames: newIds }
}
