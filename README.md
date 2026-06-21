# Nishkarsh Singh — Portfolio

Personal portfolio for **Nishkarsh Singh, Java Backend Developer**. Built with Next.js 16 App Router, Tailwind v4, Framer Motion, and Lenis smooth scroll.

## Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion 12 |
| Smooth scroll | Lenis |
| Lint | ESLint (next config) |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
app/
  layout.tsx        # Root layout — fonts, Lenis, global providers
  page.tsx          # Single-page entry — section composition
  globals.css       # CSS custom properties incl. --accent color

components/         # One file per section / UI primitive
lib/
  data.ts           # All portfolio copy lives here — edit content here only

public/
  resume.pdf        # Replace with your real resume
```

## Customising Content

All text, projects, experience, and contact links live in **`lib/data.ts`**. No component hardcodes copy. Fields to fill in:

- `contact.email`
- `contact.github`
- `contact.linkedin`
- Drop your real PDF at `public/resume.pdf`

To change the accent color, edit `--accent` in `app/globals.css`.

## Sections

1. **Hero** — name, role, tagline
2. **About** — bio paragraphs + focus areas + scrolling tech marquee
3. **Stats** — four architecture highlights
4. **Work** — sticky storytelling carousel across three backend projects
5. **Experience** — timeline entry for Technum Opus
6. **Contact** — links to email, GitHub, LinkedIn, and resume download

## Scripts

```bash
npm run dev      # Development server
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint
```

## License

Private — not open source.
