# Integra — AI Integration & Automation

Source code for the Integra website, including the pricing packages, responsive design, interactive scroll-driven demo gallery, original captioned demo videos, and contact inquiry backend.

## Preview locally

From the repository root:

```sh
python3 -m http.server 8000 --directory web
```

Open http://localhost:8000. This serves the website and demo media; the inquiry form requires a backend.

## Build

Requires Node.js 20 or newer. No npm install is required.

```sh
node build.mjs
```

The generated worker is written to `dist/server/index.js` and includes the frontend assets. For deployment with a compatible Workers runtime, configure a D1 database binding named `DB` and apply the migration in `drizzle/0000_inquiries.sql`. The POST `/inquiry` route saves validated inquiries to that database. No real inquiry data or credentials are included in this repository.

For a ChatGPT Sites build, copy `.openai/hosting.example.json` to `.openai/hosting.json` and replace the placeholder with your own project ID. The actual private-site configuration is intentionally excluded.

## Source structure

- `web/index.html` — website markup and styles
- `web/app.js` — interaction, gallery, navigation and inquiry form
- `web/*.svg`, `web/*.jpg`, `web/*.mp4` — graphics, video posters and demo videos
- `worker.mjs` — server routes and media delivery
- `build.mjs` — worker bundler
- `drizzle/` — database schema migration
- `art.mjs`, `film.py`, `explainer.py` — original visual asset generation scripts (video regeneration requires Python, Pillow, NumPy, FFmpeg and DejaVu Sans fonts)

The videos are illustrative, silent workflow simulations, not recordings of live client systems.
