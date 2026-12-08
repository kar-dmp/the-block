# Submission Template

View the Demo Site Here:  https://chrishsieh.com/the-block/

# [the-block Hsieh]

## How to Run

See [How to run locally](README.md#how-to-run-locally) in the README.

## Time Spent
- 1 Hour spent on initial setup (majority of time playing with gh-pages, I wanted the demo easily viewable: https://chrishsieh.com/the-block/)
- 45mins - 1 Hour Spent on creating a simple prototype to play with.
- ~1 Hour spent using prototype to think through the design, hands-on, and different requirements.
- ~2-3 Hours Building application. Here is the order I built things:
    - Shareable Nav/Header
    - Vehicle Cards (Inventory Page)
    - Inventory Page (re-using Vehicle Card Components)
    - Creating a CTA on Inventory Page to walk through Bid flow with Bid specific screens.
    - Bid Flow
    - Bids view
    - Inventory Search
    

<!-- Roughly how much time you spent and how you approached the time box. -->
ß
## Assumptions and Scope
<!-- What you intentionally included, skipped, or simplified. -->
- Added simple gh-pages flow for ease of sharing demo. https://chrishsieh.com/the-block/
- Bid flow is limited. It shows an example of a working happy path.
- No Loading states, or error states. 
- Included multiple views for browsing inventory (grid, list), in attempt for better experience on different platforms.
- No E2E tests, but I'd likely add playwright. 

## Stack
- **Frontend:** React 19, TypeScript, Vite, React Router
- **Tests:** Vitest, Testing Library, jsdom
- **Backend/Data:** [`data/vehicles.json`](data/vehicles.json), generated from `npm run generate:vehicles` 

## What I Built
<!-- A brief description of your project and your approach. -->
I built what I believe is a good starting point for the frontend portion of OPENLANE's vehicle inventory browsing and buyer bidding experience.

My process was scaffolding a basic UI project using React and Vite, then working with AI to create an initial POC for me to personally play with. Once I setup the basics and got hands on, I then switched back to designing the experience and created a flow in Figma: [`docs/DesignFrames.pdf`](docs/DesignFrames.pdf)

<details><summary>Example design</summary><img alt="Example design" src="docs/ExDesign.png" /></details>

Once the design was created, I wanted to build dynamic cards to display for the inventory, much of which was re-usable for the Details page. After the read-only portions were complete I built out the bid flow on top of it.

List of Main Views
1. Vehicle Inventory - A 'wall' display with multiple vehicles, where a user can search and select one.
2. Vehicle Details Page - Upon selection of a vehicle, a user can see more detailed information on a standalone page dynamically rendered based off the vehicles info.
3. Bid Flow - If allowed, a user may select to start a dedicated flow to place a bid. 
    1. Bid Amount selection.
    2. Review.
    3. Confirmation.
4. Active Bids Page - After placing one or more bids, a user can refer back to this page to view a list of their current bids.


## Notable Decisions
<!-- What choices did you make and why? What tradeoffs did you consider? -->
### MUI Component Library
I chose [`MUI`](https://mui.com/) as a dependency so I could leverage pre-built UI components. The most important reason I chose it was for the theme provider - to help ensure the different components across the site had the same look and feel and I could define it in a core location (`src/theme.ts`).
It does limit overarching control and creates a larger bundle, but MUI has a longstanding in the community and I knew it would be robust enough for this implementation. 

### Bid Flow Setup
I placed the Bid Flow into it's own dedicated pages (versus having a selector integrated onto the details or inventory page) for a few different reasons: In a realworld application there is some logic that needs to happen in lock-step and the transactions are non-trivial. Having the different steps to officially place a bid eases development by isolating the transaction related actions. Also, it felt like having a clean interface for a 'purchase' type portion would help the user. It is essentially a checkout page/flow similar to many ecommerce experiences, but I ensured it was easy to navigate back to see the vehicle's details.

### Inventory Grid and Card
I setup the Inventory screen to have two possible ways of viewing the listings: Grid view and list view. 
Knowing we are also building for mobile, I knew that we would want smaller form factor cards, but given the abundance of info each vehicle has I also wanted a way for a user to scroll on the desktop experience. Having the toggle supports both. 

### Zustand State Management
I try to avoid adding state at all costs (stateless components are easier to test!), but I added Zustand to handle a few simple things such as recording a session's existing bids. I chose it because it's a familiar API that's easy to use, and if the state grew I could adapt it. If this was a production application we would definetely need state, and Zustand could possible suffice, but I would begin to heavily consider things such as authentication, user profile and permissions, then advanced actions such as setting bids ahead of time or subscribing for real-time updates on exisiting auctions. 


## Testing
1. Standard test cases for utility type files (date formatting, currency transforms etc.)
2. I also added react testing library to test different renders appearing for different actions.
3. I would like to integrate something such as playwright for E2E tests, test different browsers, mobile and desktop view, and the full flow.
4. I would also highly reccomend adding fail states and tests, such as a bid not processing, or failing to load some information and graceful handling. 

## What I'd Do With More Time
<!-- What would you add, improve, or change? -->
- See 3 & 4 above on the tests. Add Playwright.
- I'd like to see some performance tests and fallback behavior.
- I'd cleanup under `src/util/*` and test the files further. They are static utility files, but can be and should be further organized.
- You could take the experience very far, additional features I thought of were:
    - Adding favorites.
    - Profile Page.
    - Alerting and notifications for updates on auctions currently involved with.
    - Error Pages.
    - Loading States.
- Would update the nav bar more to try and very fine tune. E.g. Consider having an entirely seperate component for mobile / desktop breakpoints. It is core to the expereience. 
- More tinkering with the tsconfig, also I'd add prettier for ensuring synced formatting.

<!-- At a minimum, we want to see:

- Inventory browsing and search
- A clear vehicle detail experience
- A bid flow with updated visible state
- A usable experience on desktop and mobile
- A repo we can clone and run by following your README -->

<!-- ## Stretch Ideas

These are optional. Only do them if the basics are solid.

- We care more about judgment than about any specific extra feature.
- If you go beyond the basics, focus on improvements that make the buyer experience clearer, more useful, or more trustworthy.
- That could show up in product decisions, UX details, implementation quality, or any other thoughtful extension that fits the timebox. -->
