# Yosef Nibrete — Portfolio

A single-page designer portfolio built with React, Vite and Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in /dist
npm run preview  # preview the production build
```

## Edit your content

All text, links and projects live in **`src/data/content.js`**. Components never contain copy.

- `designer.whatsapp` must be digits only with the country code (e.g. `251931511015`).
- Project images are Unsplash placeholders. Replace each `image` with your own mockups
  (put files in `public/` and use `/your-file.jpg`).
- `about`, `experience` and `stats` are placeholder text. Replace them with your real details.

## Light / dark theme

Colors are semantic tokens (`bg`, `surface`, `fg`, `muted`, `line`, `accent`, `panel`) defined once in
`src/index.css`, with a dark override under `:root[data-theme="dark"]`.

- First visit follows the visitor's system setting; the navbar toggle saves their choice.
- A tiny inline script in `index.html` applies the theme before first paint, so there is no flash.
- To change the palette, edit the variables in `src/index.css`. No component changes needed.
