# stevenmcullinane.github.io

Static tutoring page for Dr. Steven Cullinane. Vite + vanilla HTML/CSS/JS. No backend.

Live: https://stevenmcullinane.github.io/

## Local

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`). Booking page: `/book.html`.

## GitHub Pages

This is the GitHub user site repo. It publishes with GitHub Actions (`.github/workflows/deploy.yml`) on push to `main`.

Then enable **Enforce HTTPS** in Pages settings after the certificate is issued.

## Edit copy

Subjects and bio live in `index.html`. Cal event slugs are in `src/cal-embed.js`.
