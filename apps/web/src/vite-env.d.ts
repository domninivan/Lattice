import type { DesktopAPI } from '@lattice/desktop-bridge';

declare global {
  interface Window {
    latticeDesktop?: DesktopAPI;
  }
}
