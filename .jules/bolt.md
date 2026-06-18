# Bolt's Performance Journal

## 2025-05-15 - Redundant render cycle from useEffect state initialization
**Learning:** Initializing React state with an empty array/null and immediately populating it via `useEffect` with local mock data or constants causes an unnecessary second render cycle on mount.
**Action:** Initialize state directly with the constant/mock data in `useState(INITIAL_DATA)` when the data is available synchronously.

## 2025-05-15 - Component-level static data allocation
**Learning:** Defining static arrays, data objects, or JSX icon arrays inside a component body causes them to be re-allocated on every single render. This increases memory pressure and can trigger unnecessary re-renders of children if passed as props.
**Action:** Hoist all static data, configuration objects, and helper functions that don't depend on component state or props to the module level.
