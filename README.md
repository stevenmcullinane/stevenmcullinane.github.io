# drctutor.github.io

Static tutoring page for Dr. Steven Cullinane. Vite + vanilla HTML/CSS/JS. No backend.

## Local

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`). Booking page: `/book.html`.

## GitHub Pages

This repo publishes with GitHub Actions (`.github/workflows/deploy.yml`) on push to `main`.

Then enable **Enforce HTTPS** in Pages settings after the certificate is issued.

## Edit copy

Subjects and bio live in `index.html`. The Cal event slug is in `src/cal-embed.js`.
