# Ismail Markhi

A service-led website built with React Router and Vite. The home page introduces Ismail’s work, background and vision. Dedicated pages cover services, capabilities, experience, vision and contact.

## Local checks

```sh
npm ci
npm run build
npm run lint
npm run test:seo
node --test scripts/*.test.mjs
npm run preview
```

Use the full build command for deployment. It prerenders the public pages with route-specific metadata and excludes the legacy résumé and gallery images from dist. Vercel clean URLs serve the pages and redirect former project links to Services.

Service descriptions and contact topics live in `src/pages/work.js`. The contact form validates and prepares drafts locally. Webmail links include only the public recipient and topic. No forms backend or payment service is required.

## Interactive house

The home page uses a compressed original illustration and five keyboard-accessible entry points. The rooms load their interactive content when opened. The desk uses a Canvas wireframe. The lab builds prompt templates locally, the studio has a three-part storyboard, the shop has a temporary checklist, and the roof has a football tactics board. The terminal shortcut opens a local command menu and defensive coding exercise. It never runs shell commands.

The main components are in `src/components/House.jsx` and `src/components/house.css`. If the illustration changes, review the five pointer positions and the front door at phone and desktop sizes. Keep the standalone preview and sales playbook outside the production build.
