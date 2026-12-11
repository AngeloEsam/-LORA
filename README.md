# elora-bags
React + Vite + TypeScript + Tailwind + React Three Fiber + Motion.

    npm install
    npm run dev
    npm run build && npm run preview

## Rebrand for a new client
1. `src/config/brand.config.ts`: name, colors, copy, images, Instagram URL/handle, WhatsApp number, order message.
2. `src/data/products.ts`: products (name, price, category, badge, image).
3. `public/images/**`: swap images (keep the file names, or update the config).
   Images wider than 900px need an `-800.webp` sibling and an entry in `src/lib/imageVariants.ts`
   (see "Image variants").
4. `index.html`: title, description, og tags, `theme-color`; set an absolute `og:image` and canonical URL after deploy.
5. `public/favicon.svg`.

## Hero 3D
By default the hero floats the photo on a WebGL plane. For a real model, put `handbag.glb`
in `public/models/` and set `hero.model` to `"/models/handbag.glb"`. Use an uncompressed or Meshopt GLB
(Draco's CDN decoder is disabled on purpose). Mobile / low-power / reduced-motion always get the static image.

## Image variants
Keep a small copy beside every large image: `name.webp` (<=1600px) and `name-800.webp`.
Register the large file in `src/lib/imageVariants.ts` as `"/images/x/name.webp": <full width>`.

## Before delivering to a client
See `docs/QA.md`.
