## 2025-05-15 - [React State Initialization Optimization]
**Learning:** Initializing React state with an empty array/object and then populating it via `useEffect` causes a redundant render cycle on component mount.
**Action:** Initialize state directly with available data (like constants or mock data) to eliminate the extra initial render and improve perceived performance on mount.

## 2025-05-15 - [Consolidated Filtering Performance]
**Learning:** Multiple sequential `.filter()` operations create intermediate arrays and iterate over the collection multiple times.
**Action:** Consolidate multiple filtering conditions into a single `.filter()` pass and hoist transformations (like `.toLowerCase()`) outside the loop to reduce O(N*M) overhead.
