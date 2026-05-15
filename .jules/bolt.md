## 2024-05-15 - Optimizing State Initialization
**Learning:** Initializing React state directly with imported constants (e.g., mock data) in 'useState' instead of using 'useEffect' to set them after mounting avoids an unnecessary extra render cycle on mount.
**Action:** Always prefer direct initialization in 'useState' for static or mock data that is available at module level.
