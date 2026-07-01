## 2025-07-01 - ConversationList Performance Optimization
**Learning:** Initializing state with `useEffect` causes a redundant render cycle (Initial -> Render with empty state -> useEffect -> Render with data).
**Action:** Initialize state directly with data in `useState` when possible to avoid the extra render. Combined with `useMemo` for filtering and hoisting helper functions, it significantly reduces the component's overhead during re-renders.
