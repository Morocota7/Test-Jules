## 2025-05-15 - [Optimization Pattern: Memoization and Hoisting in List Views]
**Learning:** React list components with integrated filtering/sorting often suffer from redundant computations. In `ConversationList.tsx`, filtering through nested message arrays and performing string conversions on every render (even when only selection changed) created a measurable bottleneck. Hoisting helper functions like `getPlatformIcon` and `formatLastActivity` outside the component reduces overhead, though the primary win comes from `useMemo` and pre-calculating search terms.
**Action:** Always check list views for inline filter/sort logic and hoist non-reactive helpers.

## 2025-05-15 - [O(1) Keyword Lookups in Utility Functions]
**Learning:** Sentiment analysis or keyword tagging utilities using `Array.includes()` for lookups become linearly slower as the message size and keyword list grow.
**Action:** Use `Set` for keyword lookups to ensure $O(1)$ performance regardless of list size.

## 2025-05-15 - [Sandbox Context: Tool Output Truncation]
**Learning:** Large files (e.g., > 1000 characters) are truncated in the sandbox output for `read_file` and `cat`. This can lead to incomplete mental models of component structures.
**Action:** Use `sed -n 'start,endp'` to read large files in 25-50 line increments to ensure full visibility before planning optimizations.
