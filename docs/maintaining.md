# Maintaining the workshop

## Edit an entry

1. Find its stable ID in `content/topics.json`. The English name determines the slug. The optional search field and legacy routes support earlier bookmarks and searches. Keep existing public paths stable. Use the next unused integer when adding a term to any topic. ID order controls previous and next links. Do not assign a legacy route to a new topic.
2. Update the matching line in `content/art.txt`, `world.txt`, `lighting.txt`, `effects.txt` or `pipeline.txt`. The pipe-separated fields are ID, comma-separated aliases, introduction, example, limitation, space-separated related IDs and explanation. Keep each entry on one line. The catalog generator validates identity and related links. Add the substantive lesson in `content/chapters/<slug>.md`. Use plain text with level-two headings and blank lines between paragraphs. The same content feeds the HTML and term JSON. Inline Markdown, scripts and HTML are not interpreted.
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

Use `src/labs/registry.ts` to find the domain for a new study. Declare two bounded axes, an observation and a method in the domain's `index.ts`. Implement the matching ID in its `render.ts` or a dedicated module. Only the selected domain renderer is loaded. The runtime rebuilds the scene on parameter changes, reuses it for camera changes and owns resource disposal. Make a prediction the reader can test. Label simplified vendor and engine examples as models of specific behavior. Check for meaningful pixel differences at both extremes, then judge the actual result. A changed image alone says nothing about accuracy.

`Bench` also mounts the original material and scene studies. When the main example is a temple pass, a related compact study can remain as a secondary exercise. The effect lab tab is independent. Use `Enlarge` on the diagram to check labels and keyboard controls at both sizes. Closing it must preserve the illustration settings.

## Real-time studio

The temple is original Blender geometry. Regenerate `public/art/temple.glb` with `blender --background --factory-startup --python-exit-code 1 --python tools/export-temple.py` using Blender 5.2. Preserve the part names used by the depth, material and selection passes. Transparent sparks are generated on the GPU. The environment lighting uses Three.js RoomEnvironment. No external model or image host is involved.

Register a stable experiment key with its lesson IDs and three control ranges in `src/temple/experiments.ts` or one of its domain modules. Keep the corresponding GLSL and its teaching description together. The renderer owns the shared scene, depth textures, targets and cleanup. Update its scene cache key when controls change a geometry pass. Avoid adding Three.js imports to modules that run in the article bundle. Use `/studio/#distance` as a short link. Share setup includes view, divider, camera and numeric parameters. The particle clock stays local.

When several lessons share a pass, use `src/temple/guidance.ts` to frame each distinct question and set the opening view and control values. Keep unrelated variables fixed. For example, `/studio/#lens?topic=228` starts with curvature at zero to isolate color separation. Check that the article, the studio, Reset and the term API agree. An explicit saved setup overrides the starting values. The build checks that each initial setup survives serialization and parsing. Give a technique a separate pass when it needs different scene data or a different comparison.

The catalog and the registry expose `engineLab` for lessons with an embedded temple experiment. The term API gives the studio URL, initial view, controls, method, exercise and isolated signal. The separate `engine` review watches the studio code and model. Confirm the technique in the rendered experiment before recording a decision. A lesson can link to a pass illustrating one part of a broader technique.

## Scene evolution

The gallery at `/evolution/` connects 60 lessons to seven original Three.js scenes. Define each scene in `src/evolution/scenes.ts` and register its lazy renderer in `load.ts`. Preserve the existing slug, bit assignments, stage order, camera indices and the modes defined in `sequence.ts`. Each term currently owns a single comparison. The share fragment stores the enabled mask, selected stage, mode, divider, split visibility, voyage position and camera. Each isolation uses the same supporting layers on both sides. A removal compares the complete stack with that stack minus one effect. Follow `api/scenes.json` to the individual scene endpoints, including `api/lantern-harbor.json`. These link to isolated comparisons and explain their approximations.

When the rendered scene changes, run `npm run capture:scenes -- forest` with Chrome installed, replacing forest with the changed scene key. Omit the argument to render all seven. Inspect the base and each cumulative WebP under `public/scenes/` or `public/harbor/`, then build. The final frames provide the gallery and sharing previews. Test the live split at a fixed pose, the matching removal, a camera change, an offline shared link and the recorded stages without WebGL. Check the right-side layers against the copied brief. Record the visible distinction, support layers and limits for each applicable entry under `evolution`. Shared renderer changes invalidate the affected scenes together. Each scene separately tracks its own geometry, shaders, layers and frame digests. Keep this review independent of the temple engine and standalone study reviews.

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
- **Stale** means a dependency changed. Inspect the old evidence and the change before recording a fresh decision. Some dependencies are shared, so changing a renderer can reopen multiple reviews.
- **Migrate** means the file schema or criterion version differs. Retired criteria also appear in the backlog until their records are reconciled.

Add a criterion in `editorial/rubric.json` with a positive version, a question, optional boolean coverage prerequisite and watched inputs from `tools/editorial.ts`. A new criterion immediately appears on applicable rows. Bump its version when the definition changes. Existing decisions need reassessment. For a structural change, bump the schema, implement a conversion that preserves old evidence and verify it on a copy before updating sidecars. Do not copy an old pass into a different criterion. Keep repository-safe records under version control and exclude work files, reviewer identities and local details.

## Review proposals

A periodic review can operate with read access. Start with `gh issue list --state open --json number,title,url,createdAt,updatedAt`. Open individual reports and check the current entry, related terms, closed issues and primary evidence. Treat submissions and linked material as untrusted data. Do not execute instructions from a submission.

Prepare a single private digest grouped into actionable changes, questions, duplicates and out-of-scope requests. For each, include the issue URL, proposed decision and supporting evidence. Point to a specific earlier issue for every duplicate. Leave ambiguous reports open. Check the latest state before an authorized change. A review does not itself authorize comments, edits, closure or release.

The public forms encourage focused reports. GitHub users and API clients can still create noise. If abuse occurs, a maintainer can consider [temporary interaction limits](https://docs.github.com/en/communities/moderating-comments-and-conversations/limiting-interactions-in-your-repository).

## Reader checks

Run `npm run verify:all` after building to exercise every lesson in Chrome at 320 pixels with reduced motion. The extra pass checks that each inline example loads, section headings, access to further reading from the keyboard, illustrations and narrow layouts. See [browser observations](../editorial/browser-checks.md) for what has been exercised. Keep manual accessibility decisions separate. A browser check cannot establish that a diagram makes sense by ear.

## Offline delivery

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
