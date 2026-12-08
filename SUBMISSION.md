# Submission Template

View the Demo Site Here:  https://chrishsieh.com/the-block/

# [the-block Hsieh]

## How to Run

See [How to run locally](README.md#how-to-run-locally) in the README.

## Time Spent
- 1 Hour spent on initial setup (majority of time playing with gh-pages, I wanted the demo easily viewable: https://chrishsieh.com/the-block/)
- 45mins - 1 Hour Spent on creating a simple prototype to play with.
- ~1 Hour spent using prototype to think through the design, hands-on, and different requirements.
- ~2 Hours Building application. Here is the order I built things:
    - Shareable Nav/Header
    - Vehicle Cards (Inventory Page)
    - Inventory Page (re-using Vehicle Card Components)
    - Creating a CTA on Inventory Page to walk through Bid flow:
        - Bid specific screen to isolate from too much info on Details page.
        - 

<!-- Roughly how much time you spent and how you approached the time box. -->

## Assumptions and Scope

What you intentionally included, skipped, or simplified.

## Stack
- **Frontend:** React 19, TypeScript, Vite, React Router
- **Tests:** Vitest, Testing Library, jsdom
- **Backend/Data:** [`data/vehicles.json`](data/vehicles.json), generated from `npm run generate:vehicles` 

## What I Built

A brief description of your project and your approach.

## Notable Decisions

<!-- What choices did you make and why? What tradeoffs did you consider? -->

## Testing

<!-- What you tested and how. -->

## What I'd Do With More Time

<!-- What would you add, improve, or change? -->


### Personal Notes
1. Scafforld basic project
    - Project must have ability to: Build, Test, Deploy
2. Outline the UI components based off the data
    - Vehicle Card
        - Vehicle Card Summary
        - Vehicle Card Media
3. Static Search to query data
    - TODO filter function
    - ability to hit enter on your search, then lists results in relevance
4. Details Page
5. Bid Flow
    - User cannot bid until auction starts


At a minimum, we want to see:

- Inventory browsing and search
- A clear vehicle detail experience
- A bid flow with updated visible state
- A usable experience on desktop and mobile
- A repo we can clone and run by following your README

## Stretch Ideas

These are optional. Only do them if the basics are solid.

- We care more about judgment than about any specific extra feature.
- If you go beyond the basics, focus on improvements that make the buyer experience clearer, more useful, or more trustworthy.
- That could show up in product decisions, UX details, implementation quality, or any other thoughtful extension that fits the timebox.
