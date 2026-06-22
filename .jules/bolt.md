## 2025-05-14 - Optimized and Centralized Sentiment Analysis
**Learning:** Found duplicate sentiment analysis logic in `ChatView.tsx` that was less efficient ((N \cdot M)$) than the utility in `src/utils/sentiment.ts`. Centralizing logic not only improves maintainability but allows for single-point performance tuning.
**Action:** Always check `src/utils` for existing implementations before assuming a component-level helper is the only one. Hoist keyword Sets and use single-pass loops for keyword matching.
