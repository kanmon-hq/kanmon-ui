export interface KanmonWebComponentConfigOptions {
  rootDir: string
  libName: string
  fileNameBase: string
  port?: number
  proxyTarget?: string
  proxyPaths?: string[]
  plugins: {
    vue: (options?: Record<string, any>) => any
    tailwindcss?: () => any
    dts?: (options?: Record<string, any>) => any
  }
}

export function createKanmonWebComponentConfig(options: KanmonWebComponentConfigOptions): Record<string, any>
