# Browser checks · 2026-12-27

This record describes one local Chrome review of the English catalog. Use the individual records in `reviews/` to decide which entries still need editorial work.

- All 288 entries opened at 320 CSS pixels with reduced motion. The browser exposed the lesson headings, the keyboard reached the source list and no page overflowed horizontally.
- The 167 adjustable diagrams responded to Home, End and reset. The image review covered all 272 paired diagrams and 115 concept paintings. The 39 Three.js studies responded at phone width. The 28 scene studies also passed a desktop check of both parameters, reset and restoring shared settings.
- Both Escape and the collapse control returned focus to the launcher in each of the 21 effect labs. The offline check opened lessons and both types of 3D study after the service worker was ready.
- An axe-core 4.10.3 check in desktop dark and phone light views covered the home page, search, lab index, inventory, sources and entries 30, 33, 108, 112, 172, 197, 219 and 268. The repeated checks found no remaining violations in those views after correcting inline link styling and the inventory landmark.

Run `npm run build` and `npm run verify:all` to repeat the site checks and the narrow-screen reader pass. The visual comparisons, 3D parameter sweep and axe inspection were additional local checks. A screen reader session is still needed for live announcement timing and order. The browser results do not certify WCAG conformance.
