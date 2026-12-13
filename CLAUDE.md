# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm start` — dev server at http://localhost:4200
- `npm run build` — production build to `dist/portfolio`
- `npm run watch` — development-config build in watch mode
- `npm test` — Karma/Jasmine unit tests (single spec: `npx ng test --include='src/app/app.component.spec.ts'`)

There is no lint script configured.

## Architecture

Single-page personal portfolio (Angular 17, standalone components, no NgModules) for theadesina.com.ng. Everything lives in one component, `AppComponent` ([app.component.ts](src/app/app.component.ts) / [.html](src/app/app.component.html)); the router is wired up but `routes` is empty, so there is no navigation between pages.

- **Portfolio list**: the `portfolios` array in `AppComponent` holds the projects (title, placeholder description, live URL). Selecting one calls `onUrlChange`, which sets `selectedUrl` through `DomSanitizer.bypassSecurityTrustResourceUrl` so the site can be shown in an iframe, and toggles a `loaded` flag on a fixed 5s timeout (not on the iframe's load event). Add or remove projects by editing that array.
- **Contact form**: a reactive form (`from_name`, `user_email`, `user_phone`, `message`) sent via EmailJS. The `emailjs` global is loaded by a script tag in [src/index.html](src/index.html), not an npm package, and is accessed as `(window as any).emailjs`. Service/template IDs (`contact_service`, `contact_form`) and the public key (`emailK`) are hard-coded in the component. `ngOnInit` also calls `emailjs.init`, so the component throws if that script fails to load.
- **SEO**: meta, Open Graph, Twitter and canonical tags are all static in `src/index.html`; they reference `og-image.jpg`/`twitter-image.jpg` at the site root.

## Styling

- Tailwind 3 (`@tailwind` directives in [src/styles.scss](src/styles.scss)) plus component SCSS. Tailwind scans only `./src/**/*.{html,js}`, so classes must appear in HTML templates, not in `.ts` files.
- `tailwind.config.js` **replaces** the default palette (`theme.colors`, not `extend`): only `primary` (#008080), `secondary` (#cfffff) and `white` (#fefefe) exist. Other color utilities such as `bg-gray-500` or `text-black` generate nothing.
- Fonts (Barlow, Edu AU VIC WA NT Pre) are loaded from Google Fonts in `index.html`; `.text-edu` in `styles.scss` applies the latter.
- Static images are in `src/assets`.
