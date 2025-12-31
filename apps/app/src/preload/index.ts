import { contextBridge } from "electron"
import { electronAPI } from "@electron-toolkit/preload"
import fs from "fs"
import { SS_PATH } from "@repo/lib/constants"
import path from "path"

const api = {
  getConfig: () => {
    const configPath = path.join(SS_PATH, "config.json")
    return JSON.parse(fs.readFileSync(configPath, "utf-8"))
  },
  loadImage: (path: string) => {
    const buffer = fs.readFileSync(path)
    return new Blob([buffer])
  },
  SS_PATH,
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld("electron", electronAPI)
    contextBridge.exposeInMainWorld("api", api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.electron = electronAPI
  // @ts-ignore (define in dts)
  window.api = api
}
