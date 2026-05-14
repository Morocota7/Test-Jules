## 2026-05-14 - Prevent Redundant Renders with Direct State Initialization
**Learning:** Initializing state with `useEffect` after mount causes an unnecessary extra render cycle. For static or mock data, initializing `useState` directly is more efficient.
**Action:** Always initialize `useState` directly with imported constants or mock data when possible, instead of using `useEffect` to set them after the first render.
## 2026-05-14 - Centralizing and Optimizing Utility Logic
**Learning:** Duplicated local logic (like sentiment analysis) often misses performance optimizations. Centralizing it allows applying optimizations like `Set` lookups and single-pass loops globally.
**Action:** Audit components for duplicated logic and move to centralized utilities in `src/utils` with (N)$ or better complexity.
