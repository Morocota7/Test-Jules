## 2025-05-30 - React State Initialization & Closures in Async Ops
**Learning:** Initializing React state with mock data inside `useEffect` causes an unnecessary extra render cycle on mount. Additionally, using state variables directly inside `setTimeout` can lead to closure issues where the variable reflects a cleared or outdated state if updated before the timeout fires.
**Action:** Always initialize `useState` directly with imported constants when possible. Capture state values in local constants before starting asynchronous operations (like `setTimeout`) to ensure they refer to the correct data at execution time.

## 2025-05-30 - Optimized Single-Pass Filtering
**Learning:** Sequential `.filter().filter().sort()` calls on large lists create multiple intermediate arrays and redundant iterations.
**Action:** Consolidate multiple filtering criteria into a single `.filter()` call and hoist string transformations (like `.toLowerCase()`) outside the loop to minimize CPU cycles and memory pressure.
