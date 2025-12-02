import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import svgLoader from 'vite-svg-loader'

export default defineConfig({
  base: process.env.NODE_ENV === 'production' ? '/vue-metro-tile/' : '/',
  plugins: [vue(), svgLoader()],
  build: {
    outDir: 'docs'
  }
})
