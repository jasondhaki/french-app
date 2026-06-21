# French Learning App — A1 + A2

A self-contained French learning web app covering CEFR levels A1 and A2.  
No backend. All progress stored in `localStorage`.

## Running locally

```bash
npm install
npm run dev
# → http://localhost:5173
```

## Building for production

```bash
npm run build
# output → dist/
```

## Deploying

The `dist/` folder is a static build — drop it on any host:

- **Netlify** — drag-and-drop the `dist/` folder in the Netlify UI, or use `netlify deploy --dir dist`
- **Vercel** — `vercel --prod` (auto-detects Vite)
- **GitHub Pages** — push `dist/` contents to the `gh-pages` branch

> If deploying to a sub-path (e.g. `username.github.io/french-app`), set `base` in `vite.config.ts`:
> ```ts
> export default defineConfig({ base: '/french-app/', plugins: [react()] })
> ```

## What's inside

| Route | Page |
|-------|------|
| `/` | Dashboard — level cards with progress bars |
| `/level/:id` | Level overview — modules with completion badges |
| `/level/:id/module/:id` | Module page — grammar, examples, vocab, exercises |
| `/level/:id/module/:id/quiz` | Module quiz — MCQ + fill, ≥70% to pass |
| `/vocab` | Global vocab review — flip cards, filter by level/status |
| `/settings` | Reset progress |
