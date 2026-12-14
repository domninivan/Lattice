import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { app, BrowserWindow, shell } from 'electron';

const WEB_DEV_URL = process.env['LATTICE_WEB_URL'] ?? 'http://localhost:5173';
const WEB_DIST_INDEX = join(__dirname, '../../../web/dist/index.html');

function resolveWebEntry(): string {
  if (process.env['NODE_ENV'] === 'development') {
    return WEB_DEV_URL;
  }
  if (!existsSync(WEB_DIST_INDEX)) {
    throw new Error(
      `Web build output not found (${WEB_DIST_INDEX}). Build the web app first with 'moon run web:build'.`
    );
  }

  return WEB_DIST_INDEX;
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: join(__dirname, '../preload/index.mjs'),
      contextIsolation: true,
      sandbox: true,
      nodeIntegration: false,
      webSecurity: true,
    },
  });

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://') || url.startsWith('http://')) {
      void shell.openExternal(url);
    }
    return { action: 'deny' };
  });

  win.webContents.on('will-navigate', (event, url) => {
    const allowedOrigin = new URL(WEB_DEV_URL).origin;
    if (!url.startsWith('file://') && new URL(url).origin !== allowedOrigin) {
      event.preventDefault();
    }
  });

  const entry = resolveWebEntry();
  if (entry.startsWith('http')) {
    void win.loadURL(entry);
  } else {
    void win.loadFile(entry);
  }
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
