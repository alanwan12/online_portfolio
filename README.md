# Alan Wan - Portfolio

Source for my personal portfolio site: a single page with tabs for About, Story,
Projects, Honors and Career. It is built with Next.js 16, React 19 and
Tailwind CSS 4, and it supports light and dark mode.

I started from the PWW vanilla template and have changed the content and several
components since. The footer still credits the template ("Designed by Bruin
Software Engineers. Inspired by Mohit Singh"), and I'm keeping that.

## Run locally

Requires Node 20.9 or newer and [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

| Command          | What it does                       |
| ---------------- | ---------------------------------- |
| `pnpm dev`       | Start the dev server               |
| `pnpm build`     | Production build                   |
| `pnpm start`     | Serve the production build         |
| `pnpm lint`      | ESLint                             |
| `pnpm typecheck` | TypeScript check without emitting  |

GitHub Actions runs lint, typecheck and build on every push to `main` and on pull
requests (`.github/workflows/ci.yml`).

## Editing the content

Everything on the page comes from [`config/portfolio.ts`](config/portfolio.ts):
bio, tech stack, the "Story So Far" timeline, projects, honors and career notes.
Components in `components/` only render that data.

- Text supports `**bold**` and `[[spaced letters]]`. In `techStackProse`, `{{Tool}}`
  becomes a tech chip.
- Each project has a `status` label such as `Completed`, `Playable`, `Prototype`,
  `In development`, `Unfinished experiments` or `Coursework`. Projects marked
  `Coursework` are grouped under a collapsible section on the Projects tab.
- Tech chips get their icons from `lib/tech-icons.ts`. A tool with no icon still
  renders as a plain chip.
- Images live in `public/img/`.

### Content rule

The site only describes work as it actually stands. Work in progress is labeled in
progress, and planned work is labeled planned. Nothing prospective is presented as
done.

### Adding a resume button

Put a PDF in `public/` and set `social.resume` in `config/portfolio.ts` to its path,
for example `"/Alan-Wan-Resume.pdf"`. Check the PDF for personal details such as a
phone number first, since the file will be public.

## Structure

```
app/          Next.js app router: layout (metadata, theme script), page, styles, font
components/   Bio, TechStack, Experience, Projects, Honors, Career, tabs, header, footer
config/       portfolio.ts, the single source of content
lib/          tech icon lookup
public/img/   project screenshots and headshot
```

Link straight to a tab with `/#story`, `/#projects`, `/#honors` or `/#career`.
The section tabs support arrow keys, Home and End.

## Deploy on Vercel

Push to GitHub, import the repo at [vercel.com/new](https://vercel.com/new), keep the
default Next.js settings and deploy. The font is self-hosted, so builds never need
Google Fonts.
