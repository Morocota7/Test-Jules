## 2026-05-16 - Optimization of Sentiment and Rendering
**Learning:** Found multiple instances where helper functions were redefined on every render and state was initialized via useEffect instead of directly, causing extra render cycles. Also, O(N*M) lookups in sentiment analysis were consolidated.
**Action:** Always check for state initialization patterns and hoist purely functional helpers outside of React components.
