## 2026-05-31 - ConversationList Optimization
**Learning:** Hoisting helper functions and initializing state directly with mock data in `useState` instead of `useEffect` significantly reduces unnecessary render cycles on mount.
**Action:** Always prefer direct state initialization for static/local data and hoist non-reactive logic outside of components.
