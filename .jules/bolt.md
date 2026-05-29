## 2025-05-15 - [React state initialization]
**Learning:** Initializing React state with an empty array `[]` and then using `useEffect` to populate it from mock data causes an unnecessary mount-time re-render.
**Action:** Initialize `useState` directly with the imported constants/mock data when they are available at module level.

## 2025-05-15 - [Sentiment analysis complexity]
**Learning:** Using `Array.includes()` inside a loop over text words results in O(N*M) complexity (N words, M keywords).
**Action:** Convert keywords to a `Set` to achieve O(1) lookups and O(N) overall complexity.

## 2025-05-15 - [Search filtering optimization]
**Learning:** Performing `.toLowerCase()` on the search term inside a `.filter()` loop is redundant.
**Action:** Hoist string transformations outside of loops or use `useMemo` to cache derived lists.
