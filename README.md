# Strickland HVAC Company — Website Concept

A mobile-ready website concept for **Strickland HVAC Company Inc.** in Savannah, Georgia. It organizes service information around the problems homeowners commonly need help solving.

## Highlights

- Problem picker that routes visitors toward relevant service information
- Heating and cooling service overview, trust content, and FAQs
- Booking/contact section, call-to-action, and compact mobile contact dock
- Responsive React components designed for desktop and mobile screens

This is a website project, not a dispatch or booking system. Review service-area details, contact links, testimonials, licensing statements, and all customer-facing copy before a production launch.

## Run locally

Requires Node.js and npm.

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`. Build with `npm run build`; preview the build with `npm run preview`.

## Where to look

- `src/components/` — hero, services, problem picker, booking, and FAQ sections
- `src/App.tsx` — page composition
- `src/index.css` — global styles

Use `.env.example` as a reference for runtime configuration. Store real API keys in the host’s secret manager, not in Git.