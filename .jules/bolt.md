## 2025-05-15 - Environment Truncation Bottleneck
**Learning:** Tool outputs (read_file, run_in_bash_session) are strictly truncated at 1000 characters. Even using bash loops within a single tool call to read a file in chunks fails if the aggregate output exceeds the limit.
**Action:** Use separate tool calls for each small chunk (10-15 lines) when exploring large files to ensure full context is explicitly captured in the trace and avoid "guessing" logic during refactoring.
