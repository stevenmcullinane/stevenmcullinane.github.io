import { defineConfig } from 'vite'

// Root base so nested routes and 404.html resolve assets on drctutor.com.
export default defineConfig({
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        book: 'book/index.html',
        notFound: '404.html',
        apLiterature: 'ap-literature-tutoring/index.html',
        essayWriting: 'essay-writing-tutoring/index.html',
        satTestPrep: 'sat-test-prep-tutoring/index.html',
        highSchoolEnglish: 'high-school-english-tutoring/index.html',
      },
    },
  },
})
