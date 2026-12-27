# Browser checks · 2026-12-27

This record describes one local Chrome review of the English catalog. Use the individual records in `reviews/` to decide which entries still need editorial work.

- All 288 entries opened at 320 CSS pixels with reduced motion. The browser exposed the lesson headings, the keyboard reached the source list and no page overflowed horizontally.
- All 254 adjustable diagrams responded to Home, End and reset at 320 and 1440 CSS pixels. The image review covered 272 paired diagrams and 288 concept paintings. All 39 article-level Three.js studies responded at both widths. The 28 scene studies also passed a desktop check of both parameters, reset and restoring shared settings.
- The 25 temple experiments cover 55 entries. At 320 and 1280 CSS pixels the three controls in each experiment produced distinct frames at their endpoints. We inspected both the camera output and the isolated signals. The display exponent in the depth lesson and the X-ray margin were adjusted and checked again. Extra checks covered focusing on a surface, changing the camera with the keyboard, restoring a shared setup, switching debug views, pausing particles, expansion and Escape, and the fallback with no WebGL.
- Both Escape and the collapse control returned focus to the launcher in each of the 21 effect labs. The offline check opened lessons and both types of 3D study and the studio's distance field after the service worker was ready.
- An axe-core 4.10.3 check in desktop dark and phone light views covered the home page, search, lab index, studio, inventory, sources and entries 30, 33, 108, 112, 172, 197, 219 and 268. The repeated checks found no remaining violations in those views after correcting inline link styling and the inventory landmark.

Run `npm run build` and `npm run verify:all` to repeat the site checks and the narrow-screen reader pass. The visual comparisons, 3D parameter sweep and axe inspection were additional local checks. A screen reader session is still needed for live announcement timing and order. The browser results do not certify WCAG conformance.
