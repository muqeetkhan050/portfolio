# Muqeet — portfolio + blog

A fast static portfolio with a Markdown blog, built with [Astro](https://astro.build). No database, no server — it builds to plain HTML in `dist/`.

## Run it locally

```bash
npm install
npm run dev      # http://localhost:4321
```

## Edit your content

| What | Where |
| --- | --- |
| Name, bio, socials, projects, experience, videos | `src/data/site.ts` |
| Blog posts | `src/content/blog/*.md` |
| Colours & fonts | `src/styles/global.css` |
| Home page layout | `src/pages/index.astro` |

### Write a blog post

Create `src/content/blog/my-post.md`:

```md
---
title: My post title
description: One sentence shown in the list and in search results.
date: 2026-12-01
tags: [React, AI]
draft: false        # true hides it from the site
---

Write in normal Markdown here.
```

The file name becomes the URL: `/blog/my-post/`. Put images in `public/images/` and link them as `/images/name.png`.

## Deploy

**GitHub Pages (included):** push to `main`, then in the repo go to *Settings → Pages → Source: GitHub Actions*. The workflow in `.github/workflows/deploy.yml` builds and publishes on every push.

**Vercel / Netlify / Cloudflare Pages:** import the repo. Build command `npm run build`, output folder `dist`. Set the `SITE` environment variable to your final URL (e.g. `https://muqeet.dev`) so the RSS feed and sitemap use it.

## TODO before going live

- [ ] Add GitHub and LinkedIn URLs in `src/data/site.ts`
- [ ] Add live/code links for each project
- [ ] Add reel thumbnails (`poster`) and clips (`src`) for the video cards
- [ ] Replace the starter blog posts with your own
