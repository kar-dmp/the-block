# The Block
Description prototype for an OPENLANE vehicle auction.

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
| `npm run build` | Typecheck and write the production build to `dist/` |
| `npm run preview` | Serve `dist/` at [http://localhost:4173/the-block/](http://localhost:4173/the-block/) |

## Stack

- **Frontend:** React 19, TypeScript, Vite, React Router
- **Tests:** Vitest, Testing Library, jsdom
- **Data:** [`data/vehicles.json`](data/vehicles.json), imported at build time
- **Backend:** none

## Routes

| Path | Page |
|---|---|
| `/the-block/` | Inventory list |
| `/the-block/vehicles/:id` | Vehicle detail |
| `/the-block/bids` | Bids |

Navigation is the header links for Inventory and Bids, plus each vehicle row.

## Current scope

This is the project scaffold.

- Inventory lists every vehicle with year, make, model, trim, city, and current bid.
- A vehicle page shows trim, lot, selling dealership, current bid, location, and odometer.
- The bids page is a placeholder. Placing a bid does not update state yet.
- Search, photos, condition, and damage notes are not on screen yet.

The original challenge brief is in [`docs/Original_README.md`](docs/Original_README.md).
