---
description: Phase 2 (task 3 of 3) - synced clock and installable PWA
---
Goal: add the synced clock and finish the PWA.

1. Port `computeOffset` / `syncWithServer` from the v1 clock (see `legacy/`) into core with tests. Until the Phase 3 worker exists, the clock falls back to the device clock and says so.
2. PWA: manifest, icons, installable on iOS, Android and desktop. Do not add a service worker without telling me what it caches.
3. Verify layout at 360px and 1280px and run an accessibility check.
4. Run `npm run verify` and show the real output.
