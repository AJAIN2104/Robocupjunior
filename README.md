# RoboCup India — React/Vite Website

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (normally http://localhost:5173).

## Build

```bash
npm run build
npm run preview
```

## Replace images

All current artwork is local SVG placeholder artwork in `public/images/`.
You can replace any SVG with an approved JPG/PNG/WebP photo while keeping the same filename, or update the image path in the relevant component.

## Main files

- `src/App.jsx` — routing
- `src/index.css` — complete responsive design
- `src/components/` — reusable navigation, hero, cards, timeline and FAQ
- `src/pages/` — Home, About, Competitions, Events, Teams, Results, News, Contact
- `public/images/` — local visual assets

## Important before publishing

Replace placeholder event dates, team names, contact information and registration links with official RoboCup India information. Use only logos/photos you have permission to publish.

## Security configuration

Vercel applies the response headers in `vercel.json` on deployment. They restrict script loading to this site's origin, prevent embedding in other sites, disable browser MIME sniffing, limit referrer information and disable unused device permissions. HTTPS responses tell browsers to use HTTPS for future visits for one year (HSTS applies only to the current hostname).

The Content Security Policy permits inline styles for React and Framer Motion, but does not permit inline scripts or eval. All current images, scripts and fonts are local. External links to registration forms and maps remain usable. Embedded third-party content and Vercel's preview toolbar are blocked by this policy; review the required origins before enabling new integrations.

The contact form currently has no backend and does not transmit submissions. `form-action 'none'` blocks native form submissions. Before connecting a contact service, explicitly allow its destination and add server-side validation and abuse protection to that service.

Development and preview servers bind to `127.0.0.1` by default. Use Vercel to host the production build. Environment files and local Vercel metadata are ignored by Git; never place secrets in `VITE_` variables because they are included in the browser bundle.

Dependabot checks npm dependencies weekly. Run `npm audit` and `npm run build` before deployment. After deployment, inspect response headers on the home page, `/achievements` and a static asset; Vite's local preview does not apply `vercel.json` headers. These changes do not configure account access controls or a hosting firewall.
