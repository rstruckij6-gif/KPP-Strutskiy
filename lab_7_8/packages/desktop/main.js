import { app, BrowserWindow, ipcMain } from 'electron'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { MoviesService } from '@cinemahub/core'
import { FileStorageAdapter } from './fileStorageAdapter.js'
import { createHandlers } from './ipcHandlers.js'

const dir = path.dirname(fileURLToPath(import.meta.url))
function createWindow() {
  const win = new BrowserWindow({
    width: 990, height: 790, minWidth: 380, minHeight: 450,
    title: 'CinemaHub Desktop', backgroundColor: '#101c30',
    webPreferences: {
      preload: path.join(dir, 'preload.cjs'),
      contextIsolation: true, nodeIntegration: false, sandbox: true
    }
  })
  win.webContents.on('will-navigate', e => e.preventDefault())
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  win.loadFile(path.join(dir, 'renderer', 'index.html'))
}

app.whenReady().then(() => {
  const file = path.join(app.getPath('userData'), 'movies.json')
  console.log('Файл афіші:', file)
  const service = new MoviesService(new FileStorageAdapter(file))
  const handlers = createHandlers(service)
  for (const method of ['list', 'add', 'remove'])
    ipcMain.handle('movies:' + method, (event, arg) => {
      if (event.senderFrame !== event.sender.mainFrame) throw new Error('Немає доступу')
      return handlers[method](arg)
    })
  createWindow()
  app.on('activate', () => {
    if (!BrowserWindow.getAllWindows().length) createWindow()
  })
})
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
