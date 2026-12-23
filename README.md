# Mohamed Mahasuf Wazeed, portfolio

The source for https://masuu-portfolio.vercel.app. It is a static Next.js site: `npm run build` writes plain files to `out/`, and there is no server or database.

## Run it

```sh
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build      # writes out/
```

## Where things are

| Path | What it holds |
| --- | --- |
| `app/data.ts` | Projects, experience, training and skills. Most content edits happen here. |
| `app/site.ts` | Name, site address, email, résumé file and profile links. |
| `app/stage/` | The particle portrait and the shapes it turns into (raw WebGL, no library). |
| `app/components/` | Header, project index, circuit, skills, contact form. |
| `app/work/[slug]/` | The page each project gets. |
| `app/styles/` | One stylesheet per area. Colours and type sizes are at the top of `base.css`. |
| `assets/` | Source files that are not published. |

## Add a project

1. Add an entry to `projects` in `app/data.ts`. The `Project` type at the top of the file lists the fields. The project's page, its index row, the counts and the sitemap all follow from that entry.
2. Put a screenshot in `public/shots/` and set `shot` to its path.
3. Use the same spelling in `stack` as in `skillGroups`, so the project appears as proof under each skill.

Only projects with a `question` appear in the scrolling opening section. Each of those needs a shape: write a function in `app/stage/shapes.ts` and add it to `makers` at the end of that file, in the same order as the projects. Give it a matching number in `swing` in `app/stage/Stage.tsx`, which sets how far the shape turns.

## Source files

- `public/portrait-points.webp` is a 720 × 900 grayscale copy of `assets/portrait-source.webp`. The particles read their positions and brightness from it.
- `public/shots/agent.webp`, `eco.webp` and `care.webp` are captures of the mock screens in `assets/previews/`.
- `public/og.jpg` is the image shown when the site is shared. It is a 1200 × 630 capture of the opening section.

## Contact form

The form opens a filled-in draft in the visitor's own email app. Nothing is sent or stored by the site.
