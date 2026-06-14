# Catalog — Product Explorer

A small single-page app that fetches live product data from the
[Fake Store API](https://fakestoreapi.com/), then lets you search and
filter it in real time. Built with React, TypeScript, and Tailwind CSS.

## Features

- **Live data fetching** — products are loaded on mount via `useEffect`
  and the native `fetch` API.
- **Real-time search** — type in the search bar and the grid filters by
  product title as you type (debounced, see notes below).
- **Category tabs** — categories are derived from the fetched data, with
  an animated underline that tracks the active tab.
- **Loading state** — skeleton cards mimic the product grid layout while
  data is in flight, so there's no layout jump once it arrives.
- **Error handling** — a friendly "Something went wrong" state with a
  **Try again** button that re-runs the fetch.
- **Empty state** — "No results found" with a one-click "Clear search &
  filters" action when a search/category combo has no matches.
- **Fully responsive** — 1 column on mobile, 2 on tablet, 3–4 on desktop.

## Tech stack

| Tool | Why |
| --- | --- |
| **React 19 + TypeScript** | Type-safe components and props, fewer runtime surprises. |
| **Vite** | Fast dev server and build. |
| **Tailwind CSS v4** | Utility-first styling via the new `@tailwindcss/vite` plugin — no separate config file, theme tokens (colors, fonts) live in `src/index.css`. |
| **lucide-react** | Lightweight icon set (search, star, alert, etc.). |
| **ESLint** | Catches issues and enforces consistent code. |

## Getting started

```bash
npm install
npm run dev       # starts the dev server (http://localhost:5173)
npm run build     # type-checks and builds for production
npm run preview   # serves the production build locally
npm run lint      # runs ESLint
```

## Project structure

```
src/
├── components/
│   ├── Button/            # Reusable button (primary/outline/ghost)
│   ├── CategoryTabs/       # Category filter with animated indicator
│   ├── EmptyState/         # "No results found" message
│   ├── ErrorMessage/       # "Something went wrong" + retry
│   ├── Header/             # Sticky header (title + search bar)
│   ├── LoadingSpinner/      # Small spinner used inside buttons
│   ├── ProductCard/         # Product card + skeleton placeholder
│   ├── ProductGrid/         # Responsive grid, switches card/skeleton
│   ├── RatingStars/         # Star rating display
│   └── SearchBar/           # Controlled search input with clear button
├── hooks/
│   ├── useDebounce.ts       # Debounces a fast-changing value
│   └── useProducts.ts       # Fetch + loading/error/retry state
├── types/
│   └── product.ts           # Product type returned by the API
├── App.tsx                  # Page composition + filtering logic
├── main.tsx
└── index.css                 # Tailwind import + design tokens
```

## How filtering is optimized

The "Pro Challenge" asks the search/filter logic not to cause unnecessary
re-renders of the whole list. This app handles that in three ways:

1. **Debounced search input** — `useDebounce` delays updating the value
   used for filtering until 300ms after the user stops typing, so the
   filter doesn't run on every keystroke.
2. **`useMemo` for derived data** — both the category list and the
   filtered product array are computed with `useMemo`, so they're only
   recalculated when `products`, the debounced search term, or the
   active category actually change.
3. **`React.memo` on `ProductCard`** — each card only re-renders if its
   own `product` prop changes, so re-renders from unrelated state updates
   (like typing in the search box before the debounce fires) don't
   cascade into the grid.

## Challenges & solutions

- **Category list without a second request** — the Fake Store API has a
  separate `/products/categories` endpoint, but since the full product
  list is already fetched, categories are derived from it with
  `useMemo` (`new Set(products.map(p => p.category))`). One less request,
  always in sync with the data actually shown.
- **Animated tab indicator** — rather than hardcoding pixel positions,
  the active tab's position and width are measured via `getBoundingClientRect`
  in a `useEffect`, so the underline lines up correctly at any screen size
  or label length, and re-measures on window resize.
- **Avoiding a layout jump on load** — instead of a single centered
  spinner, `ProductGrid` renders 8 skeleton cards in the same grid layout
  used for real cards, so the page doesn't "pop" once data arrives.
- **Aborting stale requests** — `useProducts` uses an `AbortController` to
  cancel the in-flight fetch if the component unmounts or a retry is
  triggered before the previous request finishes.

## Possible next steps

- Add a product detail view (route per product).
- Persist search/filter state in the URL so it's shareable.
- Add sort options (price, rating).
