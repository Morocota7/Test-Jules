# Bolt's Performance Journal

## 2025-05-15 - Redundant Initial Render cycle
**Learning:** Initializing state with empty arrays/objects and then populating them via `useEffect` with local mock data causes an unnecessary initial render cycle.
**Action:** Initialize `useState` directly with imported mock data or constants when they are available synchronously.

## 2025-05-15 - Playwright CSS Selector Parsing
**Learning:** Playwright's `query_selector_all` and similar methods fail when parsing CSS selectors containing dots in class names that represent decimals (e.g., `.gap-1.5` in Tailwind).
**Action:** Use safer selectors or escape the dots in decimal class names when using them in CSS selectors for Playwright.
