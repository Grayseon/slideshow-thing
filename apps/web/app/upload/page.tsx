"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { FullFileUpload } from "@/components/ui/full-file-upload"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useForm } from "@tanstack/react-form"
import { uploadFilesAction } from "../actions/upload"

export default function UploadPage() {
  const form = useForm({
    defaultValues: {
      files: [] as File[],
    },
    onSubmit: async ({ value }) => {
      const formData = new FormData()

      for (const file of value.files) {
        formData.append("files", file)
      }

      await uploadFilesAction(formData)
    },
  })

  return (
    <Card className="w-lg">
      <CardTitle className="flex flex-row gap-2">
        <Link href="/">
          <ArrowLeft />
        </Link>
        Upload
      </CardTitle>
      <CardContent>
        <form
          className="flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
        >
          <form.Field name={"files" as never}>
            {(field) => (
              <FullFileUpload
                value={field.state.value}
                onValueChange={field.handleChange as unknown as never}
              />
            )}
          </form.Field>
          <form.Subscribe selector={(state) => [state.values.files]}>
            {([files]) => (
              <Button className="w-full" disabled={files.length !== 1}>
                Next
              </Button>
            )}
          </form.Subscribe>
        </form>
      </CardContent>
    </Card>
  )
}
