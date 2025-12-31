import { useCallback, useEffect, useMemo, useRef, useState } from "react"
import { metadataSchema } from "@repo/lib/constants"
import z from "zod"
import path from "path"

type Slide = z.infer<typeof metadataSchema>

function App(): React.JSX.Element {
  const SS_PATH = useMemo(() => window.api.SS_PATH, [])
  console.log(SS_PATH)
  const [config, setConfig] = useState<Record<string, Slide>>(() =>
    window.api.getConfig(),
  )
  const [index, setIndex] = useState(0)
  const timeoutRef = useRef<number | null>(null)

  const slides = useMemo(() => Object.values(config), [config])
  const currentSlide = slides[index]

  const nextSlide = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length)
    setConfig(window.api.getConfig())
  }, [slides.length])

  useEffect(() => {
    if (!currentSlide) return

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    timeoutRef.current = window.setTimeout(
      nextSlide,
      currentSlide.duration * 1000,
    )

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [currentSlide, nextSlide])

  const imageUrl = useMemo(() => {
    if (!currentSlide) return null
    console.log(SS_PATH + "/uploads/" + Object.keys(config)[index])
    const blob = window.api.loadImage(
      SS_PATH + "/uploads/" + Object.keys(config)[index],
    )
    return URL.createObjectURL(blob)
  }, [currentSlide])

  if (!imageUrl) return <></>

  return (
    <img
      src={imageUrl}
      style={{
        height: "100vh",
        margin: "auto",
      }}
    />
  )
}

export default App
