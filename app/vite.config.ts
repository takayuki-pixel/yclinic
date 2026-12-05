/// <reference types="vitest/config" />
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `--mode preview` は、スマホ確認用の単一HTML（dist-preview/index.html）を出力する。
// 外部ファイルを参照できない環境で開くため、manifest / icon の link を取り除く。
const stripExternalLinks = (): Plugin => ({
  name: 'strip-external-links',
  transformIndexHtml: (html) => html.replace(/^\s*<link rel="(manifest|icon|apple-touch-icon)".*\n/gm, ''),
})

export default defineConfig(({ mode }) => {
  const preview = mode === 'preview'
  return {
    // GitHub Pages のサブパス配信時は VITE_BASE=/yclinic/app/ のように指定する
    base: preview ? './' : (process.env.VITE_BASE ?? '/'),
    plugins: [react(), ...(preview ? [viteSingleFile(), stripExternalLinks()] : [])],
    build: { outDir: preview ? 'dist-preview' : 'dist' },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/tests/setup.ts',
      include: ['src/**/*.test.{ts,tsx}'],
    },
  }
})
