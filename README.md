# Good Life Keys — Landing Page Concept

A new creative direction for the Good Life Keys landing page (local East Bay cash home buyer).

## Run

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to /dist
npm run preview  # serve the build
```

Stack: React 19 + Vite, plain CSS (one stylesheet per component). No other dependencies.

## Structure

- `src/data/content.js`: all copy, contact details and image references in one place
- `src/index.css`: design tokens (colour, type, spacing), buttons, reveal animations
- `src/components/`: one component per section, each with its own CSS

## Before going live

- **Offer form** (`Offer.jsx`) validates and shows a thank-you state, but does not send data yet. Connect `onSubmit` to the CRM or form endpoint.
- **Social links** point to the Instagram and Facebook home pages, as on the previous site. Replace them with the real profile URLs.
- **Testimonials**: there were no genuine reviews to use, so the "Our word" section shows the brand's promises instead. Add real reviews there when they are available.
- **Photography** is hot-linked from Unsplash. Swap in licensed or local photography for production.
