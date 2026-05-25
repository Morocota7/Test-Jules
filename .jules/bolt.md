## 2025-05-25 - React State Initialization Optimization
**Learning:** Initializing state from constants/mock data inside `useEffect` (on mount) triggers an unnecessary second render cycle.
**Action:** Directly initialize `useState` with imported constants to ensure the first render has the correct data.

## 2025-05-25 - Algorithmic Sentiment Analysis
**Learning:** Local duplicated logic for sentiment analysis using array `includes` in a loop resulted in O(N * K) complexity.
**Action:** Centralize utility logic and use `Set` for O(1) lookups to achieve O(N) performance.
