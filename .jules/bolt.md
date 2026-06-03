## 2025-05-15 - Redundant useEffect and Re-renders in List Components
**Learning:** Initializing state with `useEffect` (e.g., `useEffect(() => setConversations(mockData), [])`) causes a redundant initial render with empty state followed by a second render with data.
**Action:** Always initialize state directly in `useState` if the data is available at mount time (e.g., `const [conversations] = useState(mockConversations)`).

## 2025-05-15 - O(N*M) Sentiment Analysis Bottleneck
**Learning:** Using `.filter().includes()` for keyword matching in a loop results in O(N*M) complexity.
**Action:** Use a `Set` for keywords to achieve O(1) lookups and use a single pass over the tokenized text to reach O(N) complexity.

## 2025-05-15 - Closure Issues in Async Component Logic
**Learning:** Referencing state variables inside `setTimeout` or async callbacks can lead to "stale" values or processing empty strings if the state was cleared immediately after triggering the async action.
**Action:** Capture the required state in a local constant (e.g., `const currentMessage = message`) before performing any state updates or async operations.
