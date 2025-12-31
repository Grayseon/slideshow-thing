"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { FullFileUpload } from "@/components/ui/full-file-upload"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useForm, useStore } from "@tanstack/react-form"
import { Spinner } from "@/components/ui/spinner"
import { useRouter } from "next/navigation"
import toast from "react-hot-toast"
import uploadFilesAction from "../actions/upload"

export default function UploadPage() {
  const router = useRouter()

  const form = useForm({
    defaultValues: {
      files: [] as File[],
    },
    onSubmit: async ({ value }) => {
      const formData = new FormData()

      for (const file of value.files) {
        formData.append("files", file)
      }

      const response = await uploadFilesAction(formData)
      if (!response.ok) toast.error("Unable to perform request")

      router.push(`/edit/${btoa(response.fileNames.join(","))}`)
    },
    onSubmitInvalid: ({ formApi }) => {
      toast.error(formApi.state.errors.join(","))
    },
  })

  const isSubmitting = useStore(form.store, (store) => store.isSubmitting)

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
              <Button
                className="w-full"
                disabled={files.length < 1 || isSubmitting}
              >
                {isSubmitting && <Spinner />}
                Next
              </Button>
            )}
          </form.Subscribe>
        </form>
      </CardContent>
    </Card>
  )
}
