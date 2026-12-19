# Appana Madhav Nandhi Vardhan — Portfolio

Personal engineering portfolio. React, Vite, TypeScript, Tailwind CSS, and Motion.

## Install

```bash
npm install
```

## Run locally

```bash
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The static site is written to `dist/`.

## Update content

Most copy lives in `src/data/`:

- `site.ts` — name, headline, email, GitHub, LinkedIn, location, resume path
- `projects.ts` — selected work
- `explorations.ts` — Engineering Lab entries
- `physical.ts` — physical-world section, feedback-loop scenarios, and the NodeMCU experiment
- `systems.ts` — Linux profile, network flows, delivery pipeline, tools explored, engineering stack layers
- `skills.ts` — toolkit groups
- `experience.ts` — internship timeline
- `education.ts` — education, coursework, achievements

Replace `public/profile.jpg` to change the portrait. Replace `public/favicon.svg` to change the icon. The downloadable resume is `public/Appana_Madhav_Nandhi_Vardhan_Resume.pdf`, generated from `scripts/resume.html`.

## Add a project

1. Add an object to the `projects` array in `src/data/projects.ts`.
2. Keep claims tied to evidence. Do not add unverified metrics.
3. Include a GitHub URL only if the repository is public.

## Profile links

Edit `src/data/site.ts`. Contact uses a real `mailto:` link. There is no fake contact form.

## Deploy

Build the site and host the `dist/` folder on any static host such as GitHub Pages, Netlify, or Cloudflare Pages.

## Private notes

`portfolio-research.md` is a private research inventory. Do not publish it with the site.
