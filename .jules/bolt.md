## 2025-05-23 - State Initialization Pattern
**Learning:** Initializing React state using `useEffect` with synchronous data (like mock data) causes an unnecessary second render cycle.
**Action:** Always initialize `useState` directly with the data or a lazy initializer function if the data is available synchronously.

## 2025-05-23 - Efficient Keyword Matching
**Learning:** Array-based keyword matching (e.g., `words.filter(w => keywords.includes(w))`) has $O(N \times M)$ complexity.
**Action:** Use `Set` for keywords to achieve $O(1)$ lookups, reducing overall complexity to $O(N)$ for a single-pass scan.
