const { app, BrowserWindow, ipcMain } = require('electron')
const path = require('node:path')
const fs = require('node:fs')

function getMoviesFilePath() {
  return path.join(app.getPath('userData'), 'movies.json')
}

function createWindow() {
  const win = new BrowserWindow({
    width: 900, height: 700, minWidth: 380, minHeight: 450,
    title: 'CinemaHub Desktop',
    backgroundColor: '#101c30',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  })
  // Заголовок вікна задає main.js, заголовок сторінки — HTML.
  win.on('page-title-updated', event => event.preventDefault())
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }))
  win.webContents.on('will-navigate', event => event.preventDefault())
  win.loadFile(path.join(__dirname, 'renderer', 'index.html'))
}

function validList(list) {
  return Array.isArray(list) && list.every(movie =>
    movie && typeof movie.id === 'string' &&
    typeof movie.title === 'string' && movie.title.trim() &&
    typeof movie.genre === 'string' && movie.genre.trim() &&
    typeof movie.description === 'string' && typeof movie.watched === 'boolean' &&
    Number.isInteger(movie.duration) && movie.duration > 0 &&
    typeof movie.showtime === 'string' && /^([01]\d|2[0-3]):[0-5]\d$/.test(movie.showtime))
}