"use server"

import fs from "fs"
import path from "path"

export async function uploadFilesAction(formData: FormData) {
  console.log(process.cwd())

  const files = formData.getAll("files") as File[]
  if (!files.length) throw new Error("No files uploaded")

  const uploadDir = path.join(process.cwd(), "uploads")
  await fs.promises.mkdir(uploadDir, { recursive: true })

  for (const file of files) {
    const buffer = Buffer.from(await file.arrayBuffer())
    const filePath = path.join(uploadDir, file.name)
    await fs.promises.writeFile(filePath, buffer)
  }

  return { ok: true, count: files.length }
}
