## 2025-05-15 - Optimizing for Spanish character matching in Playwright tests
**Learning:** Frontend verification scripts using Playwright must account for Spanish accented characters (e.g., 'María' vs 'Maria') in mock data to avoid false negative search results.
**Action:** Always verify the exact character representation in mock data before writing search-related verification steps.

## 2025-05-15 - React List Optimization with useMemo
**Learning:** In components like `ConversationList.tsx` that perform filtering, searching, and sorting in a single chain, re-calculating the entire list on every render (including parent updates) causes measurable UI lag as the list grows.
**Action:** Always memoize derived lists with `useMemo` and hoist static helper functions outside the component to minimize the work performed during the render cycle.
