## 2026-05-13 - [Sentiment Analysis Optimization]
**Learning:** Found duplicated sentiment analysis logic in `ChatView.tsx` and `sentiment.ts`, both using $O(N \times M)$ complexity with `Array.includes` inside `filter`. Centralizing and using `Set` for $O(1)$ lookups improves both maintainability and performance.
**Action:** Always check for duplicated logic in components that could be hoisted to `utils`, and prefer `Set` or `Map` for keyword/ID lookups to ensure $O(N)$ overall complexity.
