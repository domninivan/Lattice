import { contextBridge } from 'electron'

export type DesktopAPI = { platform: NodeJS.Platform }

const api: DesktopAPI = { platform: process.platform }

contextBridge.exposeInMainWorld('latticeDesktop', api)
