# INVYTRA — Official Website (`invytra.in`)

**Tagline:** Build a Brighter Tomorrow  
**Motto:** Learn · Create · Celebrate

Official multi-page website for **INVYTRA** across its three divisions and products:

- **01 · Learn — Invytra Learning** (`/learning`): Live 1:1 online tutoring, STEM & coding mentorship, and personalized academic support.
- **02 · Create — Invytra Projects** (`/projects`): Custom websites, full-stack web & mobile applications, and structured software engineering builds.
- **03 · Celebrate — Invytra Events** (`/events`): Bespoke digital invitations, celebration websites, and real-time guest RSVP hubs.
- **Our Work & Products** (`/work`): Includes **Azhumathi Mayam** (`azhumathimayam.invytra.in`), an educational web product built by Invytra.

## Local Development

```bash
npm install
npm run dev
```

On Windows environments where Turbopack worker sockets are restricted (`EACCES 127.0.0.1`), run with webpack:

```bash
npx next dev --webpack
```

## Production Build

```bash
npx next build --webpack
npm run start
```
