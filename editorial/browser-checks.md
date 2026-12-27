# Browser checks · 2026-12-27

This record describes local Chrome reviews of the English catalog. Use the individual records in `reviews/` to decide which entries still need editorial work.

- All 288 entries opened at 320 CSS pixels with reduced motion. The browser exposed the lesson headings, the keyboard reached the source list and no page overflowed horizontally.
- Before inline integration, all 254 then-adjustable diagrams responded to Home, End and reset at 320 and 1440 CSS pixels. The image review covered 272 paired diagrams and 288 concept paintings. All 39 article-level Three.js studies responded at both widths. The 28 scene studies also passed a desktop check of both parameters, reset and restoring shared settings.
- The 25 temple experiments cover 55 entries. At 320 and 1280 CSS pixels the three controls in each experiment produced distinct frames at their endpoints. We inspected both the camera output and the isolated signals. The display exponent in the depth lesson and the X-ray margin were adjusted and checked again. Extra checks covered focusing on a surface, changing the camera with the keyboard, restoring a shared setup, switching debug views, pausing particles, expansion and Escape, and the fallback with no WebGL.
- Both Escape and the collapse control returned focus to the launcher in each of the 21 effect labs. The offline check opened lessons and both types of 3D study and the studio's distance field after the service worker was ready.
- An axe-core 4.10.3 check in desktop dark and phone light views covered the home page, search, lab index, studio, inventory, sources and entries 30, 33, 108, 112, 172, 197, 219 and 268. The repeated checks found no remaining violations in those views after correcting inline link styling and the inventory landmark.

## Inline examples

- All 288 primary examples loaded at 320 CSS pixels. A desktop pass exercised the keyboard endpoints of 631 primary controls. The inputs in two lessons initially tested during loading were rechecked after waiting for the renderer to become ready.
- In the 55 lessons using temple passes, each of the three inputs produced distinct frames at its extremes. Comparison, isolated output and camera movement were checked in the embedded viewport. The 25 passes are shared. They are counted once each in the temple collection.
- Desktop and narrow Chrome checks included adjusting and closing the enlarged illustrations for ambient occlusion, shadow mapping and motion blur. Touch emulation dragged the divider away from both edges. Reopening the copied ambient occlusion link restored its position. The motion blur link restored the study settings.
- Keyboard spot checks covered the primary and secondary controls in entries 30, 33, 112, 140, 172 and 197. Disabling WebGL left the reading and sources available in entries 1, 30, 112 and 221. The axe check also included entry 140 in both layouts.

## Navigation and agent access

Chrome checks covered the header on the home page, a lesson and the Agents guide at 26 widths from 320 to 1600 CSS pixels. A tablet overflow and an undersized search target were corrected. The agent guide passed the same axe rules at 375 and 1440 pixels. The guide opened offline, the selector offered 288 lessons and the copied Python example retrieved Motion Blur and its live example from the running local site.

Run `npm run build` and `npm run verify:all` to repeat the site checks and the narrow-screen reader pass. The visual comparisons, 3D parameter sweep and axe inspection were additional local checks. A manual screen reader review of announcement timing and order remains optional and was not performed. The browser results do not certify WCAG conformance.

## Offline artwork and project briefs

Fresh Chrome profiles opened unvisited lessons without a network connection. All 288 illustrations decoded with the compact cache. The full artwork transfer was interrupted, resumed and checked again offline. The reader and the interactive examples remained available. The first-install cache excludes original illustrations and high-resolution effect layers. Its size excludes previously viewed or explicitly saved images.

The Agents form was exercised with no starting technique, the scout example, clearing the form and a project-specific brief. The copied Python example retrieved the selected entry, its limitations, related JSON links and original references. No project information was submitted to an external service.

## Guided experiments and diagrams

- The six paths use 31 existing interactive examples. A fresh Chrome profile loaded the steps offline, including narrow layouts at 320 CSS pixels. Checks included revealing observations with the keyboard, resuming a partial course, reaching the final challenge and confirming a course reset.
- The primary control sweep covered 631 keyboard ranges across 288 lessons. Separate frame comparisons included direct light, ambient occlusion and scout visibility in Scene, Compare and Isolate. Allow the renderer to finish after a viewport resize before comparing frames.
- A canvas leaving and returning to the viewport within one observer batch could stop rendering. After the fix, the updated mask responded to the scout controls offline in both builds. A separate 320 to 980 pixel sweep covered all 55 temple lessons offline. All 165 parameter ranges produced distinct endpoint frames. The check also exercised the comparison divider, isolated signals and camera motion. The mobile-to-desktop step check is part of `npm run verify`.
- The illustration review changed 88 paired diagrams. All 83 adjustable revisions received endpoint and reset checks in Chrome at 320 CSS pixels and at a desktop width. The individual records distinguish the visual observation from the control behavior.
- After a header correction at 390 CSS pixels, the 26-width check passed on the home page, Agents and Ambient Occlusion. The path index, frame overview, Frustum Culling and Depth Buffer steps had no axe findings in the tested desktop dark and phone light views.
