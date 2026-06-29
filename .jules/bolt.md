# Bolt Performance Journal

## 2026-06-29 - Avoiding Redundant Initial Renders
**Learning:** Initializing state with an empty array and then using `useEffect` to load mock data causes an unnecessary second render cycle.
**Action:** In this codebase's pilot phase where mock data is synchronous, prefer direct state initialization in `useState` to improve perceived and actual component mount performance.
