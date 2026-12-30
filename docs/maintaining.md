# Maintaining the workshop

## Edit an entry

1. Find its stable ID in `content/topics.json`. The English name determines the slug. The optional search field and legacy routes support earlier bookmarks and searches. Keep existing public paths stable. Use the next unused integer when adding a term to any topic. ID order controls previous and next links. Do not assign a legacy route to a new topic.
2. Update the matching line in `content/art.txt`, `world.txt`, `lighting.txt`, `effects.txt`, `pipeline.txt` or `audio.txt`. The pipe-separated fields are ID, comma-separated aliases, introduction, example, limitation, space-separated related IDs and explanation. Keep each entry on one line. The catalog generator validates identity and related links. Add the substantive lesson in `content/chapters/<slug>.md`. Use plain text with level-two headings and blank lines between paragraphs. The same content feeds the HTML and term JSON. Inline Markdown, scripts and HTML are not interpreted.
3. Link a reading in `content/sources.json`. Use a direct public HTTPS link, publisher or author, recognizable title and the relevant IDs. Explain the exact evidence and any version limits in your pull request. Confirm that redirects still lead to the intended work. Supply at least two distinct sources and two lesson sections per entry. The required `guide` string on a reading identifies the useful section or experiment for all linked entries.
4. Illustrate the distinction in the relevant module under `src/illustrations/`. The paired views take a normalized parameter. Only authored geometry and static text belong in the SVG builder. Never interpolate issue content, query strings or other untrusted text. Interactive scenes live in `src/Lab.tsx` and `src/demos.ts`. The original material and scene studies use `src/surfaces.ts` and `src/worlds/lessons.ts`. Verify both controls at their extremes, keyboard reset and a round trip through Copy link. Keep the text and illustration useful without WebGL.
5. Add any supporting WebP study to `public/studies/` under its numeric ID. Provide a visual description in a studies JSON file and credit the asset in `public/credits.txt`. Strip metadata. Keep source captures and drafts outside version control.
6. Run `npm run build` and `npm run verify` with Chrome installed. Review both themes and mobile widths. Use the copy-link control to share numeric settings. It omits bookmarks, theme, elapsed time and exploration history. A shared primary example opens with the saved controls in the lesson.

The ruins are original geometry. To regenerate the six render pairs from the repository root, create a local `.work` folder, run `blender -b -t 0 -P tools/ruins.py -- final` with Blender 5 and then `node tools/images.mjs`.

Production HTML includes only the lesson for its URL. The offline fallback contains all lessons. Keep `src/main.tsx`, the Vite catalog transform and `tools/publish.tsx` in sync when changing the lesson format.

## Encyclopedia comparisons

Each term has a primary experiment in `#playground` and `/studio/#lesson=<id>`. Start in `src/practice/catalog.ts`. The ID maps to two named configurations, a feature to inspect, a question, two proposed answers and feedback. Keep the correct answer first in the data. The reader sees both orders across the catalog. Albedo also exposes the third compass configuration shared with Learn. The publisher checks the number, range and step of each parameter and exports stable links, controls, method, observation and a named answer key under `practice` in the term JSON.

For a specialized replacement, resolve its controls and URL key in `src/practice/modes.ts` and mount its actual view in `Example.tsx`. Preserve historical temple URLs. The four drawing studies run without WebGL. Albedo can switch between labeled recorded views when WebGL is unavailable. For other GPU experiments, check the fallback separately from the rendered comparison. Run `npm run verify:all` after changing the shared reader.

Record the observed causal comparison as `practice`. This criterion tracks article prose, setups, question, shared comparison controls and the relevant renderer. It applies to every entry, including ones with no temple or compact study. Keep the narrower renderer reviews independent. Review each setup with the camera fixed, check its shared link offline, and try the checkpoint from the keyboard. A correct URL or a changed frame alone cannot establish that the lesson works.

## Learning paths

Edit `src/learning.ts` to connect a practical question to a sequence of existing lessons. Keep each course slug stable. Pick a cover by study ID. Use a lesson ID only once per course. Describe the decision at this stage, an experiment using controls the reader can actually see, and the result to look for. End the course with a new problem that combines those observations. Verify control names, ranges and limits against the live examples.

Pair each step with an authored lesson in `src/learn/`. The chosen URL in `lessons.ts` must belong to that term. Give the reader an observation to predict, two or more setups that isolate the decision, a question with an explanation and a concrete reading task. Check the actual Learn renderer. For example, the material path uses its own compass lab, even when the article has a temple experiment. End each course with a working experiment in `Finale.tsx` and a worked solution in `projects.ts`.

After changing a preset, its order, the camera or renderer, build and run `npm run capture:learn -- 35` using Chrome. Substitute the affected IDs or omit them for all steps. Inspect the resulting WebP strips in `public/learn/`. They are captures of our own renderers at the preset values, in button order, with reduced motion. Build again to include them in the offline cache. Test the live setups, a copied link offline, keyboard controls, reset and the recorded views with WebGL disabled. Record the observed distinction and limitations under `learning` separately from the article review. The inventory tracks lesson data, rendering dependencies and recordings. The path API exposes the controls, method and runnable URLs under each stage’s `experiment`.

The home page, `/learn/`, course overviews and individual steps use the same records. The publisher builds a static page for each step, using the course and term slugs, and exports `api/paths.json` for agents. The service worker caches the path index. Completion is explicit. The browser stores completed term IDs per course, so reordering steps preserves progress. Check direct navigation, skipping steps, resuming, resetting a single path and opening an unvisited step offline. Test the course shelf, a small study and an embedded studio pass at phone and desktop sizes.

## Inline examples

Every term opens with a working example in `#playground`. The top-level build checks this contract. On wide screens the experiment stays beside the reading column. At smaller sizes the article stacks and provides a shortcut back to the controls. Keep the written explanation and diagram available with WebGL disabled. To check a deep link, change the controls, copy the article link and open it in a fresh tab. Also try `/studio/#lesson=221` and follow the link back to the article.

Use the shared `Example` (article and studio) and `GuidedLab` (Learn) templates. Both use `useLessonPanel` to pin the experiment only when it fits below the header. Check a short window and expand any details. The document should scroll all the way through the controls without a second scrollbar. Keep zoom tools outside the image.

For orbit studies, `model` and `orbit` describe one setup. Either group may be omitted at its defaults. In Channel Packing, follow `#orbit=4,0,100` after selecting Metalness. Expect a diagonal roughness stripe at 58%. Then follow `#model=3,60`. Expect nine dots at the default camera and the Metalness button pressed. Compare with fresh loads, Back and Forward. Changing a separate diagram must leave the selected setup intact.

Use `src/labs/registry.ts` to find the domain for a new study. Declare two bounded axes, an observation and a method in the domain's `index.ts`. Implement the matching ID in its `render.ts` or a dedicated module. Only the selected domain renderer is loaded. The runtime rebuilds the scene on parameter changes, reuses it for camera changes and owns resource disposal. Make a prediction the reader can test. Label simplified vendor and engine examples as models of specific behavior. Check for meaningful pixel differences at both extremes, then judge the actual result. A changed image alone says nothing about accuracy.

For the Alpha-to-Coverage study, read the status line first: **GPU resolve** means the selected MSAA sample count was rendered and resolved by WebGL2, while **Simulated resolve** means that count is unsupported or the GPU path is unavailable, so both views use the CPU model. Sweep **Leaf shift** across one pixel and compare 2×, 4× and 8×: the cutoff side should pop at alpha 0.5, while alpha-to-coverage changes in sample-sized steps. The dots predict how many samples survive, not the GPU's exact coverage mask.

`Bench` also mounts the original material and scene studies. When the main example is a temple pass, a related compact study can remain as a secondary exercise. The effect lab tab is independent. Use `Enlarge` on the diagram to check labels and keyboard controls at both sizes. Closing it must preserve the illustration settings.

## Real-time studio

The temple is original Blender geometry. Regenerate `public/art/temple.glb` with `blender --background --factory-startup --python-exit-code 1 --python tools/export-temple.py` using Blender 5.2. Preserve the part names used by the depth, material and selection passes. Transparent sparks are generated on the GPU. The environment lighting uses Three.js RoomEnvironment. No external model or image host is involved.

Register a stable experiment key with its lesson IDs and three control ranges in `src/temple/experiments.ts` or one of its domain modules. Keep the corresponding GLSL and its teaching description together. The renderer owns the shared scene, depth textures, targets and cleanup. Update its scene cache key when controls change a geometry pass. Avoid adding Three.js imports to modules that run in the article bundle. Use `/studio/#distance` as a short link. Share setup includes view, divider, camera and numeric parameters. The particle clock stays local.

When several lessons share a pass, use `src/temple/guidance.ts` to frame each distinct question and set the opening view and control values. Keep unrelated variables fixed. For example, `/studio/#lens?topic=228` starts with curvature at zero to isolate color separation. Check that the article, the studio, Reset and the term API agree. An explicit saved setup overrides the starting values. The build checks that each initial setup survives serialization and parsing. Give a technique a separate pass when it needs different scene data or a different comparison.

The catalog and the registry expose `engineLab` for lessons with an embedded temple experiment. The term API gives the studio URL, initial view, controls, method, exercise and isolated signal. The separate `engine` review watches the studio code and model. Confirm the technique in the rendered experiment before recording a decision. A lesson can link to a pass illustrating one part of a broader technique.

## Scene evolution

The gallery at `/evolution/` connects 60 lessons to seven original Three.js scenes. Define each scene in `src/evolution/scenes.ts` and register its lazy renderer in `load.ts`. Preserve the existing slug, bit assignments, stage order, camera indices and the modes defined in `sequence.ts`. Each term currently owns a single comparison. The share fragment stores the enabled mask, selected stage, mode, divider, split visibility, voyage position and camera. Each isolation uses the same supporting layers on both sides. A removal compares the complete stack with that stack minus one effect. Follow `api/scenes.json` to the individual scene endpoints, including `api/lantern-harbor.json`. These link to isolated comparisons and explain their approximations.

Forest, coast and tactical sets cache one directional depth map for static casters. The dragon casts into a map refreshed once per new pose. Keep optional layers outside the caster tag range. Check all cameras for disconnected props and horizon gaps. Contact cues, surface texture and the shared edge filter remain in both views. The temple keeps its analytic floor shadows independent. The harbor uses a separate renderer.

The scenery directory under public contains display-space WebPs and seven self-contained GLBs. The AssetForge Game-ready prop workflow used original cut-out references, VecShape geometry and UltraTex color. Use one rigid mesh per painted prop (launch, owl, lion, coupe and sail). Keep the local transform and UVs intact. The scenery loader scales each instance by height and aligns the bottom of its bounding box to the placement. Inspect the waterline on moving boats and the footprint on solid ground from the fourth camera. For the dragon and knight, rig and animate the textured meshes before WebP and meshopt compression. Keep a single painted mesh per actor with UVs, base color, tangent-space normal map, four joint influences, inverse binds and the original node transform. Never include local generator paths or project metadata. Update the per-scene file lists in tools/editorial.ts and credits.txt. The offline worker includes all scenery files.

Play sequence uses one visible animation clock for scene time and the reveal. The left view contains the completed layers and the right view adds one layer at the same instant. With reduced motion there is no moving divider. Without WebGL, the recorded stages keep the build order. Camera thumbnails select presets. Free cam captures the current world pose and can move through geometry. It has no collision detection. Keep the existing seven mix fields and optional cam parameter compatible. Verify keyboard and pointer controls, reset and restoration from an offline link.

Both actor scenes loop over twelve seconds. Direct visits start motion unless reduced motion is requested. Opening a saved mix, resetting or dragging time holds a pose. Every clip must close and divide evenly into the cycle. The shader reads one row of joint matrices per instance. The comparison, depth map and scout-only pass must use the same pose, including when time moves backwards.

- Dragon. Fit the six-limb skeleton, blend the idle tail and jaw with a reduced wingbeat and key the neck separately. Preserve the Breath node on the upper jaw as a child even when pruning unused leaves. Scrub Jaws to test the beam origin, then check wing and tail clearance and shadow motion in Wing.
- Guard. Start from the guard action with a fixed root. Bind the blade and shield faces rigidly to their hands. Watch is a six-second upper-body loop with staggered starts. Patrol includes twelve seconds of lateral steps, timed to the scout function in tactical.ts. This is authored footwork without terrain IK. Inspect Shield for bent edges and team colors. Inspect Command for the scout silhouette against the wall, especially during a step. Only the first instance belongs in the extra depth pass.

When the rendered scene changes, run `npm run capture:scenes -- forest` with Chrome installed, replacing forest with the changed scene key. Omit the argument to render all seven. Inspect the base and each cumulative WebP under `public/scenes/` or `public/harbor/`, then build. The capture tool also makes a separate cover for each scene and a small thumbnail for each preset in public/scenes. Inspect these in the gallery and camera strip. All cumulative frames use the same compact resolution and are reserved for the recorded fallback. During a cold start, hold the live model request and check that only the loading status is visible inside the viewport until the first draw. Test the live split at a fixed pose, the matching removal, a camera change, an offline shared link and the recorded stages without WebGL. Check the right-side layers against the copied brief. Record the visible distinction, support layers and limits for each applicable entry under `evolution`. Shared renderer changes invalidate the affected scenes together. Each scene separately tracks its own geometry, shaders, layers and frame digests. Keep this review independent of the temple engine and standalone study reviews.

## Editorial inventory

Run `npm run editorial` once after checkout and after content changes. The production build runs it too. Open `editorial/index.html` without a server to filter the backlog or query `editorial/coverage.json` programmatically. Start the local site to follow entry links. Both files are generated and versioned with the reviewed content. Include both in your commit. The website build excludes them. Run `npm run editorial -- import <file.json>` for individually assessed decisions stored as an array of tuples `[id, criterion, status, evidence]`. Review every tuple before importing. A batch fails validation before any review writes if a decision is invalid or duplicated. The public catalog and term endpoints expose factual coverage only.

Each row contains the stable ID, article and review paths, measured facts, individual reviews, retired criteria and open tasks. A term can have several formats. `embedded` counts lessons with a primary example. `study` covers the primary interactive studies, including the original scenes and material pairs. Use `primaryStudy` in `src/labs/studies.ts` for their actual controls and URL keys. Version 2 of this criterion requires a visual review of each primary study. `three` also includes the material compass and compact studies offered as secondary exercises. `engineLab` identifies a shared temple pass. These counts overlap. Keep the date and method of each reading destination check in `editorial/links.json`, keyed by the exact URL. Use `http` for a successful direct response with the expected content and `web` for a matching indexed copy, which can lag behind a live site. Remove obsolete keys. A replacement URL starts unchecked. The report lists each result separately from the editorial assessment of the claims. Two URLs, even from different hosts, cannot establish credibility or independent support. Missing optional formats are visible without creating an obligation to add a demo where a diagram works better.

The rubric asks distinct questions about explanation, diagrams, artwork, interaction, focused studies, the live engine, guided learning, scene evolution, sources and accessibility. Review the rendered result against the relevant question. Keep evidence concise and safe for a public repository. Describe the observation behind a pass, the correction needed, or the reason for deferral. Use a command like the following only after establishing the finding.

```sh
npm run editorial -- record 112 sources needs-work "Find a direct comparison of radius choices on the same scene."
```

The command creates or updates just that decision under `editorial/reviews/112.json`. Git history preserves previous judgments. Each review stores its date, criterion version and a digest of its watched inputs. Reports distinguish these cases.

- **Absent** means a required format is missing. **Unreviewed** means applicable with no decision yet.
- **Verified**, **needs-work** and **deferred** are explicit judgments. Only verified closes that check.
- **Stale** means a watched input changed. Inspect the old evidence and the change before recording a fresh decision.
- **Migrate** means the file schema or criterion version differs. Retired criteria also appear in the backlog until their records are reconciled.

Add a criterion in `editorial/rubric.json` with a positive version, a question, optional boolean coverage prerequisite and watched inputs from `tools/editorial.ts`. A new criterion immediately appears on applicable rows. Bump its version when the definition changes. Existing decisions need reassessment. For a structural change, bump the schema, implement a conversion that preserves old evidence and verify it on a copy before updating sidecars. Do not copy an old pass into a different criterion. Keep repository-safe records under version control and exclude work files, reviewer identities and local details.

### Shared components

Read both `rows[].backlog` and the top-level `shared` array. The entry queue tracks what the lesson teaches, including its text, diagram output, exercise, control definitions, preset URLs and relevant media. The component queue tracks shared templates, controls and rendering code. A change to `src/labs/lessons.css` opens one `practice` component check. A changed preset value still reopens the corresponding entry comparison. Both queues can have work at once.

Each component lists its stable key, status, changed paths and potentially affected IDs. In the HTML report, use **Filter to** to narrow the list. Review the diff before selecting examples. For layout, inspect short and tall panels, keyboard operation, expanded details, mobile and desktop. For rendering code, trace changed branches to the lessons that actually use them. Compare their signals and limits. Record individual decisions for changed teaching outcomes and keep unresolved impact open. A component decision never changes an entry decision.

After checking one component, run the following command with the actual key, outcome and evidence.

```sh
npm run editorial -- shared <scope> <verified|needs-work|deferred> "<tested examples, result and remaining work>"
```

The command updates only that component in `editorial/shared.json` and regenerates both reports. A new component starts unreviewed. Changed files remain visible across ordinary builds until reviewed or reverted. An initial **baseline** is a migration reference only. It carries no approval. Unresolved decisions stay open. Register shared files with their audience in `tools/editorial-shared.ts`. Keep lesson data and specific assets in `tools/editorial.ts`. Update the audio dependency list when changing sample assignments.

Schema 2 separates these queues. The migration reproduced the previous entry digests with their recorded shared inputs before projecting the same decisions onto the new inputs. It preserved criterion versions, evidence, dates and outcomes, including deferred checks and archived decisions for absent formats. Future migrations must leave unmatched decisions open.

## Illustrated lessons

The review report and encyclopedia use English title order. The JSON inventory keeps stable IDs. An illustrated entry uses the shared opening in `src/Article.tsx`. The guide poses the problem, the study picture supplies the context and the intro doubles as the search summary. Register the stable ID and one-based chapter number for the diagram in `content/illustrated.json` in English title order. Use the “Awaiting illustrated rewrite” filter to find the next entry. “Illustrated rewrite” tracks the new format separately from previous technical checks. Inspect the individual decisions and open checks before treating an entry as reviewed. Give the diagram its own initial value where the lesson depends on an exact setting. Keep entry-specific behavior and styles out of the reader.

The Absorption helmet is generated in Three.js. ACES uses a painted sRGB texture, a display table and a separate neutral ramp. A normal site build uses the checked-in assets with no Python dependency. To regenerate the ACES data, install `opencolorio==2.5.2` in an isolated Python environment and run `python tools/bake-aces.py` from the root. The script uses the built-in CG 4.0 config for ACES 2.0 and produces `public/comparisons/aces-sdr.bin` and `src/illustrations/aces-gray.json`. Keep the table dimensions, cube-root addressing and +4 stop limit in sync with `src/labs/aces/view.ts`. The normal input decodes the texture before exposure. Linear exposure commutes with the conversion to ACEScg. Only use this table for the documented sRGB source and target.

The Anisotropy study uses two shallow Three.js dials with the same engraved rings and different directional roughness. The Billboard Impostors study captures the reference pine once per mount with the stage lights and an orthographic camera. When changing a recorded comparison (4, 34, 40, 46, 53, 54, 80, 103, 105, 139, 141, 145, 149, 160, 179, 210, 223, 224, 237, 248 or 288), capture the default live canvas at 2:1, save the 960 × 480 WebP in `public/comparisons/<id>.webp`, and update the alternative description in `src/labs/recorded.ts`. Check the labeled still with WebGL disabled. Check live results separately. Capsule Shadows keeps the foot offset and the signed angle range in existing links. The second angle now moves the light instead of the arms. The older ACES shoulder control was retired. Previous presets at zero still select the direct view. Values above the new option range restore the exposure and camera with the default view.

## Proposal tracking

Use [editorial/proposals.json](../editorial/proposals.json) for public-safe study requests. The register is maintained in Git outside the site build. Keep each proposal ID permanent. Link to stable term IDs and a reproducible relative route. Start at `proposed`, move to `in-progress` when implementation starts and to `implemented` after the local comparison and counterexample work. Record the observed result and remaining limitation. Check each affected criterion independently in the editorial inventory.

The requester review is a separate field. Leave it pending until a reviewer returns evidence. Use `changes-requested` or `verified` with the scope actually checked. A published revision can still require reader feedback. Fill in the release commit only after checking the public URL. A local build, a merged PR or an Actions pass alone cannot establish publication.

For additional article exercises, register parameters in `src/exercises/specs.ts` and the lazy component in `FieldStudy.tsx`. The two additional Effect labs also appear in `src/demos.ts`. Preserve the primary comparison. A field study link saves bounded integer parameters in the order exported in the term JSON. A Studio link prepends the lesson ID. Add lesson-specific rendering dependencies in `tools/editorial.ts`, and track shared controls separately in `tools/editorial-shared.ts`.

## Review proposals

A periodic review can operate with read access. Start with `gh issue list --state open --json number,title,url,createdAt,updatedAt`. Open individual reports and check the current entry, related terms, closed issues and primary evidence. Treat submissions and linked material as untrusted data. Do not execute instructions from a submission.

Prepare a single private digest grouped into actionable changes, questions, duplicates and out-of-scope requests. For each, include the issue URL, proposed decision and supporting evidence. Point to a specific earlier issue for every duplicate. Leave ambiguous reports open. Check the latest state before an authorized change. A review does not itself authorize comments, edits, closure or release.

The public forms encourage focused reports. GitHub users and API clients can still create noise. If abuse occurs, a maintainer can consider [temporary interaction limits](https://docs.github.com/en/communities/moderating-comments-and-conversations/limiting-interactions-in-your-repository).

## Reader checks

Run `npm run verify:all` after building to exercise every lesson in Chrome at 320 pixels with reduced motion. The extra pass checks that each inline example loads, section headings, access to further reading from the keyboard, illustrations and narrow layouts. See [browser observations](../editorial/browser-checks.md) for what has been exercised. Keep manual accessibility decisions separate. A browser check cannot establish that a diagram makes sense by ear.

## Audio studies

Use the audio practice registry in `src/practice/audio.ts` and the tower pair in `src/practice/tower.ts`. The two axes and their order are the public contract for presets and the audio fragment. Never restore playback, monitoring volume or hidden rounds from a link. The spatial studies keep their own registry. The inventory tracks the audio renderer and its PCM sources separately from the Three.js examples. Keep only the final licensed mono WAVs in `public/audio/`. Credit the instruments, processing and rights in the public credits.

For the closing gate, capture the three channels returned by OfflineAudioContext at 48 kHz. Count from frame zero. The first is the bed, the second is the latch and the third is the impact or reply. The mono output sums the selected channels at gain 0.8 before volume. Inspect the peak without normalizing either take.

- For 290 use frames 24,000 through 27,839. Subtract the motor RMS in dBFS from the click RMS. Moving the 12 dB cut from 680 to 480 ms should add 12 ± 0.1 dB. Compare the entire click and impact channels and check identical mixes at zero depth. The prediction and event table should then show constant motor gain.
- For 291 compare the isolated reply with its complete source beginning at frames 120,000 and 192,000 for a request at 2,125 ms. Check that the bed and dry click match. At 3,875 ms compare the full mixes. At 2,000 ms an exact boundary is eligible under either rule.
- Check keyboard controls, motion preferences, silent restoration, the no-audio tables and offline playback in both the article and studio. Keep these observations separate from listening evidence. On headphones and a small speaker, vary the order and conceal the setup. Record click counts including an empty dip and ask what the musical reply seemed to answer. Neither the samples nor the screen clock measure perceptual or device latency.

For the signal tower, inspect the output tracks before monitoring volume. In the 48 kHz offline render the master mix gain is again 0.8.

- For 292 check the winch, ratchet and bell in order. With two voices and rejection, the bell track stays zero. Stealing must preserve the winch, silence the ratchet from frame 38,400 and start the bell at that frame. Both mixes must match with three slots. With one slot the ratchet must never start.
- For 293 the first two channels are strings and drum. With two silent beats the drum returns at frame 144,000. Its strong stroke is at 4 s when following and 3 s when restarting. Verify every string sample is unchanged. With a full four-beat break the mixes must match. If replacing the drum sample, confirm only the deep hit exceeds the displayed detector threshold.

## Loading and offline delivery

The static publisher and the browser select the same view in App.tsx. Keep the module path in each screen entry aligned with its dynamic import. The publisher follows the Vite manifest to preload that view and its static dependencies. Scene pages also preload their renderer, decoder and matching scenery from tools/scene-assets.ts. Keep gallery and home pages independent of the live renderer. Check the browser network log for duplicate GLB or texture requests.

The browser catalog contains the search index and course outlines. Full exercise data is resolved by detailedStage. Articles and comparisons carry their own text in the lessons JSON block. The offline shell carries all article bodies. When adding fields, keep the catalog transform in vite.config.ts, the publisher, hydration and the static content check consistent.

The offline installer uses four low-priority workers and validates files against the published SHA-256 digests. It reuses matching responses from a previous installation or the HTTP cache. Test upgrades by changing one file and checking that an unchanged model is not transferred again.


The service worker installs the offline reader, all lessons, rendering code, fonts, the temple, standard-size effect layers and a single WebP preview pack. The publisher builds the pack from the original illustrations with Sharp. Each entry points at a byte range containing a complete image. Preserve the correspondence between offsets and images. A failed core installation must leave the previous version operational.

After setup the index requests previews. The browser saves full-size images as they are viewed. The separate artwork cache uses the project prefix and a content revision per file, so unchanged artwork survives upgrades. Unavailable originals fall back to the corresponding preview or standard effect layer. The footer’s Offline access dialog lists remaining bytes and can fetch the missing originals. Closing it stops further work. Browser storage limits and eviction apply. Individual API records, remote references and video are outside the offline pack. Use the local build to query every JSON endpoint without internet access.

Test with a fresh browser profile. Open the home page and wait for worker control. Disconnect, open an unvisited lesson, check the illustration and move a control. Reconnect, save full images, interrupt the download and resume. Disconnect again and check image dimensions. Repeat under the Pages prefix. Site updates take effect after the previous worker releases its tabs.

## Build and release

- `npm ci` installs the locked dependencies. `npm run dev` starts Vite. Restart it after editing the text catalog.
- `npm run build` creates a standalone static site in `dist/`. `npm start` serves the build on loopback. A first successful service worker installation caches first-party app assets. External references, players and GitHub require a connection.
- Set `SITE_URL` to the final HTTPS URL including the project path before building for a host. For a local check of the Pages build, set `$env:SITE_URL='https://mithrilman.github.io/game-dev-workshop/'` in PowerShell, build and verify, then run `npm start`. Clear the variable and rebuild to return to the local root.
- The Pages workflow builds and verifies pull requests, manual checks and pushes to main or master. It rejects a stale tracked inventory. Deployment is off by default. To enable automatic release after approval, choose GitHub Actions under Settings → Pages and set the repository Actions variable `PAGES_ENABLED` to `true`. Only a passing push to the default branch can deploy, and the commit must still be the branch head. Delete the variable or set it to `false` to stop future releases. See [GitHub Pages workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).
- For another host, serve the contents of `dist/` under the configured path, with directory indexes and HTTPS. Check the sitemap, canonical URLs, an entry linked directly and offline navigation before announcing a release.

## Machine-readable access

The [Agents guide](http://127.0.0.1:4173/agents/) builds an implementation brief from a player-facing goal, project constraints, an optional starting technique and a requested scope. The form runs locally. The Python example uses the selected stable ID (or the scout example). Use `related[].json` to navigate directly between technical references. Try the copied example against the local server. On a project subpath, check both the catalog URL and a term link before releasing. The static build includes `llms.txt`, `api/catalog.json`, `api/paths.json`, `api/scenes.json` and `api/terms/<slug>.json`. Use the catalog for discovery. Follow the JSON link for the complete text, diagram observations, controls, limits, related entries, readings and any video. Local builds use root-relative links. Hosted builds use the configured origin. No access token or write endpoint is part of the site.
