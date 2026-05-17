## 2026-05-17 - Avoiding extra render cycles in ConversationList
**Learning:** Initializing state with `useState(mockData)` instead of using `useEffect` to set it after mount avoids an unnecessary extra render cycle. This is particularly valuable for core UI components like `ConversationList` that are central to the user experience.
**Action:** Always check if initial data is available at mount time (e.g. from constants or local storage) and initialize state directly.
