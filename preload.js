const { contextBridge, ipcRenderer } = require("electron")

contextBridge.exposeInMainWorld("api", {
  readDir: (path) => ipcRenderer.invoke("read-dir", path),
  readFile: (path) => ipcRenderer.invoke("read-file", path),
  getHome: () => process.env.HOME || process.env.USERPROFILE,
})
