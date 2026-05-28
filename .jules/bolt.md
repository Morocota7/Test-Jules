## 2025-05-15 - Redundant Renders in ConversationList
**Learning:** Initializing state with mock data inside a `useEffect` triggers an unnecessary extra render cycle. Hoisting string transformations (like `.toLowerCase()`) outside of filter/sort loops significantly reduces CPU cycles during rapid user input (e.g., typing in a search bar).
**Action:** Always prefer direct state initialization for synchronous data and ensure heavy computations or string operations are hoisted or memoized with `useMemo`.
