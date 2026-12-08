# Submission the-block — Hsieh

View the demo: https://chrishsieh.com/the-block/

## How to Run

See [How to run locally](README.md#how-to-run-locally) in the README.

## Time Spent

- 1 hour on initial setup. Most of that time went to GitHub Pages; I wanted the demo easy to view: https://chrishsieh.com/the-block/
- 45 minutes to 1 hour creating a simple prototype to play with.
- ~1 hour using the prototype hands-on to think through the design and the different requirements.
- ~2–3 hours building the application, in this order:
  - Shareable nav/header
  - Vehicle cards (inventory page)
  - Inventory page (reusing the vehicle card components)
  - A call to action on the inventory page that leads into the bid flow
  - Bid flow
  - Bids view
  - Inventory search

## Assumptions and Scope

- Added a simple GitHub Pages flow so the demo is easy to share: https://chrishsieh.com/the-block/
- The bid flow is limited. It shows a working happy path.
- No loading states or error states.
- Included grid and list views for browsing inventory, to improve the experience on different screen sizes.
- No end-to-end tests, but I would likely add Playwright.

## Stack

- **Frontend:** React 19, TypeScript, Vite, React Router
- **Tests:** Vitest, Testing Library, jsdom
- **Backend/Data:** [`data/vehicles.json`](data/vehicles.json), generated with `npm run generate:vehicles`

## What I Built

I built what I believe is a good starting point for the frontend of OPENLANE's vehicle inventory browsing and buyer bidding experience.

My process was to scaffold a basic UI with React and Vite, then work with AI to create an initial proof of concept I could play with. Once I set up the basics and got hands-on, I switched back to designing the experience and created a flow in Figma: [`docs/DesignFrames.pdf`](docs/DesignFrames.pdf)

<details><summary>Example design</summary><img alt="Example design" src="docs/ExDesign.png" /></details>

Once the design was in place, I built dynamic cards for the inventory. Much of that was reusable on the details page. After the read-only portions were complete, I built the bid flow on top of them.

Main views:

1. **Vehicle inventory.** A wall of vehicles the user can search and select.
2. **Vehicle details.** After selecting a vehicle, the user sees more detail on a standalone page rendered from that vehicle's info.
3. **Bid flow.** When bidding is open, the user can start a dedicated flow to place a bid.
   1. Bid amount
   2. Review
   3. Confirmation
4. **Active bids.** After placing one or more bids, the user can return to this page to see their current bids.

## Notable Decisions

### MUI Component Library

I chose [MUI](https://mui.com/) so I could use pre-built UI components. The most important reason was the theme provider: it keeps components across the site consistent, and the look is defined in one place (`src/theme.ts`).

It limits fine-grained control and adds bundle size, but MUI is longstanding in the community and robust enough for this implementation.

### Bid Flow Setup

I put the bid flow on its own pages, rather than a selector on the details or inventory page, for a few reasons. In a real-world application, some of this logic has to happen in lockstep, and the transactions are non-trivial. Separate steps for placing a bid make that easier to build by isolating the transaction-related actions. A clear interface for the purchase-like portion also felt clearer for the user. It is essentially a checkout flow, similar to many e-commerce experiences, and I kept it easy to go back and see the vehicle's details.

### Inventory Grid and Card

The inventory screen has two ways to view listings: grid and list.

The app also needs to work on mobile, so I wanted smaller cards. Each vehicle still has a lot of information, and on desktop I wanted a view the user can scroll through. The toggle supports both.

### Zustand State Management

I try to avoid adding state at all costs (stateless components are easier to test), but I added Zustand for a few simple things, such as recording the bids in a session. I chose it because the API is familiar and easy to use, and it could grow with the state. In a production application we would definitely need state. Zustand could possibly suffice, but I would also think hard about authentication, user profiles and permissions, and more advanced actions such as setting bids ahead of time or subscribing to real-time updates on existing auctions.

## Testing

1. Standard tests for utility files (date formatting, currency transforms, and so on).
2. React Testing Library tests for what renders after different actions.
3. I would like to add something like Playwright for end-to-end tests across browsers, and across mobile and desktop views, covering the full flow.
4. I would also recommend failure states and tests, such as a bid that does not go through or a page that fails to load, with graceful handling.

## What I'd Do With More Time

- See items 3 and 4 above. Add Playwright.
- Performance tests and fallback behavior.
- Clean up `src/util/*` and test those files further. They are static utilities and should be organized more carefully.
- The experience could go much further. A few features I thought about:
  - Favorites
  - A profile page
  - Alerts and notifications for auctions the buyer is involved in
  - Error pages
  - Loading states
- Spend more time on the tsconfig, and add Prettier so formatting stays consistent.
- Reorganize the react components and pages. You can see how I started with the Vehicle Card component. Keeping the related parts together and isolating their interactions. 
- I could work on the styling forever to make it perfect. There's some colors and pages that don't feel right. Many things need to be examined to make the best use of screen real estate.
