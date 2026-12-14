import { contextBridge } from 'electron';

import type { DesktopAPI, DesktopPlatform } from '@lattice/desktop-bridge';

const api: DesktopAPI = {
  platform: process.platform as DesktopPlatform,
};

contextBridge.exposeInMainWorld('latticeDesktop', api);
