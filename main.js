const { app, BrowserWindow, ipcMain, dialog } = require("electron")
const path = require("path")
const fs = require("fs")

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
    },
  })
  win.loadFile("index.html")
}


ipcMain.handle("read-dir", async (event, targetPath) => {
  try {
    const files = fs.readdirSync(targetPath, { withFileTypes: true })
    return files.map((file) => ({
      name: file.name,
      isDirectory: file.isDirectory(),
      path: path.join(targetPath, file.name),
    }));
  } catch (err) {
    return { error: "Não foi possível ler a pasta." }
  }
})


ipcMain.handle("read-file", async (event, filePath) => {
  try {
    const ext = path.extname(filePath).toLowerCase()
    if (ext === ".txt" || ext === ".json") {
      return fs.readFileSync(filePath, "utf-8")
    }
    return "Extensão não suportada."
  } catch (err) {
    return "Erro ao ler arquivo."
  }
});

app.whenReady().then(createWindow)
