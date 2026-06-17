## 2025-05-15 - React State Initialization and Array Pass Optimization
**Learning:** Initializing React state using `useEffect` with synchronous data (like mock data or constants) causes an unnecessary initial render cycle where the state is empty/default. Additionally, chaining multiple `.filter()` and `.sort()` operations on every render for large lists can be expensive.
**Action:** Initialize `useState` directly with imported constants or mock data. Wrap complex filtering/sorting logic in `useMemo` and consolidate multiple array passes into a single `.filter()` loop when possible.

## 2025-05-15 - O(N) Sentiment Analysis
**Learning:** Keyword-based sentiment analysis often uses nested loops or multiple `.includes()` calls, leading to $O(N \cdot M)$ complexity.
**Action:** Use a `Set` for keyword lookups to achieve $O(1)$ lookup time and perform a single-pass loop over the text words to achieve $O(N)$ overall complexity.
