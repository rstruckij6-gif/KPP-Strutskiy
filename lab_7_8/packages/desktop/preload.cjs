const { contextBridge, ipcRenderer } = require('electron')
contextBridge.exposeInMainWorld('moviesAPI', {
  list: query => ipcRenderer.invoke('movies:list', query),
  add: movie => ipcRenderer.invoke('movies:add', movie),
  remove: id => ipcRenderer.invoke('movies:remove', id)
})
