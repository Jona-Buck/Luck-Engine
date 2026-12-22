# Platform adapters

Keep the core game independent from platform SDKs. Add one adapter per platform only when preparing a real submission.

Suggested future files:
- `poki.js`
- `crazygames.js`

Do not load both SDKs into the local development build. Never make platform SDK availability a requirement for the core game to start.
