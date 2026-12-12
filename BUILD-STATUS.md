# BUILD-STATUS

- Last run: 2026-12-12T20:30Z (07:29 Melbourne, so MANUAL_TESTING_OK=false)
- Sessions reviewed: session list only (titles/summaries). Transcript tools (mcp__ccd_session_mgmt__*) and event listing were unavailable, so details of "Security review of Backbonz apps" (2026-12-12) were not readable.
- What was done: cloned repo; build passes; lint errors 21 -> 14 (removed unused imports/vars, node globals for api/).
- Next up:
  1. Fix 14 remaining lint errors (set-state-in-effect in admin pages/useCountdown/DocumentViewer, refs-during-render in DocumentViewer, react-refresh export warnings)
  2. Re-read the security review session output and apply its findings
  3. Code-split main chunk (>500 kB)
  4. Confirm .env.production contents are public-only VITE_* values
- Blockers: no session transcript access; no CLAUDE.md in repo; no tests defined.
