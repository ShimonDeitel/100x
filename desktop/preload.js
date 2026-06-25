const { contextBridge, ipcRenderer } = require('electron')
contextBridge.exposeInMainWorld('electron', {
  notifyBuildComplete: (data) => ipcRenderer.send('build-complete', data),
  platform: process.platform,
  version: process.env.npm_package_version,
})
