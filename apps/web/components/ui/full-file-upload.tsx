"use client"

import { Upload, X } from "lucide-react"
import * as React from "react"
import { Button } from "@/components/ui/button"
import {
  FileUpload,
  FileUploadDropzone,
  FileUploadItem,
  FileUploadItemDelete,
  FileUploadItemMetadata,
  FileUploadItemPreview,
  FileUploadList,
  FileUploadTrigger,
} from "@/components/ui/file-upload"
import toast from "react-hot-toast"

export function FullFileUpload({
  value,
  onValueChange,
}: {
  value: File[]
  onValueChange: (files: File[]) => void
}) {
  /* const onFileValidate = React.useCallback(
    (file: File): string | null => {

      return null
    },
    [files],
  ) */

  const onFileReject = React.useCallback((file: File, message: string) => {
    toast.error(message)
  }, [])

  return (
    <FileUpload
      value={value}
      onValueChange={onValueChange}
      /* onFileValidate={onFileValidate} */
      onFileReject={onFileReject}
      className="w-full max-w-md"
      multiple
    >
      <FileUploadDropzone>
        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center justify-center rounded-full border p-2.5">
            <Upload className="size-6 text-muted-foreground" />
          </div>
          <p className="font-medium text-sm">Drag & drop files here</p>
          <p className="text-muted-foreground text-xs">
            Or click to browse (max 2 files)
          </p>
        </div>
        <FileUploadTrigger asChild>
          <Button variant="outline" size="sm" className="mt-2 w-fit">
            Browse files
          </Button>
        </FileUploadTrigger>
      </FileUploadDropzone>
      <FileUploadList>
        {value.map((file) => (
          <FileUploadItem key={file.name} value={file}>
            <FileUploadItemPreview />
            <FileUploadItemMetadata />
            <FileUploadItemDelete asChild>
              <Button variant="ghost" size="icon" className="size-7">
                <X />
              </Button>
            </FileUploadItemDelete>
          </FileUploadItem>
        ))}
      </FileUploadList>
    </FileUpload>
  )
}
