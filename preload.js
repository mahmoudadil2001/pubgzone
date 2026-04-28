const { contextBridge } = require('electron');

contextBridge.exposeInMainWorld('dentalic', {
  version: '1.0.0'
});
