# stevenmcullinane.github.io

Static tutoring page for Dr. Steven Cullinane. Vite + vanilla HTML/CSS/JS. No backend.

Live: https://drctutor.com/

## Local

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`). Booking page: `/book/`.

## GitHub Pages

This is the GitHub user site repo. It publishes with GitHub Actions (`.github/workflows/deploy.yml`) on push to `main`.

Custom domain: `drctutor.com` (`CNAME` + `public/CNAME`).

GoDaddy DNS for the apex and `www`:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `stevenmcullinane.github.io` |

Remove GoDaddy parking/forwarding first. After DNS resolves, enable **Enforce HTTPS** in Pages settings.

## Edit copy

Subjects and bio live in `index.html`. Cal event slugs are in `src/cal-embed.js`.

SEO files: `public/robots.txt`, `public/sitemap.xml`, `public/og-image.png`, and `public/fonts/`. After deploy, submit the sitemap in Google Search Console. Service pages live at `/ap-literature-tutoring/`, `/essay-writing-tutoring/`, `/sat-test-prep-tutoring/`, and `/high-school-english-tutoring/`.
