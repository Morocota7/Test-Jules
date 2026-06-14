## 2025-05-14 - Redundant Render Cycles in State Initialization
**Learning:** Initializing state with `useState<T>([])` and then updating it in `useEffect` with mock data causes an extra render cycle.
**Action:** Initialize state directly with imported constants or mock data in `useState` when available to eliminate the initial empty state render.

## 2025-05-14 - Algorithmic Efficiency in Utilities
**Learning:** Sequential `.filter().filter().sort()` operations on arrays create intermediate allocations and multiple passes.
**Action:** Consolidate filtering logic into a single pass and use `useMemo` to cache results, especially when string transformations (like `.toLowerCase()`) are involved.
