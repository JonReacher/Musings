const { contextBridge, ipcRenderer } = require('electron');
contextBridge.exposeInMainWorld('midnight', {
  action: (name, options) => ipcRenderer.invoke('midnight', name, options),
  on: (listener) => ipcRenderer.on('midnight-event', (_event, kind, payload) => listener(kind, payload)),
});
