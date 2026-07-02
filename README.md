# CarDekhoAI

An AI-assisted car recommendation tool. Users describe what they're looking for (or tap a suggestion chip), and the app searches a dataset of 50 cars and ranks the 4 that best match their preferences. Users can refine their filters at any point to get a new set of recommendations.

**Live demo:** https://car-dekho-ai-eta.vercel.app/

## What I built and why

The core idea is simple: instead of making users scroll through filters and listings, let them describe what they want in plain terms and get a ranked shortlist immediately. Users can type a free-form preference or start from a suggestion chip, and the app ranks cars from the dataset based on how well each one fits what was asked for. From there, they can adjust their preferences and get a fresh set of results, save cars they like, and compare options side by side.

## What I deliberately cut

Given the time constraints, I kept the scope focused on the core recommendation flow and left out anything that would need real backend infrastructure — user accounts, persistent storage, and a production-grade database. Those are called out below as next steps rather than gaps I missed.

## Tech stack

- **Next.js** — chosen because it gives both frontend and API routes in one project, which kept things simple for a solo, time-boxed build.
- **Mock JSON dataset** — used in place of a real database to avoid setup overhead and keep the focus on the recommendation logic and UX within the time available.

## Working with AI tools

I used AI tools throughout the build, but in different ways at different stages:

- **Brainstorming:** Talked through the approach with AI first to align on scope and structure before writing any code.
- **Implementation:** Once the plan was set, I delegated most of the actual coding to AI — it wrote the bulk of the implementation and often suggested more than one way to approach a feature.
- **Iteration:** After testing the app myself, I found UX issues and improvements I wanted, described them back to the AI, reviewed its proposed approach, and then had it implement the fix.

AI was most useful for turning a described plan into working code quickly, and for offering alternative implementations I could choose between.

### Where it got in the way

One bug took a few rounds to get right: navigating from the Compare or Saved tab back to Browse would land on `/results` without any query parameters, so the page rendered empty. The AI's first fix stored the last search URL in session storage and read it back on navbar load — but that read happened before the URL had actually been saved, so it still failed. I pointed out that the URL needed to be read from session storage at the moment the Browse tab was clicked, not on page load, and that fixed it. It was a useful reminder that AI-suggested fixes still need to be reasoned through, not just applied.

## With another 4 hours

- Replace the mock JSON with a real database, and add persistence so users can save a shortlist of cars.
- Add authentication so preferences and saved cars are tied to a user.
- Polish the visual design, particularly the car cards.
- Explore a vector DB for semantic search, instead of the current preference-based ranking.
- Detailed suggestion chips.
- Try few more AI models that better extracts the filters from the user input.
