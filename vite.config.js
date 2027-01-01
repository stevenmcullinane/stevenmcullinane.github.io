import { defineConfig } from 'vite'

// Relative base works on localhost and GitHub Pages user-site URLs.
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
