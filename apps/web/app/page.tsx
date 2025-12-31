"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardTitle } from "@/components/ui/card"
import Link from "next/link"

export default function Page() {
  return (
    <Card className="max-w-lg p-6 mx-auto">
      <CardTitle>Image Slideshow</CardTitle>
      <CardContent>
        <div className="flex items-center justify-center gap-2">
          <Button variant="secondary" size="lg">
            Edit Slide
          </Button>
          <Link href={"/upload"}>
            <Button size="lg">Upload Slide</Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
