## 2026-05-21 - Optimized and Consolidated Sentiment Analysis
**Learning:** Found redundant local implementations of sentiment analysis in components (ChatView.tsx) that used less efficient array filtering. Consolidating into a centralized utility with Set-based lookups improves both performance (O(N) instead of O(N*M)) and maintainability.
**Action:** Always check for local re-implementations of core logic in components and move them to optimized utilities. Use Sets for keyword lookups to ensure O(1) membership checks.
