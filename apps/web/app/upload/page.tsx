"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { FullFileUpload } from "@/components/ui/full-file-upload"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { useState } from "react"
import { useForm } from "@tanstack/react-form"

export default function UploadPage() {
  const form = useForm({
    defaultValues: {
      files: [],
    } as {
      files: File[]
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
        <form className="flex flex-col gap-2">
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

