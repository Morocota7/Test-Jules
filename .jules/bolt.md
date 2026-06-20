## 2025-05-14 - Redundant Renders via Post-Mount State Initialization
**Learning:** Initializing state with an empty array/object and then immediately populating it via `useEffect` on mount causes a redundant second render cycle. In React 18+ and particularly in performance-sensitive components like long lists, this is an unnecessary bottleneck.
**Action:** Always prefer direct state initialization (e.g., `useState(initialData)`) when the data is available at the module level or can be derived synchronously from props, bypassing the initial empty-state render.
