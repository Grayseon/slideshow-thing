"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import { useQuery } from "@tanstack/react-query"
import Link from "next/link"
import getAllFilesAction from "./actions/getAll"

export default function Page() {
  const files = useQuery({
    queryFn: async () => {
      const response = await getAllFilesAction()
      if (!response.ok) return []
      return response.files
    },
    queryKey: ["files"],
  })

  return (
    <Card className="max-w-lg p-6 mx-auto">
      <CardTitle>Image Slideshow</CardTitle>
      <CardContent>
        <div className="flex items-center justify-center gap-2">
          {files.data && (
            <Link href={`/edit/${btoa(files.data.join(","))}`}>
              <Button variant="secondary" size="lg">
                Edit Slide
              </Button>
            </Link>
          )}
          <Link href={"/upload"}>
            <Button size="lg">Upload Slide</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
