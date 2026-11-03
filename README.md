# Dev-Ashy — Portfolio

Personal portfolio for Ashraf Abdul Razak (Dev-Ashy), founder of Dev-Ashy Limited.

Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · Framer Motion · lucide-react.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
```

## Checks

```bash
npx tsc --noEmit   # types
npm run build      # production build
```

## Structure

```
src/
  app/
    layout.tsx     # fonts, metadata, skip link
    page.tsx       # page composition
    globals.css    # design tokens (@theme) + base/components
  components/
    site-nav.tsx   # sticky nav + mobile menu
    reveal.tsx     # scroll reveal, respects prefers-reduced-motion
    contact-form.tsx # builds a mailto: message
  lib/content.ts   # projects, services, pricing, stack
```

## Editing content

Projects, services, pricing, and the stack ticker all live in `src/lib/content.ts`.
Colors, type, and radii live in the `@theme` block in `src/app/globals.css`.

## Deploy

Deployed on Vercel: https://portfolio-fawn-three-26.vercel.app

```bash
vercel --prod
```
