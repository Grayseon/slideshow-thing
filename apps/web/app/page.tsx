import { Button } from "@/components/ui/button"

export default function Page() {
  return (
    <div className="flex items-center justify-center gap-2">
      <Button variant="secondary" size="lg">
        Edit Slide
      </Button>
      <Button size="lg">Upload Slide</Button>
    </div>
  )
}
