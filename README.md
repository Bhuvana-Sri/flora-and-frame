# Flora & Frame

A React single-page app for Flora & Frame — flowers and keepsakes, crafted with love.

## Run locally

```bash
yarn
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build for production

```bash
yarn build
```

Output goes to `dist/`. Serve that folder with any static host (e.g. `npx serve dist` or deploy to Vercel/Netlify).

## Project structure

- `public/` — static assets (logo, dried.jpg, custom.jpg)
- `src/` — React app
  - `components/` — Header, Hero, Services, Our Story, Contact
  - `App.jsx` — landing page composition
  - `index.css` — global styles

## Tech

- [Vite](https://vitejs.dev/) + [React](https://react.dev/)
