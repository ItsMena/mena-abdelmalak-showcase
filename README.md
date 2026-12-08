# Mena Abdelmalak · Portfolio

My personal site: who I am, what I've built, and projects you can try in the browser.

**Stack:** React 18 · TypeScript · Vite · Redux Toolkit (for the demos) · deployed to GitHub Pages.

## Run it

```bash
npm install
npm run dev
```

## Editing the site

All the copy lives in **`src/site/content.ts`**. Anything set to `null` shows up as a
dashed placeholder, so it's obvious what's still missing.

| To add | Do this |
|---|---|
| Headshot | Put `public/headshot.jpg` in, set `profile.photo = 'headshot.jpg'` |
| Résumé button | Put `public/resume.pdf` in, set `profile.resume = 'resume.pdf'` |
| Airbnb photos | Put images in `public/airbnb/`, list them in `hosting.photos` |
| Airbnb stats / review / link | Fill in `hosting.stats`, `hosting.quote`, `hosting.listingUrl` |
| A new project card | Add an entry to `projects` |
| A new interactive demo | Build a page in `src/pages/`, register it in `ROUTES` in `src/App.tsx`, and point the project's `href` at `#/projects/<slug>` |

## Projects

- **Depletions Grid** (`#/projects/depletions-grid`): optimistic edits, batched saves,
  and failure/retry on Redux Toolkit, with live API traffic and source shown beside it.
  Write-up: [docs/depletions-grid.md](docs/depletions-grid.md).

## Layout

```
src/
  App.tsx            # tiny hash router: home vs. project pages
  site/
    content.ts       # ← all the words on the site
    Home.tsx         # portfolio sections (intro, about, experience, projects, …)
    site.css
    components/      # Placeholder, Reveal (scroll-in animation)
  pages/
    DepletionsPage.tsx
  api/ store/ components/ types/ data/   # the Depletions Grid demo
```

## Deploying

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main`.
One-time setup: repo **Settings → Pages → Source: GitHub Actions**.
