## 2025-05-15 - State Initialization and Memoization in List Components
**Learning:** Initializing React state via `useEffect` with static or imported mock data causes an unnecessary extra render cycle. Hoisting helpers and memoizing derived list data significantly reduces CPU usage during frequent interactions like searching.
**Action:** Always initialize state directly if the data is available at mount time, and use `useMemo` for any list filtering/sorting logic that depends on search inputs.
