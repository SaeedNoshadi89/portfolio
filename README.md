# Saeed Noshadi — Portfolio

Personal portfolio built with **Next.js 16** (App Router), **TypeScript** and **CSS Modules**.
It is a single static page: Hero, Skills, Projects, About and Contact.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Production build (static) |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint (Next.js core-web-vitals + TypeScript rules) |
| `npm run typecheck` | TypeScript check |

## Project structure

```
app/
  layout.tsx              fonts, metadata (title, description, share image base URL)
  page.tsx                puts the sections in order
  globals.css             design tokens + shared building blocks (container, glass, btn, chip, tag)
  opengraph-image.tsx     share image for LinkedIn/X, generated at build time

data/                     ALL CONTENT LIVES HERE — edit these files to update the site
  types.ts                types for every piece of content (icon names are checked)
  profile.ts              name, role, intro, photo, links, hero stats
  skills.ts               skill tiles (with levels) + full grouped skill list
  projects.ts             project cards
  career.ts               experience, certifications, recommendations
  about.ts                story, interests, languages, learning path
  site.ts                 navigation + section headings and button labels
  index.ts                `import { ... } from "@/data"`

components/
  sections/<name>/        one folder per page section, each with its own *.module.css
    hero/                 Hero, Laptop (+ NeuralSphere, laptopScript)
    skills/               Skills (server) + SkillBar (client animation)
    projects/             Projects (server), ProjectCard, ProjectPreview drawings
    about/                About, Certifications, Testimonials
    contact/              Contact
  layout/                 Nav (client), Footer
  background/             page glow + animated dot grid (client)
  ui/                     SectionHead, Expandable ("View all" toggle, client), icons/
  hooks/                  useInView

public/                   saeed.webp (portrait), og-photo.jpg (photo for the share image)
```

### How it fits together

- **Content → components → page.** Components only read from `@/data`; nothing else holds text.
- **Server first.** Sections render on the server. Only interactive or animated parts are client
  components: `Nav`, `Expandable`, `SkillBar`, `Laptop`, `NeuralSphere`, `DotGrid`.
- **Scoped styles.** Each component has its own CSS Module, so styles can't leak between sections.
  `globals.css` holds only tokens and shared primitives.
- **Animations pause when not visible** (off screen or hidden tab) and respect "reduce motion".

## Common edits

- **Add a project:** add an object to `data/projects.ts`. Pick a `preview` drawing from `PreviewKind`.
- **Add a skill tile:** add it to a row in `data/skills.ts`. `icon` must be a `TechIconName`
  (TypeScript will tell you if it isn't). To add a new icon, add the name to `TechIconName` in
  `data/types.ts` and draw it in `components/ui/icons/TechIcon.tsx`.
- **Show a CV button:** put the file in `public/cv.pdf` and set `cv: "/cv.pdf"` in `data/profile.ts`.
- **Show an email:** set `email` in `data/profile.ts`.
- **Change the photo:** replace `public/saeed.webp` (and `public/og-photo.jpg` for the share image),
  then update `photo` size in `data/profile.ts`.

## Deploy

Deployed on Vercel. Set `SITE_URL` (e.g. `https://your-domain.com`) if you use a custom domain, so the
share image uses the right address.
