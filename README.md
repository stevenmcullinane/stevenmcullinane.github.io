# drctutor.github.io

Static tutoring page for Dr. Steven Cullinane. Vite + vanilla HTML/CSS/JS. No backend.

Live domain: [drctutor.com](https://drctutor.com)
Repo: [stevenmcullinane/drctutor.github.io](https://github.com/stevenmcullinane/drctutor.github.io)

Booking is embedded inline on `book.html` via Cal.com:
https://cal.com/chris-f-vbm-xqffki/test-tutor-link

Contact: scullinane@svanj.org

## Local

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`). Booking page: `/book.html`.

## GitHub Pages

This repo publishes with GitHub Actions (`.github/workflows/deploy.yml`) on push to `main`.

Repo **Settings → Pages → Source: GitHub Actions**. Custom domain: `drctutor.com`.

## DNS for drctutor.com

At the registrar, point the apex at GitHub Pages:

| Type | Name | Value |
| --- | --- | --- |
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| AAAA | `@` | `2606:50c0:8000::153` |
| AAAA | `@` | `2606:50c0:8001::153` |
| AAAA | `@` | `2606:50c0:8002::153` |
| AAAA | `@` | `2606:50c0:8003::153` |
| CNAME | `www` | `stevenmcullinane.github.io` |

Then enable **Enforce HTTPS** in Pages settings after the certificate is issued.

## Edit copy

Subjects and bio live in `index.html`. The Cal event slug is in `src/cal-embed.js`.
