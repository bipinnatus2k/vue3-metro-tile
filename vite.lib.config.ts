import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  build: {
    lib: {
      entry: 'src/components/MetroTile.vue',
      name: 'VueMetroTile',
      formats: ['cjs', 'umd'],
      fileName: (format) => format === 'cjs' ? 'vue-metro-tile.common' : 'vue-metro-tile.umd'
    },
    cssCodeSplit: true,
    minify: true,
    rollupOptions: {
      external: ['vue'],
      output: {
        globals: { vue: 'Vue' }
      }
    }
  }
})

