# Portfolio — Vadim Cebanu

React + Vite + TypeScript.

```bash
npm install
npm run dev      # development, http://localhost:5173
npm run build    # production build in dist/
```

## Docker

```bash
docker compose up -d --build   # http://localhost:8080
docker compose down            # stop
```

## Where to edit

- All personal information (profile, contact, links, legal data, skills, projects, certificates): `src/data/portfolio.ts`
- Sections: `src/components/`, one folder each; `effects/` = rain, cursor, sounds; `shared/` = parts used in several places
- Colors and shared styles: `src/index.css`
- Styles of each component: the `.css` file next to its `.tsx`
- Page title and description: `index.html`

## Still to fill in (in `src/data/portfolio.ts`)

- Empty fields: CV, address for the Impressum (`legal`), verify links
