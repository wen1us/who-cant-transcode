const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('BowenTranscoder', {
  platform: process.platform,
  selectFiles: () => ipcRenderer.invoke('dialog:selectFiles'),
  selectFolder: () => ipcRenderer.invoke('dialog:selectFolder'),
  selectOutput: () => ipcRenderer.invoke('dialog:selectOutput'),
  getOutputDir: () => ipcRenderer.invoke('settings:getOutputDir'),
  openOutput: (dir) => ipcRenderer.invoke('shell:openOutput', dir),
  start: (payload) => ipcRenderer.invoke('transcode:start', payload),
  pause: () => ipcRenderer.invoke('transcode:pause'),
  resume: () => ipcRenderer.invoke('transcode:resume'),
  cancel: () => ipcRenderer.invoke('transcode:cancel'),
  onProgress: (callback) => { const listener = (_event, data) => callback(data); ipcRenderer.on('transcode:progress', listener); return () => ipcRenderer.removeListener('transcode:progress', listener); },
  onDone: (callback) => { const listener = (_event, data) => callback(data); ipcRenderer.on('transcode:done', listener); return () => ipcRenderer.removeListener('transcode:done', listener); },
  onError: (callback) => { const listener = (_event, data) => callback(data); ipcRenderer.on('transcode:error', listener); return () => ipcRenderer.removeListener('transcode:error', listener); },
  getPathForFile: (file) => webUtils.getPathForFile(file)
});
