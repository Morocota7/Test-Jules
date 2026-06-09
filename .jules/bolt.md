## 2026-06-09 - Closure bug in async state updates
**Learning:** When using async operations like `setTimeout` or API calls that depend on a component's state, clearing that state (e.g., `setMessage("")`) before the async callback executes will result in the callback seeing the empty/cleared state if it's not captured in a local constant first.
**Action:** Always capture the necessary state in a local constant (e.g., `const currentMessage = message`) before triggering state updates that might clear or change it, especially if an async operation follows.

## 2026-06-09 - Single-pass filtering and hoisting in React lists
**Learning:** Large lists in React can become a bottleneck if filtered and sorted on every render. Chaining multiple `.filter()` calls creates intermediate arrays.
**Action:** Use `useMemo` for list processing. Hoist string transformations like `.toLowerCase()` outside the loop. Consolidate multiple filters into a single `.filter()` pass or a single loop to minimize allocations and iterations.
