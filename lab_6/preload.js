const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('moviesAPI', {
  loadMovies: () => ipcRenderer.invoke('movies:load'),
  saveMovies: movies => ipcRenderer.invoke('movies:save', movies)
})
