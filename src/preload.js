const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('BowenTranscoder', {
  platform: process.platform,
  selectFiles: () => ipcRenderer.invoke('dialog:selectFiles'),
  selectFolder: () => ipcRenderer.invoke('dialog:selectFolder'),
  selectOutput: () => ipcRenderer.invoke('dialog:selectOutput'),
  openOutput: (dir) => ipcRenderer.invoke('shell:openOutput', dir),
  start: (payload) => ipcRenderer.invoke('transcode:start', payload),
  pause: () => ipcRenderer.invoke('transcode:pause'),
  resume: () => ipcRenderer.invoke('transcode:resume'),
  cancel: () => ipcRenderer.invoke('transcode:cancel'),
  onProgress: (callback) => ipcRenderer.on('transcode:progress', (_event, data) => callback(data)),
  onDone: (callback) => ipcRenderer.on('transcode:done', (_event, data) => callback(data)),
  onError: (callback) => ipcRenderer.on('transcode:error', (_event, data) => callback(data)),
  getPathForFile: (file) => webUtils.getPathForFile(file)
});
