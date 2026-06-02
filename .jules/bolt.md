## 2025-05-14 - Optimized Conversation List and Sentiment Analysis

**Learning:** Initializing React state with a `useEffect` on mount causes a redundant render cycle. Additionally, repeated string operations like `.toLowerCase()` inside a filter loop are O(N) bottlenecks that can be hoisted. Duplicated logic in components often leads to subtle bugs, like closure issues in `setTimeout` when state is cleared.

**Action:** Prefer direct state initialization from constants/mock data. Always hoist non-dependent string transformations outside of loops/memo blocks. Centralize business logic (like sentiment analysis) into utilities and capture needed state in constants before performing async operations that might outlive the current state value.
