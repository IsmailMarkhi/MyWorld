# Ismail Markhi — Portfolio

Personal portfolio of Ismail Markhi, a React and Laravel web developer in Morocco.

## Website

- [Home](https://ismailmarkhi.dev/)
- [Projects](https://ismailmarkhi.dev/projects): real public repositories and available demos.
- [Skills](https://ismailmarkhi.dev/skills): core technologies and ongoing learning.
- [Services](https://ismailmarkhi.dev/services): web development services.
- [Contact](https://ismailmarkhi.dev/contact): direct contact and a local email-draft form.

The portfolio uses React Router and Vite. During production builds, React is rendered to static HTML for every public route, and the client hydrates that markup. Search engines and social crawlers can read the content and route-specific metadata without JavaScript. The generated 404 page is non-indexable. No payment or customer database integration is included.

## Local development

```bash
npm ci
npm run dev
npm run build
npm run test:seo
npm run preview
```

The build outputs `dist/index.html`, `dist/projects.html`, `dist/skills.html`, `dist/services.html`, `dist/contact.html`, and `dist/404.html`. Vercel clean URLs serve each independently. Sitemap and robots are in `public/`. Metadata is centralized in `src/seo.js`; the prerender script is `scripts/prerender.mjs`.

The FeatureShoes preview is a screenshot of the project's actual public catalog, not a mockup.
