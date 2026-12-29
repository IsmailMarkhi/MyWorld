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

## Walking tour

Enter through the main button or the front door. On PC, use WASD to move, drag to look around, or use the arrow keys to move and turn. Press E to open a room activity. On touchscreens, move with the left stick and swipe across the scene with a second finger. The Rooms menu jumps to any space. Escape closes the active panel or exits the tour.

The WebGL 2 module under `src/walk/` loads only on entry. It builds the geometry and texture atlas locally, resizes for the screen, reduces resolution during slow motion frames, and stops drawing while idle or hidden. The original pins and an activity list keep all five rooms accessible without WebGL. Run `node --test scripts/walk.test.mjs` after editing the floor plan.
