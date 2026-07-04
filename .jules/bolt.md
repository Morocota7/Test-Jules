## 2024-07-04 - Initial Optimization of ConversationList
**Learning:** Initializing state with mock data directly in `useState` prevents an unnecessary first render with empty state that is immediately overwritten by `useEffect`.
**Action:** Always check if initial state can be derived or imported statically before resorting to `useEffect` for initialization.
