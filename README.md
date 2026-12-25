# Portfolio

The website of Tudor Caseru. It is a static site: [Astro](https://astro.build) turns the Markdown files and images in this repo into plain HTML, and any static host can serve the result. There is no server, database or login.

## Run it

You need Node.js 22.23.4 or newer and pnpm.

```sh
pnpm install
pnpm dev       # http://localhost:4321, updates as you edit
pnpm build     # type-checks, then writes the site to dist/
pnpm preview   # serves dist/
```

The first build resizes every image and takes about half a minute. Later builds reuse the results and take a few seconds.

## Edit the content

Each project is a folder in `src/content/projects`. The folder name is the address, so `insekt` becomes `/project/insekt/`. Inside is an `index.md` and its screenshots:

```yaml
---
title: "A map of Denmark’s insect hotels"
client: "Landbrugslotteriet"
summary: "One or two sentences for the tile and the top of the page."
order: 2                # position on the home page and in the list
wide: true              # optional: fills a whole row on the home page
noun: "insect hotels"   # optional: adds it to the sentence on the home page
field: "#f6bd3a"        # background colour
ink: "#12403d"          # text colour on that background
tech: ["C#", Umbraco]   # also builds the index on the projects page
cover: { src: ./desktop-1.webp, alt: "What the screenshot shows" }
mobile: { src: ./mobile-1.webp, alt: "What the screenshot shows" }
screens:                # optional: rows of further screenshots
  - - { src: ./desktop-2.webp, alt: "…" }
    - { src: ./mobile-2.webp, alt: "…" }
---

The write-up, in Markdown.
```

`pnpm build` stops with an explanation if a field is missing or an image cannot be found. Crop browser and system bars out of screenshots before adding them. Tiles that are not `wide` pair up, so keep an even number of them between wide ones.

Contact details and the site's default colours are in `src/lib/site.ts`. The image shown in link previews of the home page is `public/og.png`.

## Publish

**GitHub Pages:** in the repo settings, open Pages and set the source to "GitHub Actions". Every push to `main` then builds and publishes the site through `.github/workflows/deploy.yml`. To use your own domain, enter it on the same settings page and point its DNS at GitHub.

**Cloudflare Pages, Netlify, Vercel or similar:** connect the repo, set the build command to `pnpm build` and the output folder to `dist`. Set `SITE_URL` to the site's address if it is not `https://www.tudor-dev.com`.

**Anything else:** run `pnpm build` and upload `dist/`.

## The previous version

Until December 2026 this was a Next.js app on an ASP.NET Core API with PostgreSQL, Docker and nginx on a VPS. That code is in the git history, last present on `main` at commit `f99b68e`.
