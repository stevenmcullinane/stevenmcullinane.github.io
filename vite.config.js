import { defineConfig } from 'vite'

// Root base so nested routes and 404.html resolve assets on drctutor.com.
export default defineConfig({
  base: '/',
  build: {
    rollupOptions: {
      input: {
        main: 'index.html',
        book: 'book/index.html',
        bookRedirect: 'book.html',
        notFound: '404.html',
        apLiterature: 'ap-literature-tutoring/index.html',
        essayWriting: 'essay-writing-tutoring/index.html',
        satTestPrep: 'sat-test-prep-tutoring/index.html',
        highSchoolEnglish: 'high-school-english-tutoring/index.html',
        gradesEnglishFolderRedirect: 'english-tutoring-grades-10-12/index.html',
        apLiteratureRedirect: 'ap-literature-tutoring.html',
        essayWritingRedirect: 'essay-writing-tutoring.html',
        closeReadingRedirect: 'close-reading-tutoring.html',
        closeReadingFolderRedirect: 'close-reading-tutoring/index.html',
        satTestPrepRedirect: 'sat-test-prep-tutoring.html',
        gradesEnglishRedirect: 'english-tutoring-grades-10-12.html',
        highSchoolEnglishRedirect: 'high-school-english-tutoring.html',
      },
    },
  },
})
