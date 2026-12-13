import { resolve } from 'path'

/**
 * Shared Vite configuration factory for Kanmon Web Component UI packages.
 * Consumers pass their local Vite plugin factories so module resolution stays local to each repo.
 */
export function createKanmonWebComponentConfig({
  rootDir,
  libName,
  fileNameBase,
  port = 5173,
  proxyTarget,
  proxyPaths = [],
  plugins
}) {
  const proxy = {}
  if (proxyTarget) {
    for (const p of proxyPaths) {
      proxy[p] = { target: proxyTarget, changeOrigin: true }
    }
  }

  return {
    plugins: [
      ...(plugins.tailwindcss ? [plugins.tailwindcss()] : []),
      plugins.vue({ customElement: true }),
      ...(plugins.dts ? [plugins.dts({ insertTypesEntry: true })] : [])
    ],
    resolve: {
      alias: {
        '@': resolve(rootDir, 'src')
      }
    },
    server: {
      port,
      ...(Object.keys(proxy).length > 0 ? { proxy } : {})
    },
    optimizeDeps: {
      holdUntilCrawlEnd: true
    },
    define: {
      'process.env.NODE_ENV': JSON.stringify(process.env.NODE_ENV || 'production')
    },
    build: {
      lib: {
        entry: resolve(rootDir, 'src/index.ts'),
        name: libName,
        fileName: (format) => `${fileNameBase}.${format === 'es' ? 'js' : `${format}.cjs`}`,
        formats: ['es', 'umd']
      },
      rolldownOptions: {
        output: {
          exports: 'named',
          globals: {}
        }
      }
    }
  }
}
