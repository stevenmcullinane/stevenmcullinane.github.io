# drctutor.github.io

Static tutoring page for Dr. Steven Cullinane. Vite + vanilla HTML/CSS/JS. No backend.

Repo: [stevenmcullinane/drctutor.github.io](https://github.com/stevenmcullinane/drctutor.github.io)

Live: [https://stevenmcullinane.github.io/drctutor.github.io/](https://stevenmcullinane.github.io/drctutor.github.io/)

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

Repo **Settings → Pages → Source: GitHub Actions**.

`http://drctutor.github.io/` only works if a GitHub user or org named `drctutor` owns a repo named `drctutor.github.io`. This repo is under `stevenmcullinane`, so Pages serves it as a project site.

<!-- Custom domain later:
Live domain: https://drctutor.com
Repo Settings → Pages → Custom domain: drctutor.com
Add public/CNAME containing: drctutor.com

DNS for drctutor.com:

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

Then enable Enforce HTTPS in Pages settings after the certificate is issued.
-->

## Edit copy

Subjects and bio live in `index.html`. The Cal event slug is in `src/cal-embed.js`.
