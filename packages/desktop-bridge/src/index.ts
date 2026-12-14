export type DesktopPlatform =
  | 'aix'
  | 'darwin'
  | 'freebsd'
  | 'linux'
  | 'openbsd'
  | 'sunos'
  | 'win32';

export const IPC_CHANNELS = {
  WINDOW_MINIMIZE: 'window:minimize',
  WINDOW_MAXIMIZE: 'window:maximize',
  WINDOW_CLOSE: 'window:close',
  TRAY_SET_BADGE: 'tray:set-badge',
} as const;

export interface DesktopAPI {
  platform: DesktopPlatform;
}

export const getDesktopAPI = (): DesktopAPI | undefined =>
  typeof window !== 'undefined'
    ? (window as { latticeDesktop?: DesktopAPI }).latticeDesktop
    : undefined;

export const isDesktop = (): boolean => getDesktopAPI() !== undefined;
