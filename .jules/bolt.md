## 2025-05-14 - Redundant Render and Filter Logic in ConversationList
**Learning:** Initializing state with `useEffect` causes an extra render cycle on mount. Additionally, performing complex array operations (filter + sort) directly in the render body causes them to run on every re-render, even when unrelated state (like selecting an item) changes.
**Action:** Initialize state directly with data constants where possible. Use `useMemo` for derived lists like `filteredConversations`, and hoist constant helper functions outside the component to prevent re-creation.

## 2025-05-14 - Sub-optimal Sentiment Analysis Complexity
**Learning:** Duplicated O(N * M) logic for sentiment analysis was found across the codebase. Using `Array.includes()` inside a filter loop results in quadratic complexity relative to the number of keywords.
**Action:** Centralize utility logic. Use `Set` for O(1) keyword lookups and a single-pass loop to achieve O(N) complexity. Use regex `/\W+/` for better tokenization of natural language.
