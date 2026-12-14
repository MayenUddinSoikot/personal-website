# mayenuddin.com

Personal website built with [Astro](https://astro.build), hosted on GitHub Pages.

- Edit content: `src/data/site.js`
- Blog posts: `src/content/blog/*.md` (file name = URL)
- Photos: `public/photos/` · CV: `public/cv.pdf`
- Pick the look with `style` in `src/data/site.js`: `coastal`, `soc` or `clean`

Publishing: GitHub Pages serves the `gh-pages` branch, which holds the built site (`npm run build`, then copy `dist/` plus an empty `.nojekyll` file to `gh-pages`). An Actions workflow can replace this once Actions are available on the account.

Local preview: `npm install` then `npm run dev`.
