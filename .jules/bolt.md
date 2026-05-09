## 2025-05-15 - Unnecessary Initial Renders in ConversationList
**Learning:** Using `useEffect` to set state from constants on mount causes a redundant render cycle (initial render with `[]`, then update to `mockConversations`). This increases TTI and causes visual layout shifts.
**Action:** Initialize `useState` directly with imported constants or computed values for immediate rendering.
