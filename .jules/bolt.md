## 2025-05-14 - [ConversationList Optimization]
**Learning:** Initializing state with mock data directly in `useState` avoids an unnecessary extra render cycle that occurs when using `useEffect` to set state after mount.
**Action:** Always prefer direct state initialization for static or readily available data.
