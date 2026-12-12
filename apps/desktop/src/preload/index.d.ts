export {}

declare global {
  interface Window {
    latticeDesktop: { platform: NodeJS.Platform }
  }
}
