import { defineConfig } from 'vite'

// Relative base works on localhost, GitHub Pages, and drctutor.com.
export default defineConfig({
  base: './',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        book: 'book.html',
      },
    },
  },
})
