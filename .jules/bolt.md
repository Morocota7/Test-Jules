# Bolt's Performance Journal

This journal tracks critical performance learnings, bottlenecks, and optimizations within the Exito Chatbot codebase.

## 2025-05-15 - Initial Performance Profiling
**Learning:** Found several components with unoptimized rendering and duplicated logic.
- `ConversationList` performs multiple filters and a sort on every render without memoization.
- `ChatView` duplicates sentiment analysis logic and has a potential closure bug in `setTimeout`.
- `analyzeSentiment` utility uses $O(N \cdot M)$ complexity which can be improved to $O(N)$ with Sets.
**Action:** Implement memoization, hoist static helpers, and optimize utility algorithms to improve responsiveness.
