import { ElectronAPI } from "@electron-toolkit/preload"
import { metadataSchema } from "@repo/lib/constants"
import z from "zod"

declare global {
  interface Window {
    electron: ElectronAPI
    api: {
      getConfig: () => Record<string, z.infer<typeof metadataSchema>>
      loadImage: (path: string) => Blob
      SS_PATH: string
    }
  }
}
