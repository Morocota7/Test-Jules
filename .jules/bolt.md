## 2025-05-24 - Initializing React State Directly
**Learning:** Initializing state with existing constants in `useState` (e.g., `useState(mockData)`) prevents an extra render cycle that occurs when using `useEffect` to set state after mount. This is particularly effective for components that display static or pre-fetched data, as it ensures the first paint contains the relevant data.
**Action:** Always prefer direct state initialization over `useEffect` for data available at mount time.

## 2025-05-24 - Optimizing Filtering and Sorting in React
**Learning:** Consolidated multiple sequential array operations (`.filter().filter().sort()`) into a single pass (`.filter().sort()`) and memoized the result with `useMemo`. Hoisting string transformations (like `.toLowerCase()`) outside the loop further reduced overhead.
**Action:** When implementing search or filter logic, combine operations and use `useMemo` to prevent re-calculation on every render.
