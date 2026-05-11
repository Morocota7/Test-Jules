## 2025-05-14 - Direct state initialization vs useEffect
**Learning:** Initializing React state with data from an imported constant inside `useEffect` causes an unnecessary extra render cycle.
**Action:** Initialize state directly in `useState(constant)` to ensure the first render already has the data.

## 2025-05-14 - Memoization of filtered lists
**Learning:** Complex filtering and sorting (especially with nested loops) in the render body execute on every re-render, even when unrelated props or state change.
**Action:** Use `useMemo` to wrap expensive list operations and ensure they only run when their actual dependencies change.
