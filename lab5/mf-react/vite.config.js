import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // в lib-режиме Vite сам не подставляет NODE_ENV:
  // без этого React падает в браузере с "process is not defined"
  define: {
    'process.env.NODE_ENV': JSON.stringify('production'),
  },
  build: {
    // режим библиотеки: собираем ES-модуль для оркестратора,
    // css при этом ложится рядом в dist/style.css
    lib: {
      entry: 'src/mf.jsx',
      formats: ['es'],
      fileName: () => 'mf-react.js',
    },
  },
})