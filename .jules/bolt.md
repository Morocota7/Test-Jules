## 2025-05-15 - [Optimization] Redundant mount-time re-renders in ConversationList
**Learning:** Initializing state with an empty array and immediately populating it via `useEffect` causes an unnecessary initial render with empty data.
**Action:** Initialize state directly with available data (like `mockConversations`) in `useState` to save one full render cycle on mount.

## 2025-05-15 - [Optimization] Inefficient list filtering in React components
**Learning:** Multiple sequential `.filter()` calls and repeated `.toLowerCase()` transformations inside loops increase O(N) overhead during user interaction.
**Action:** Consolidate filtering logic into a single `.filter()` pass and hoist string transformations outside the loop. Use `useMemo` to prevent re-computation on unrelated re-renders.
