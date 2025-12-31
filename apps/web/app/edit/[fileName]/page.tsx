"use client"

import { Card, CardTitle, CardContent } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import Link from "next/link"
import { use, useMemo } from "react"
import { useQueries } from "@tanstack/react-query"
import getFileAction from "@/app/actions/get"
import toast from "react-hot-toast"
import { z } from "zod"
import { useForm } from "@tanstack/react-form"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { metadataSchema } from "@/lib/metadata-schema"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import editFileAction from "@/app/actions/edit"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

function EditForm({
  file,
  id,
}: {
  file: z.infer<typeof metadataSchema>
  id: string
}) {
  const form = useForm({
    defaultValues: { ...file, id },
    onSubmit: async ({ value }) => {
      const formData = new FormData()

      Object.entries(value).forEach(([key, val]) => {
        formData.append(key, val.toString())
      })

      const response = await editFileAction(formData)
      if (!response.ok) toast.error("Unable to perform request")

      toast.success("Successfully updated slide")
    },
  })

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault()
        e.stopPropagation()
        form.handleSubmit()
      }}
    >
      <form.Field name="title">
        {(field) => (
          <div className="flex flex-col gap-2">
            <Label htmlFor={field.name}>Duration</Label>
            <Input
              placeholder="Enter your title here"
              value={field.state.value}
              onChange={(e) => {
                field.handleChange(e.target.value)
              }}
              name={field.name}
              id={field.name}
            />
          </div>
        )}
      </form.Field>
      <form.Field name="description">
        {(field) => (
          <div className="flex flex-col gap-2">
            <Label htmlFor={field.name}>Description</Label>
            <Input
              placeholder="Enter your description here"
              value={field.state.value}
              onChange={(e) => {
                field.handleChange(e.target.value)
              }}
              name={field.name}
              id={field.name}
            />
          </div>
        )}
      </form.Field>
      <form.Field name="duration">
        {(field) => (
          <div className="flex flex-col gap-2">
            <Label htmlFor={field.name}>Duration</Label>
            <Input
              placeholder="Enter your duration in seconds here"
              value={field.state.value}
              type="number"
              onChange={(e) => {
                field.handleChange(Number(e.target.value))
              }}
              name={field.name}
              id={field.name}
            />
          </div>
        )}
      </form.Field>
      <Button>Submit</Button>
    </form>
  )
}

export default function Edit({
  params,
}: {
  params: Promise<{ fileName: string }>
}) {
  const { fileName: encodedFileName } = use(params)
  console.log(encodedFileName)
  const fileNames = useMemo(
    () => atob(decodeURIComponent(encodedFileName.toString())).split(","),
    [encodedFileName],
  )
  const queries = useQueries({
    queries: fileNames.map((file) => ({
      queryFn: async () => {
        const formData = new FormData()
        formData.append("file", file)

        const response = await getFileAction(formData)
        if (!response.ok) toast.error("Unable to perform request")

        return { id: file, file: response.file }
      },
      queryKey: ["file", file],
    })),
  })

  return (
    <Card className="w-2xl">
      <CardTitle className="flex flex-row gap-2">
        <Link href="/">
          <ArrowLeft />
        </Link>
        Edit
      </CardTitle>
      <CardContent>
        <Accordion type="single" collapsible defaultValue={queries[0].data?.id}>
          {queries.map(
            (query) =>
              query.data && (
                <AccordionItem value={query.data.id} key={query.data.id}>
                  <AccordionTrigger>{query.data.file?.title}</AccordionTrigger>
                  <AccordionContent>
                    <EditForm
                      key={query.data.id}
                      id={query.data.id}
                      file={query.data.file!}
                    />
                  </AccordionContent>
                </AccordionItem>
              ),
          )}
        </Accordion>
      </CardContent>
    </Card>
  )
}
