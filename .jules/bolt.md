## 2025-10-24 - [Sentiment Analysis Optimization]
**Learning:** Consolidating duplicated logic from components into centralized utilities allows applying uniform performance optimizations (like using `Set` for O(1) lookups) across the entire application. Also, capturing state in local constants before `setTimeout` avoids closure-related bugs when state changes rapidly.
**Action:** Always check for duplicated logic in components and move them to `@/utils` before optimizing. Use local captures for state used in async callbacks.
