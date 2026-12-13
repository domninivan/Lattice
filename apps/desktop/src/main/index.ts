import { app, BrowserWindow } from 'electron';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const WEB_DEV_URL = process.env['LATTICE_WEB_URL'] ?? 'http://localhost:5173';

const WEB_DIST_INDEX = join(__dirname, '../../../web/dist/index.html');

function resolveWebEntry(): string {
  if (process.env['NODE_ENV'] === 'development') {
    return WEB_DEV_URL;
  }
  if (!existsSync(WEB_DIST_INDEX)) {
    throw new Error(
      `Не найдена сборка apps/web (${WEB_DIST_INDEX}). Сначала выполните сборку web: 'moon run apps/web:build'.`,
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
    },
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
