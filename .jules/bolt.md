## 2025-05-14 - [Bolt's First Optimization]
**Learning:** Hoisting helper functions and pre-calculating string transformations (like .toLowerCase()) outside of loops/renders significantly reduces overhead in frequently rendered components like list views. Initializing state directly with static data instead of using useEffect avoids unnecessary re-renders.
**Action:** Always check for redundant useEffect initializations and hoist pure logic outside of React components.
