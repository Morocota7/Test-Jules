## 2025-05-23 - Conversation List and Sentiment Utility Optimization
**Learning:** React components that perform multi-pass filtering and sorting on every render can cause frame drops as data grows. Hoisting helper functions and state initialization prevents redundant work. Algorithmic complexity in utility functions like sentiment analysis can be improved from O(N*M) to O(N) using Sets for keyword lookups.
**Action:** Use `useMemo` for derived lists, hoist static helpers, and leverage HashSets (ES6 `Set`) for efficient keyword matching.
