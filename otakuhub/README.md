# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Deploying to GitHub Pages

This project is configured to build into the `docs/` folder so it can be served by GitHub Pages.

Steps:

1. Run `npm run build` (or `npm run predeploy`).
2. Commit and push the `docs/` folder to your repository.
3. In your GitHub repo settings, under Pages, set the source to the `docs/` folder on the `main` branch.

Notes:

- The Vite `base` option is set to `/otakuHub/` so assets resolve correctly when the site is served from `https://<your-user>.github.io/otakuHub/`.
- If your repository name is different, update `vite.config.js`'s `base` accordingly.
