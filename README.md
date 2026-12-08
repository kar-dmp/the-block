# The Block
Prototype for an OPENLANE vehicle auction.

## View the Demo
View the Demo Site Here:  https://chrishsieh.com/the-block/

## How to run locally

Use Node 26. 

```bash
npm install
npm run dev
```

Open [http://localhost:5173/the-block/](http://localhost:5173/the-block/). The app is served under `/the-block/` so asset paths match the GitHub Pages deploy at `https://chrishsieh.com/the-block/`.

| Command | What it does |
|---|---|
| `npm run dev` | Start the dev server on port 5173 |
| `npm start` | Same as `npm run dev` |
| `npm test` | Run the Vitest suite once |
| `npm run build` | Typecheck with TypeScript and write the production build to `dist/` |
| `npm run preview` | Serve `dist/` at [http://localhost:4173/the-block/](http://localhost:4173/the-block/) |
| `npm run generate:vehicles` | Regenerate [`data/vehicles.json`](data/vehicles.json) |

## Build

The app is TypeScript. `npm run build` runs `tsc -b` to typecheck the project, then Vite bundles it and writes the production site to `dist/` (HTML, JS, CSS, and source maps), with asset paths rooted at `/the-block/`.

A push to `master` runs that same build in GitHub Actions and publishes the `dist/` folder to GitHub Pages.


## Additional Info
See project description, decisions, and more at [`SUBMISSION.md`](SUBMISSION.md).
The original challenge brief is in [`docs/Original_README.md`](docs/Original_README.md).
